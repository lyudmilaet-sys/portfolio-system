import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";

/**
 * About page (/about), #testimonials: two or three quotes from people Liudmyla worked with, between #ai and #next.
 * Each quote is a figure (blockquote + figcaption) in a card with a decorative `line` border (the #ai cards above are filled),
 * with a large accent quote mark so the two sections differ. One column, then one row: three
 * cards from `xl` (narrower columns make them taller than the screen), two from `lg`. Quotes translated from Ukrainian carry a note under the text. Layout: docs/about.md, «Відгуки».
 */
export function AboutTestimonials({ locale }: { locale: Locale }) {
  const { testimonials: text } = getDictionary(locale).about;
  const columns = text.items.length === 3 ? "xl:grid-cols-3" : "lg:grid-cols-2";
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="testimonials-title" data-reveal="title" className="text-heading">
        {text.title}
      </h2>
      <ul data-reveal="items" className={`grid gap-3 md:gap-6 ${columns}`}>
        {text.items.map((item) => (
          <li key={item.name} className="flex">
            <figure className="flex flex-1 flex-col gap-6 rounded-card border border-line p-6 md:p-8">
              <span aria-hidden="true" className="text-display-tablet text-accent">
                “
              </span>
              <blockquote lang={item.lang} className="flex flex-col gap-3 text-body md:text-lead">
                {item.quote.map((part, index) =>
                  typeof part === "string" ? (
                    <p key={index}>{part}</p>
                  ) : (
                    <ul key={index} className="flex list-disc flex-col gap-2 pl-6">
                      {part.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ),
                )}
              </blockquote>
              {item.translated && <p className="text-caption text-ink-muted">{text.translated}</p>}
              {/* The caption sits at the bottom, so the names line up when the quotes differ in length. */}
              <figcaption className="mt-auto flex flex-col gap-2">
                <span className="text-body font-medium">{item.name}</span>
                <span className="text-caption text-ink-muted">{item.role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
