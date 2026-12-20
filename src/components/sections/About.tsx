import Link from "next/link";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { textLinkClass } from "./links";

/**
 * About (#about): the text and the numbers sit in a light card (`surface`, `rounded-card`, like the
 * case covers); each number is a tile in `canvas`. One paragraph across the card width, then «Read more»
 * leading to the About page (/about) with the teaching story. Numbers: stacked on a phone, three in a row from 768.
 * 48 + main's 48 gap = 96 from the strip. Texts: docs/copy.md, «Коротко про мене».
 */
export function About({ locale }: { locale: Locale }) {
  const { about } = getDictionary(locale).home;
  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="about-title" data-reveal="title" className="text-heading">
        {about.title}
      </h2>
      <div data-reveal="block" className="flex flex-col gap-8 rounded-card bg-surface p-6 md:p-8">
        <div className="flex flex-col items-start gap-3 text-body md:text-lead">
          <p>{about.text}</p>
          {/* A text link, not a secondary Button: its `surface` hover would vanish on this card. */}
          <Link href={localePath(locale, "/about")} className={`font-medium ${textLinkClass}`}>
            {about.readMore}
            <span className="sr-only">{about.readMoreHidden}</span>{" "}
            <span aria-hidden="true" className="text-accent">
              →
            </span>
          </Link>
        </div>
        <dl data-reveal="items" className="grid gap-3 md:grid-cols-3 md:gap-6">
          {about.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 rounded-card bg-canvas p-6">
              <dt className="text-caption text-ink-muted">{stat.label}</dt>
              <dd className="text-heading md:text-display-tablet">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
