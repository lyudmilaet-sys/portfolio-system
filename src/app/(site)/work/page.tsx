import { pageMetadata } from "@/app/lib/seo";
import { getPublishedWork } from "@/app/lib/work";
import { WorkList } from "@/components/sections/WorkList";

export const metadata = pageMetadata({
  title: "Works | Liudmyla Khlystun",
  description: "Case studies by Liudmyla Khlystun, UX/UI Designer: research, user flows, UI and design systems.",
  path: "/work",
});

/**
 * Works page (/work): every published case from Keystatic, sorted by order (src/app/lib/work.ts).
 * The header, the footer and the page frame come from src/app/(site)/layout.tsx (docs/layout.md);
 * spacing of <main> is the same as on the other pages.
 */
export default async function WorkPage() {
  const cases = await getPublishedWork();
  return (
    <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
      <WorkList cases={cases} />
    </main>
  );
}
