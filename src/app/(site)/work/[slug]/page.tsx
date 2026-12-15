import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getPreviewSource } from "@/app/lib/preview";
import { pageMetadata } from "@/app/lib/seo";
import { getPreviewCase, getPublishedCase, getPublishedWork } from "@/app/lib/work";
import { CaseContent } from "@/components/sections/CaseContent";
import { CaseHeader } from "@/components/sections/CaseHeader";
import { MoreWork } from "@/components/sections/MoreWork";

/**
 * Case page (/work/[slug]) from Keystatic. Only published cases are prerendered; a draft or an unknown
 * address shows «not found» even when opened directly, because getPublishedCase returns null for it.
 * With Cache Components this list must not be empty: at least one case has to be published.
 *
 * In draft preview (src/app/lib/preview.ts, opened from the admin) the page is rendered on request for the
 * editor only and shows any case, drafts included, as saved in the admin (from GitHub on the live site).
 */
// cache(): the metadata and the page share one read per request (in preview that is one trip to GitHub).
const getCase = cache(async (slug: string) => {
  const preview = await getPreviewSource();
  return preview ? getPreviewCase(slug, preview) : getPublishedCase(slug);
});

export async function generateStaticParams() {
  const cases = await getPublishedWork();
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) return {};
  // Title — the case name, description — its short description, og:image — the «Sharing image» field in the admin;
  // without one, the shared public/og-default.jpg (pageMetadata default).
  return pageMetadata({
    title: `${item.title} | Liudmyla Khlystun`,
    description: item.summary,
    path: `/work/${slug}`,
    type: "article",
    image: item.ogImage
      ? { url: item.ogImage.src, width: item.ogImage.width, height: item.ogImage.height, alt: item.title }
      : undefined,
  });
}

/**
 * Every published case is prerendered whole (generateStaticParams), so opening one never waits.
 * The only addresses rendered on request are drafts and typos, and they only show «not found»:
 * those may block, hence `instant = false`. Awaiting params inside <Suspense> instead makes the
 * dev overlay report a React timing error («cannot have a negative time stamp») on every draft address.
 */
export const instant = false;

/**
 * The header, the footer and the page frame come from src/app/(site)/layout.tsx (docs/layout.md);
 * spacing of <main> is the same as on the other pages.
 */
export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) notFound();
  const others = (await getPublishedWork()).filter((other) => other.slug !== slug);

  return (
    <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
      <CaseHeader item={item} />
      <CaseContent content={item.content} imagesAboveHeadings={item.imagesAboveHeadings} />
      <MoreWork cases={others} />
    </main>
  );
}
