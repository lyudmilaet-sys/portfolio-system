import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";
import { Rich } from "./Rich";

/**
 * About page (/about), #testimonials: three quotes from people Liudmyla worked with, between #ai and #next.
 * Equal cards: one column, then three in a row from `xl` (narrower columns make them taller than the screen).
 * Each quote is a figure shaped like the pocket on the work cards (WorkCard): the blockquote is a `canvas` sheet
 * with a large accent quote mark and one phrase in copper (copper needs `canvas`), the figcaption is the pocket front
 * with the seam and the author's name. Sheet and pocket are two shared grid rows (subgrid), so in a row all pockets
 * have the same height even when one job title takes two lines. Nothing moves on hover: the cards aren't links. Layout: docs/about.md, «Відгуки».
 */
export function AboutTestimonials({ locale }: { locale: Locale }) {
  const { testimonials: text } = getDictionary(locale).about;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="testimonials-title" data-reveal="title" className="text-heading">
        {text.title}
      </h2>
      <ul data-reveal="items" className="grid gap-6 xl:grid-cols-3">
        {text.items.map((item) => (
          <li key={item.name} className="row-span-2 grid grid-rows-subgrid gap-0">
            <figure className="isolate row-span-2 grid grid-rows-subgrid gap-0">
              {/* The sheet: it goes 48 px down behind the pocket front, so its edge never shows above the round corners. */}
              <div className="mx-3 -mb-section-48 flex flex-col gap-4 rounded-t-card border border-line bg-canvas p-4 pb-section-80 md:mx-4 md:p-6 md:pb-section-80">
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
              </div>
              {/* The pocket: back wall behind the sheet, front wall with the seam and the name. */}
              <figcaption className="relative flex flex-col gap-2 rounded-t-pocket rounded-b-card bg-surface p-8 md:px-section-40">
                <span aria-hidden="true" className="absolute inset-x-0 -top-6 bottom-0 -z-10 rounded-card bg-line" />
                <span aria-hidden="true" className="absolute inset-2 rounded-t-seam rounded-b-sheet border-2 border-dashed border-line" />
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
