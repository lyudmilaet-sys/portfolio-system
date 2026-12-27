import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";

/**
 * About page (/about), #ai: how Liudmyla uses AI tools, on the Old Lion example. A section title and a short
 * intro, then one card per stage: the stage as a small pill, the tool in large type, and what it was used for.
 * Cards are filled with `surface` (Dec 17, 2026); the bordered testimonials sit between them and the filled
 * call-to-action card below. One column on a phone, two from 768 (the fifth card
 * takes the whole row, so it doesn't stand alone), five in a row from 1280. Layout: docs/about.md;
 * texts: docs/copy.md, «Сторінка About», «How I work with AI» (facts: docs/facts.md, «Як працюю з AI»).
 */
export function AboutAI({ locale }: { locale: Locale }) {
  const { ai } = getDictionary(locale).about;
  return (
    <section id="ai" aria-labelledby="ai-title" className="flex flex-col gap-8 pt-section-48">
      <div className="flex flex-col gap-3">
        <h2 id="ai-title" data-reveal="title" className="text-heading">
          {ai.title}
        </h2>
        <p data-reveal="text" className="max-w-lead text-body md:text-lead">
          {ai.intro}
        </p>
      </div>

      <ol data-reveal="items" className="grid gap-3 md:grid-cols-2 md:gap-6 xl:grid-cols-5">
        {ai.stages.map((item) => (
          <li key={item.stage} className="flex flex-col gap-3 rounded-card bg-surface p-6 md:last:odd:col-span-2 xl:last:odd:col-span-1">
            {/* Stage as a small pill in `canvas` on the `surface` card, the same shape as the buttons. */}
            <p className="self-start rounded-control bg-canvas px-3 py-2 text-caption font-medium">{item.stage}</p>
            <h3 className="text-heading">{item.tool}</h3>
            <p className="text-body">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
