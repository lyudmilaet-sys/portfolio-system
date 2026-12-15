import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";
import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../../keystatic.config";
import { githubRepo, latestCommit, type PreviewSource } from "./preview";

/**
 * Work cases from Keystatic (keystatic.config.ts → collection «work», files in src/content/work).
 * Only published cases reach the site: every function here drops entries with «Draft» ticked,
 * so drafts are missing from /work, from generateStaticParams and from /work/[slug].
 *
 * The reader works with files, which Cache Components treats as uncached data, so each read is
 * wrapped in "use cache". Content changes with a deploy; in `next dev` the cache refreshes a second
 * after a read, so an entry saved in the admin shows up after a reload (sometimes the second one).
 *
 * Draft preview (src/app/lib/preview.ts) uses getPreviewCase instead: no cache, drafts included, and on the
 * live site the entry and its images come straight from GitHub (main), so changes show before a deploy.
 */

const reader = createReader(process.cwd(), keystaticConfig);

/** An image with its real size, read from the file in public/. */
export type WorkImage = { src: string; width: number; height: number };

export type WorkSummary = {
  slug: string;
  title: string;
  role: string;
  year: number | null;
  order: number;
  tags: string[];
  summary: string;
  cover: WorkImage | null;
  coverAlt: string;
};

export type WorkCase = WorkSummary & {
  ogImage: WorkImage | null;
  /** Each section opens with its image above the heading (see CaseContent.tsx). */
  imagesAboveHeadings: boolean;
  /** The case text as a plain, serialisable Markdoc tree; render it with Markdoc.renderers.react. */
  content: RenderableTreeNode;
};

function applyContentCacheLife() {
  // In dev: refresh in the background a second after a read, so an entry saved in the admin shows up
  // on the next reload. Expire stays at 5 minutes: a shorter cache counts as runtime data and the page
  // could no longer be prerendered (Next.js reports it as an Issue).
  if (process.env.NODE_ENV === "development") cacheLife({ revalidate: 1, expire: 300 });
  else cacheLife("max");
}

/** Finds an image by its site path (such as /images/work/old-lion-book-app/hero.webp) and reads its size. */
type ImageSource = (src: string) => Promise<WorkImage>;

function sizeOf(src: string, bytes: Uint8Array): { width: number; height: number } {
  const { width, height } = imageSize(bytes);
  if (!width || !height) throw new Error(`Can't read the size of ${src}`);
  return { width, height };
}

/** Published site: the file in public/. */
const localImage: ImageSource = async (src) => {
  const file = path.join(process.cwd(), "public", ...src.split("/").filter(Boolean));
  return { src, ...sizeOf(src, readFileSync(file)) };
};

/**
 * Preview on the live site: the file in the repository at one commit of main, new uploads included.
 * Its size is read through the GitHub API with the editor's token; the browser shows the file from
 * raw.githubusercontent.com as is (unoptimized, see CaseContent.tsx) — the repository is public.
 */
function githubImage(commit: string, token: string): ImageSource {
  return async (src) => {
    const { owner, name } = githubRepo;
    const api = `https://api.github.com/repos/${owner}/${name}/contents/public${src}?ref=${commit}`;
    const bytes = await fetchBytes(api, { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw" });
    return { src: `https://raw.githubusercontent.com/${owner}/${name}/${commit}/public${src}`, ...sizeOf(src, bytes) };
  };
}

/**
 * Runs a GitHub request again after a dropped connection (up to 4 tries, with a short pause): some networks
 * silently close idle connections, and the first request after a pause then fails with ECONNRESET.
 */
async function withRetry<T>(read: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await read();
    } catch (error) {
      if (attempt === 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, 200 * attempt));
    }
  }
}

