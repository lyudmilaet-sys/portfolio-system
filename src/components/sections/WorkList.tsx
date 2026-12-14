import type { WorkSummary } from "@/app/lib/work";
import { WorkGrid } from "./WorkGrid";

/**
 * Works page (/work), #work: the page title and the cards of all published cases from Keystatic,
 * sorted by their position in the list. Drafts never get here (src/app/lib/work.ts).
 */
export function WorkList({ cases }: { cases: WorkSummary[] }) {
  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-8 xl:gap-section-48">
      <div className="flex flex-col gap-3">
        <h1 id="work-title" className="text-heading md:text-display-tablet xl:text-display">
          Works
        </h1>
        <p className="max-w-lead text-body md:text-lead">
          Case studies of products I designed, from research to interactive prototypes.
        </p>
      </div>
      {cases.length > 0 ? (
        <WorkGrid cases={cases} />
      ) : (
        <p className="text-body text-ink-muted">Case studies are on their way. Please check back soon.</p>
      )}
    </section>
  );
}
