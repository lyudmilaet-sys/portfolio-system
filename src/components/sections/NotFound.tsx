import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { Button } from "@/components/Button/Button";
import { IntroReveal } from "@/components/motion/IntroReveal";

/**
 * Page for an address that doesn't exist (404), #not-found: a small «404», one sentence and two links — home and the
 * list of works. Same type, colours and spacing as the first screens of the other pages.
 * Layout: docs/layout.md, «Сторінка 404»; texts: docs/copy.md, «Сторінка 404».
 */
export function NotFound({ locale }: { locale: Locale }) {
  const { notFound } = getDictionary(locale);
  return (
    <IntroReveal>
      <section id="not-found" aria-labelledby="not-found-title" className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p data-intro="label" className="text-lead font-semibold">
            404
          </p>
          <h1
            id="not-found-title"
            data-intro="title"
            className="max-w-headline text-heading md:text-display-tablet xl:text-display"
          >
            {notFound.heading}
          </h1>
        </div>
        {/* On a phone the buttons stack and fill the width, as in the hero. */}
        <div data-intro="actions" className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-start">
          <Button href={localePath(locale, "/")} fullWidth="mobile">
            {notFound.homeButton}
          </Button>
          <Button variant="secondary" href={localePath(locale, "/work")} fullWidth="mobile">
            {notFound.worksButton}
          </Button>
        </div>
      </section>
    </IntroReveal>
  );
}
