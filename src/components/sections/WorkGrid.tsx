import { localePath, type Locale } from "@/app/lib/i18n";
import type { WorkSummary } from "@/app/lib/work";
import { WorkCard } from "@/components/WorkCard/WorkCard";

/** «UX/UI Designer · 2026»: role and year under the card title; empty parts are left out. */
function details(item: WorkSummary) {
  return [item.role, item.year].filter(Boolean).join(" · ") || undefined;
}

/**
 * Cards of published cases from Keystatic, in their order: the /work list (#work) and «More work» under a case.
 * One column on a phone, two from 768, three from 1280. Each card shows the cover, title, role and year,
 * tags and the short description.
 */
export function WorkGrid({ cases, locale }: { cases: WorkSummary[]; locale: Locale }) {
  return (
    <ul data-reveal="sequence" className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {cases.map((item) => (
        <li key={item.slug}>
          <WorkCard
            title={item.title}
            description={item.summary}
            href={localePath(locale, `/work/${item.slug}`)}
            image={item.cover ?? undefined}
            imageAlt={item.coverAlt}
            details={details(item)}
            tags={item.tags}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          />
        </li>
      ))}
    </ul>
  );
}
