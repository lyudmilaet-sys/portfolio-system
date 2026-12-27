import Image from "next/image";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import portrait from "@/assets/portrait.png";
import { Button } from "@/components/Button/Button";
import { IntroReveal } from "@/components/motion/IntroReveal";
import { Rich } from "./Rich";

/**
 * First screen (#hero): text on the left, photo with the path caption on the right. On a phone the photo goes under
 * the text, so the headline and both buttons fit on the first screen; from 768 to 1023 the photo comes first.
 */
export function Hero({ locale }: { locale: Locale }) {
  const { home, common } = getDictionary(locale);
  const { hero } = home;
  return (
    <IntroReveal>
      <section id="hero" aria-labelledby="hero-title" className="flex flex-col gap-8 lg:flex-row lg:gap-section-96">
        <div className="flex flex-1 flex-col gap-8 lg:justify-between lg:gap-section-48">
          <div className="flex flex-col gap-8">
            <h1
              id="hero-title"
              data-intro="title"
              className="max-w-headline text-heading md:text-display-tablet xl:text-display"
            >
              <Rich text={hero.title} />
            </h1>
            {/* Approved copy: docs/copy.md. highlight (copper) marks the result and the difference (CLAUDE.md, colours). */}
            <p data-intro="text" className="max-w-lead text-body md:text-lead">
              <Rich text={hero.lead} highlightClassName="font-medium" />
            </p>
          </div>
          {/* On a phone the buttons stack and fill the width (docs/homepage.md). */}
          <div data-intro="actions" className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-start">
            {/* Not «View case studies»: the cases stand right under the hero (decision of Liudmyla, Dec 27, 2026). */}
            <Button href={localePath(locale, "/contact")} fullWidth="mobile">
              {hero.contactButton}
            </Button>
            {/* The CV in the page's language: English on /, German (Lebenslauf) on /de. Both are on the Contact page. */}
            <Button variant="secondary" fullWidth="mobile" href={hero.cvHref} download>
              {hero.cvButton}
            </Button>
          </div>
        </div>

        <div className="flex w-full max-w-photo shrink-0 flex-col gap-6 md:order-first lg:order-none lg:w-photo">
          <div data-intro="media" className="relative aspect-portrait w-full overflow-hidden rounded-card bg-surface">
            <Image
              src={portrait}
              alt={hero.photoAlt}
              fill
              preload
              sizes="(min-width: 1024px) 320px, 100vw"
              // Drifts a little inside the frame on scroll (ScrollReveal).
              data-parallax
              className="object-cover"
            />
          </div>
          <p data-intro="text" className="flex items-center justify-between whitespace-nowrap text-body font-medium">
            {hero.path.map((step, index) => (
              <span key={step} className="contents">
                {index > 0 && (
                  <>
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                    <span className="sr-only">{common.then}</span>
                  </>
                )}
                <span>{step}</span>
              </span>
            ))}
          </p>
        </div>
      </section>
    </IntroReveal>
  );
}
