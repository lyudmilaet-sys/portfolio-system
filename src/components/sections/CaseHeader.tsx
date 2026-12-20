import Link from "next/link";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import type { WorkSummary } from "@/app/lib/work";
import { IntroReveal } from "@/components/motion/IntroReveal";
import { textLinkClass } from "./links";

/**
 * Case page (/work/[slug]), #case: a link back to all works, the case title, the short description and
 * the facts from Keystatic (role, year, tags) as a list of terms. Facts stack on a phone, sit in a row from 768,
 * and from 1024 stand in a column to the right of the title and description (3/5 and 2/5, a line between).
 */
export function CaseHeader({ item, locale }: { item: WorkSummary; locale: Locale }) {
  const { work, common } = getDictionary(locale);
  const facts = [
    { term: work.case.role, value: item.role },
    { term: work.case.year, value: item.year ? String(item.year) : "" },
    { term: work.case.tags, value: item.tags.join(" · ") },
  ].filter((fact) => fact.value);

  return (
    <IntroReveal>
      <section id="case" aria-labelledby="case-title" className="flex flex-col gap-6">
        <Link
          href={localePath(locale, "/work")}
          data-intro="label"
          className={`self-start font-medium ${textLinkClass}`}
        >
          <span aria-hidden="true" className="text-accent">
            ←
          </span>{" "}
          {common.allWorks}
        </Link>
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-5 lg:items-end lg:gap-section-48">
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h1
              id="case-title"
              data-intro="title"
              className="max-w-headline text-heading md:text-display-tablet xl:text-display"
            >
              {item.title}
            </h1>
            {item.summary && (
              <p data-intro="text" className="max-w-lead text-body md:text-lead">
                {item.summary}
              </p>
            )}
          </div>
          {facts.length > 0 && (
            <dl
              data-intro="text"
              className="grid gap-4 border-t border-line pt-6 md:grid-cols-3 md:gap-6 lg:col-span-2 lg:grid-cols-1 lg:gap-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6"
            >
              {facts.map((fact) => (
                <div key={fact.term} className="flex flex-col gap-2">
                  <dt className="text-caption text-ink-muted">{fact.term}</dt>
                  <dd className="text-body">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </IntroReveal>
  );
}
