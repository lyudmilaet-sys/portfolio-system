import Link from "next/link";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { textLinkClass } from "./links";
import { Rich } from "./Rich";

/**
 * About page (/about), #testimonials: three quotes from people Liudmyla worked with, between #ai and #next.
 * Equal cards: one column, then three in a row from `xl` (narrower columns make them taller than the screen).
 * Each quote is a figure (blockquote + figcaption) with a decorative `line` border and no fill (the #ai cards above
 * are filled, and the copper phrases need `canvas`), a large accent quote mark, one phrase in copper and a link to
 * the case it is about. Quotes translated from Ukrainian carry a note under the text. Layout: docs/about.md, «Відгуки».
 */
export function AboutTestimonials({ locale }: { locale: Locale }) {
  const { testimonials: text } = getDictionary(locale).about;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="testimonials-title" data-reveal="title" className="text-heading">
        {text.title}
      </h2>
      <ul data-reveal="items" className="grid gap-3 md:gap-6 xl:grid-cols-3">
        {text.items.map((item) => (
          <li key={item.name} className="flex">
            <figure className="flex flex-1 flex-col gap-6 rounded-card border border-line p-6 md:p-8">
              <span aria-hidden="true" className="text-display-tablet text-accent">
                “
              </span>
              <blockquote lang={item.lang} className="flex flex-col gap-3 text-body text-pretty">
                {item.quote.map((paragraph, part) => (
                  <p key={part}>
                    <Rich text={paragraph} />
                  </p>
                ))}
              </blockquote>
              {item.translated && <p className="text-caption text-ink-muted">{text.translated}</p>}
              {/* The caption sits at the bottom, so names and links line up when the quotes differ in length. */}
              <figcaption className="mt-auto flex flex-col items-start gap-4">
                <span className="flex flex-col gap-2">
                  <span className="text-body font-medium">{item.name}</span>
                  <span className="text-caption text-ink-muted">{item.role}</span>
                </span>
                <Link href={localePath(locale, `/work/${item.work.slug}`)} className={`text-body font-medium ${textLinkClass}`}>
                  {item.work.label}{" "}
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                </Link>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
