import Image from "next/image";
import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";
import hike from "@/assets/about-hike.jpg";
import { IntroReveal } from "@/components/motion/IntroReveal";
import { Rich } from "./Rich";

/**
 * About page (/about), #story, variant B: a small «About me» label with a large thesis and the path line
 * (like the hero caption), then Liudmyla's text as four labelled steps between `line` dividers and a photo
 * of Liudmyla outdoors. The photo comes first: above the steps on 375 and 768, from 1024 to the left of them,
 * staying in view while they scroll.
 * Layout: docs/about.md; texts: docs/copy.md, «Сторінка About».
 */
export function AboutStory({ locale }: { locale: Locale }) {
  const { about, common } = getDictionary(locale);
  const { story } = about;
  const steps = story.steps;
  return (
    <IntroReveal>
      <section id="story" aria-labelledby="story-title" className="flex flex-col gap-section-48">
        <div className="flex flex-col gap-3">
          {/* Label that names the page, like «Get in touch» in Contacts; the thesis below is the large title. */}
          <h1 id="story-title" data-intro="label" className="text-lead font-semibold">
            {story.label}
          </h1>
          <p data-intro="title" className="max-w-headline text-heading md:text-display-tablet xl:text-display">
            <Rich text={story.thesis} />
          </p>
          <p data-intro="text" className="flex flex-wrap items-center gap-2 pt-3 md:gap-3 text-body font-medium">
            {steps.map((step, index) => (
              <span key={step.label} className="contents">
                {index > 0 && (
                  <>
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                    <span className="sr-only">{common.then}</span>
                  </>
                )}
                <span>{step.label}</span>
              </span>
            ))}
          </p>
        </div>

        {/* Photo first: above the steps on 375 and 768, to the left of them from 1024. */}
        <div className="flex flex-col gap-section-40 lg:flex-row lg:gap-section-96">
          {/* The photo lies on a decorative sheet (`line`) shifted 16 px right and down, like the sheet in the case covers.
            Width: full on 375, half the content on 768, 320 px from 1024. On 375 the photo is 16 px narrower
            (pr-4), so the shifted sheet ends at the content edge instead of the screen edge. */}
          <div className="relative w-full shrink-0 self-start pr-4 md:w-1/2 md:pr-0 lg:sticky lg:top-8 lg:w-photo">
            <div
              aria-hidden="true"
              data-intro="media"
              className="absolute inset-0 right-4 translate-x-4 translate-y-4 rounded-card bg-line md:right-0"
            />
            <div data-intro="media" className="relative aspect-portrait overflow-hidden rounded-card bg-surface">
              <Image
                src={hike}
                alt={story.photoAlt}
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
                placeholder="blur"
                // Drifts a little inside the frame on scroll (ScrollReveal).
                data-parallax
                // Landscape shot: keep the left part, where Liudmyla stands, in the portrait frame.
                className="object-cover object-left"
              />
            </div>
          </div>

          {/* The `line` dividers are 1 px elements, not borders, so they can be drawn from left to right on scroll. */}
          <ol data-reveal="items" className="flex flex-1 flex-col self-start">
            {steps.map((step, index) => (
              <li key={step.label} className="relative grid gap-2 py-6 md:grid-cols-4 md:gap-6">
                <span aria-hidden="true" data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-line" />
                <h2 className="text-body font-medium text-ink-muted">{step.label}</h2>
                <p className="text-body md:col-span-3 md:text-lead">{step.text}</p>
                {index === steps.length - 1 && (
                  <span aria-hidden="true" data-reveal="line" className="absolute inset-x-0 bottom-0 h-px bg-line" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </IntroReveal>
  );
}
