import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { Button } from "@/components/Button/Button";

/**
 * About page (/about), #next: the closing call to action in a light card (`surface`, like the form in
 * Contacts). The button leads to the Contact page (/contact). On a phone the text sits above a
 * full-width button; from 1024 the button stands to the right of the text.
 * Texts: docs/copy.md, «Сторінка About»; layout: docs/about.md.
 */
export function AboutCta({ locale }: { locale: Locale }) {
  const { cta } = getDictionary(locale).about;
  return (
    <section id="next" aria-labelledby="next-title" className="pt-section-48">
      <div
        data-reveal="block"
        className="flex flex-col items-start gap-6 rounded-card bg-surface p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
      >
        <div className="flex flex-col gap-3">
          <h2 id="next-title" data-reveal="title" className="text-heading">
            {cta.title}
          </h2>
          <p className="text-body md:text-lead">{cta.text}</p>
        </div>
        <Button href={localePath(locale, "/contact")} size="lg" fullWidth="mobile" className="shrink-0">
          {cta.button}
        </Button>
      </div>
    </section>
  );
}
