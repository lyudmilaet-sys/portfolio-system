import Link from "next/link";
import type { WorkSummary } from "@/app/lib/work";
import { textLinkClass } from "./links";
import { WorkGrid } from "./WorkGrid";

/**
 * Case page (/work/[slug]), #more-work: the other published cases under the case text, in their order,
 * and a link to the whole list. Without other published cases the block is not shown.
 */
export function MoreWork({ cases }: { cases: WorkSummary[] }) {
  if (cases.length === 0) return null;
  return (
    <section id="more-work" aria-labelledby="more-work-title" className="flex flex-col gap-8 border-t border-line pt-section-48">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="more-work-title" className="text-heading">
          More work
        </h2>
        <Link href="/work" className={`font-medium ${textLinkClass}`}>
          All works{" "}
          <span aria-hidden="true" className="text-accent">
            →
          </span>
        </Link>
      </div>
      <WorkGrid cases={cases} />
    </section>
  );
}
