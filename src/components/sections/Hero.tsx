import Image from "next/image";
import portrait from "@/assets/portrait.png";
import { Button } from "@/components/Button/Button";

const path = ["20 years of teaching", "UX/UI", "AI"];

/** First screen (#hero): text on the left, photo with the path caption on the right (photo first on narrow screens). */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="flex flex-col gap-8 lg:flex-row lg:gap-section-96">
      <div className="flex flex-1 flex-col gap-8 lg:justify-between lg:gap-section-48">
        <div className="flex flex-col gap-8">
          <h1 id="hero-title" className="max-w-headline text-heading md:text-display-tablet xl:text-display">
            I design intuitive products that <span className="text-highlight">people like</span> and that{" "}
            <span className="text-highlight">work for business</span>.
          </h1>
          {/* Approved copy: docs/copy.md. highlight (copper) marks the result and the difference (CLAUDE.md, colours). */}
          <p className="max-w-lead text-body md:text-lead">
            UX/UI Designer &amp; AI UX/UI Engineer with a <span className="font-medium text-highlight">teaching background</span>,
            turning complex information into <span className="font-medium text-highlight">clear digital products</span> for
            startups and tech companies.
          </p>
        </div>
        {/* On a phone the buttons stack and fill the width (docs/homepage.md). */}
        <div className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-start">
          <Button href="#cases" fullWidth="mobile">
            View case studies
          </Button>
          {/* The site is in English, so the button gives the English CV; the German one is on /contact. */}
          <Button variant="secondary" fullWidth="mobile" href="/cv/CV_Liudmyla_Khlystun.pdf" download>
            Download CV
          </Button>
        </div>
      </div>

      <div className="order-first flex w-full max-w-photo shrink-0 flex-col gap-6 lg:order-none lg:w-photo">
        <div className="relative aspect-portrait w-full overflow-hidden rounded-card bg-surface">
          <Image
            src={portrait}
            alt="Liudmyla Khlystun"
            fill
            preload
            sizes="(min-width: 1024px) 320px, 100vw"
            className="object-cover"
          />
        </div>
        <p className="flex items-center justify-between whitespace-nowrap text-body font-medium">
          {path.map((step, index) => (
            <span key={step} className="contents">
              {index > 0 && (
                <>
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                  <span className="sr-only">, then </span>
                </>
              )}
              <span>{step}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
