import Link from "next/link";
import type { WorkSummary } from "@/app/lib/work";
import { textLinkClass } from "./links";

/**
 * Case page (/work/[slug]), #case: a link back to all works, the case title, the short description and
 * the facts from Keystatic (role, year, tags) as a list of terms. Facts stack on a phone, sit in a row from 768.
 */
export function CaseHeader({ item }: { item: WorkSummary }) {
  const facts = [
    { term: "Role", value: item.role },
    { term: "Year", value: item.year ? String(item.year) : "" },
    { term: "Tags", value: item.tags.join(" · ") },
  ].filter((fact) => fact.value);

  return (
    <section id="case" aria-labelledby="case-title" className="flex flex-col gap-6">
      <Link href="/work" className={`self-start font-medium ${textLinkClass}`}>
        <span aria-hidden="true" className="text-accent">
          ←
        </span>{" "}
        All works
      </Link>
      <div className="flex flex-col gap-3">
        <h1 id="case-title" className="max-w-headline text-heading md:text-display-tablet xl:text-display">
          {item.title}
        </h1>
        {item.summary && <p className="max-w-lead text-body md:text-lead">{item.summary}</p>}
      </div>
      {facts.length > 0 && (
        <dl className="grid gap-4 border-t border-line pt-6 md:grid-cols-3 md:gap-6">
          {facts.map((fact) => (
            <div key={fact.term} className="flex flex-col gap-2">
              <dt className="text-caption text-ink-muted">{fact.term}</dt>
              <dd className="text-body">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
