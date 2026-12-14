import type { StaticImageData } from "next/image";
import Link from "next/link";
import { getPublishedWork } from "@/app/lib/work";
import coverFluentia from "@/assets/cover-fluentia.png";
import coverHealthMate from "@/assets/cover-healthmate.png";
import coverHotelNostalgia from "@/assets/cover-hotel-nostalgia.webp";
import coverOldLion from "@/assets/cover-old-lion.png";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { textLinkClass } from "./links";

// Order and texts: docs/plan.md, block 5. Covers from the case files in Figma (src/assets/cover-*.png);
// Hotel Nostalgia's from its Behance project. `slug` is the case's address in Keystatic: while that case
// is published the card opens /work/<slug>; cases without a published page point to #cases.
const cases: { title: string; description: string; image: StaticImageData; slug?: string }[] = [
  {
    title: "Old Lion: One App for Every Book",
    slug: "old-lion-book-app",
    // Word joiners and no-break spaces (here and below) keep the period on one line when the text wraps.
    description: "Mobile app · IT School Go IT internship for Old Lion Publishing House · Oct⁠–⁠Nov 2026",
    image: coverOldLion,
  },
  { title: "Fluentia: Learn by Live Practice", slug: "fluentia-language-learning-app", description: "Mobile app · IT School Go IT course project · Aug⁠–⁠Sep 2026", image: coverFluentia },
  { title: "HealthMate: Simple Health Tracking", slug: "healthmate-web-service", description: "Web service · IT School Go IT course project · Jun⁠–⁠Jul 2026", image: coverHealthMate },
  {
    title: "Hotel Nostalgia: A Clearer, Warmer Website",
    description: "Website redesign · IT School Go IT course project · May 2026",
    image: coverHotelNostalgia,
  },
];

/**
 * Selected works (#cases): right under the hero, titles visible without scrolling on 1440×900.
 * Under the cards, «All works →» leads to the Works page (/work).
 */
export async function Cases() {
  const published = new Set((await getPublishedWork()).map(({ slug }) => slug));
  return (
    <section id="cases" aria-labelledby="cases-title" className="flex flex-col gap-8">
      <h2 id="cases-title" className="sr-only">
        Selected works
      </h2>
      <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {cases.map((item) => (
          <li key={item.title}>
            <WorkCard
              title={item.title}
              description={item.description}
              href={item.slug && published.has(item.slug) ? `/work/${item.slug}` : "#cases"}
              image={item.image}
              sizes="(min-width: 1280px) 296px, (min-width: 768px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>
      <Link href="/work" className={`self-start font-medium ${textLinkClass}`}>
        All works{" "}
        <span aria-hidden="true" className="text-accent">
          →
        </span>
      </Link>
    </section>
  );
}
