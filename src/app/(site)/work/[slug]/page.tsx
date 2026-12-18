import type { Metadata } from "next";
import { CaseView, caseMetadata, caseStaticParams } from "@/app/_views/views";

export function generateStaticParams() {
  return caseStaticParams("en");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return caseMetadata((await params).slug, "en");
}

/**
 * Every published case is prerendered whole (generateStaticParams), so opening one never waits.
 * The only addresses rendered on request are drafts and typos, and they only show «not found»:
 * those may block, hence `instant = false`. Awaiting params inside <Suspense> instead makes the
 * dev overlay report a React timing error («cannot have a negative time stamp») on every draft address.
 */
export const instant = false;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <CaseView slug={(await params).slug} locale="en" />;
}