/** A file from GitHub as bytes. */
function fetchBytes(url: string, headers: Record<string, string>): Promise<Uint8Array> {
  return withRetry(async () => {
    const response = await fetch(url, { headers, cache: "no-store" });
    if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${url}`);
    return new Uint8Array(await response.arrayBuffer());
  });
}

async function optionalImage(src: string | null | undefined, source: ImageSource) {
  return src ? source(src) : null;
}

type Entry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

async function toSummary(slug: string, entry: Entry, images: ImageSource): Promise<WorkSummary> {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: await optionalImage(entry.cover, images),
    coverAlt: entry.coverAlt,
  };
}

/** Published cases, sorted by «Position in the list» (order), then by title. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  applyContentCacheLife();
  const entries = await reader.collections.work.all();
  const cases = await Promise.all(
    entries.filter(({ entry }) => !entry.draft).map(({ slug, entry }) => toSummary(slug, entry, localImage)),
  );
  return cases.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

/**
 * Markdoc → React tree for the case page. Images get their real width and height (next/image needs
 * them, and the page reserves the right space for any proportion). An image alone in a paragraph
 * becomes a figure instead of sitting inside <p>.
 */
function markdocConfig(images: Map<string, WorkImage>): Config {
  return {
  nodes: {
    image: {
      render: "CaseImage",
      attributes: { src: { type: String, required: true }, alt: { type: String }, title: { type: String } },
      transform(node, config) {
        const { src, alt, title } = node.transformAttributes(config) as { src: string; alt?: string; title?: string };
        const image = images.get(src);
        return new Markdoc.Tag("CaseImage", { ...image, alt: alt ?? "", title });
      },
    },
    paragraph: {
      render: "p",
      transform(node, config) {
        const children = node.transformChildren(config);
        const only = children.length === 1 ? children[0] : null;
        if (Markdoc.Tag.isTag(only) && only.name === "CaseImage") return only;
        return new Markdoc.Tag("CaseParagraph", {}, children);
      },
    },
    // Capitalised names go to components in CaseContent.tsx, which style them with tokens.
    heading: { render: "CaseHeading", attributes: { level: { type: Number, required: true } } },
    list: { render: "CaseList", attributes: { ordered: { type: Boolean, render: true } } },
    strong: { render: "CaseStrong" },
    link: { render: "CaseLink", attributes: { href: { type: String, required: true }, title: { type: String } } },
  },
  };
}

/** Every image in the case text, with its size, before the (synchronous) Markdoc transform. */
async function contentImages(node: Node, source: ImageSource): Promise<Map<string, WorkImage>> {
  const srcs = new Set<string>();
  for (const child of node.walk()) {
    if (child.type === "image" && typeof child.attributes.src === "string") srcs.add(child.attributes.src);
  }
  // One by one, not all at once: from GitHub that keeps a single connection open (see withRetry).
  const images = new Map<string, WorkImage>();
  for (const src of srcs) images.set(src, await source(src));
  return images;
}

async function toCase(slug: string, entry: Entry, images: ImageSource): Promise<WorkCase> {
  // The reader returns the text as a function to call (or, with resolveLinkedFiles, already read).
  const { node } = typeof entry.content === "function" ? await entry.content() : entry.content;
  const tree = Markdoc.transform(node, markdocConfig(await contentImages(node, images)));
  return {
    ...(await toSummary(slug, entry, images)),
    ogImage: await optionalImage(entry.ogImage, images),
    imagesAboveHeadings: entry.imagesAboveHeadings ?? false,
    // Markdoc returns Tag class instances; the cache only stores plain data, and the React renderer
    // reads plain objects marked with $mdtype just as well.
    content: JSON.parse(JSON.stringify(tree)),
  };
}

/** One published case with its text, or null for a draft or an unknown address. */
export async function getPublishedCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  applyContentCacheLife();
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  return toCase(slug, entry, localImage);
}

/**
 * One case for draft preview, drafts included, read on every request (no cache).
 * GitHub source: the entry and its images at the latest commit of main, with the editor's token.
 * Local source (plain `npm run dev`): the files in this folder.
 */
export async function getPreviewCase(slug: string, source: PreviewSource): Promise<WorkCase | null> {
  if (source.kind === "local") {
    const entry = await reader.collections.work.read(slug);
    return entry ? toCase(slug, entry, localImage) : null;
  }
  const { token } = source;
  const commit = await withRetry(() => latestCommit(token));
  const github = createGitHubReader(keystaticConfig, {
    repo: `${githubRepo.owner}/${githubRepo.name}`,
    ref: commit,
    token,
  });
  // Keystatic reads the entry file itself (from raw.githubusercontent.com), so its read gets the retry too.
  const entry = await withRetry(() => github.collections.work.read(slug));
  return entry ? toCase(slug, entry as Entry, githubImage(commit, token)) : null;
}
