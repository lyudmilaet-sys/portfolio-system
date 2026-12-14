import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";
import Markdoc, { type Config, type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../../keystatic.config";

/**
 * Work cases from Keystatic (keystatic.config.ts → collection «work», files in src/content/work).
 * Only published cases reach the site: every function here drops entries with «Draft» ticked,
 * so drafts are missing from /work, from generateStaticParams and from /work/[slug].
 *
 * The reader works with files, which Cache Components treats as uncached data, so each read is
 * wrapped in "use cache". Content changes with a deploy; in `next dev` the cache refreshes a second
 * after a read, so an entry saved in the admin shows up after a reload (sometimes the second one).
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

/** Width and height of a file in public/, from a site path such as /images/work/old-lion-book-app/hero.webp. */
function readImage(src: string | null | undefined): WorkImage | null {
  if (!src) return null;
  const file = path.join(process.cwd(), "public", ...src.split("/").filter(Boolean));
  const { width, height } = imageSize(readFileSync(file));
  if (!width || !height) throw new Error(`Can't read the size of ${src}`);
  return { src, width, height };
}

type Entry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

function toSummary(slug: string, entry: Entry): WorkSummary {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: readImage(entry.cover),
    coverAlt: entry.coverAlt,
  };
}

/** Published cases, sorted by «Position in the list» (order), then by title. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  applyContentCacheLife();
  const entries = await reader.collections.work.all();
  return entries
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => toSummary(slug, entry))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

/**
 * Markdoc → React tree for the case page. Images get their real width and height (next/image needs
 * them, and the page reserves the right space for any proportion). An image alone in a paragraph
 * becomes a figure instead of sitting inside <p>.
 */
const markdocConfig: Config = {
  nodes: {
    image: {
      render: "CaseImage",
      attributes: { src: { type: String, required: true }, alt: { type: String }, title: { type: String } },
      transform(node, config) {
        const { src, alt, title } = node.transformAttributes(config) as { src: string; alt?: string; title?: string };
        const image = readImage(src);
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

/** One published case with its text, or null for a draft or an unknown address. */
export async function getPublishedCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  applyContentCacheLife();
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.content();
  const tree = Markdoc.transform(node, markdocConfig);
  return {
    ...toSummary(slug, entry),
    ogImage: readImage(entry.ogImage),
    // Markdoc returns Tag class instances; the cache only stores plain data, and the React renderer
    // reads plain objects marked with $$mdtype just as well.
    content: JSON.parse(JSON.stringify(tree)),
  };
}
