import type { StaticImageData } from "next/image";
import coverFluentia from "@/assets/cover-fluentia.png";
import coverHealthMate from "@/assets/cover-healthmate.png";
import coverHotelNostalgia from "@/assets/cover-hotel-nostalgia.webp";
import coverOldLion from "@/assets/cover-old-lion.png";
import { WorkCard } from "@/components/WorkCard/WorkCard";

// Order and texts: docs/plan.md, block 5. Case pages don't exist yet, so cards point to #cases.
// Covers from the case files in Figma (src/assets/cover-*.png); Hotel Nostalgia's from its Behance project.
const cases: { title: string; description: string; image: StaticImageData }[] = [
  {
    title: "Old Lion: One App for Every Book",
    // Word joiners and no-break spaces (here and below) keep the period on one line when the text wraps.
    description: "Mobile app · IT School Go IT internship for Old Lion Publishing House · Sep⁠–⁠Nov 2026",
    image: coverOldLion,
  },
  { title: "Fluentia: Learn by Live Practice", description: "Mobile app · IT School Go IT course project · Aug⁠–⁠Sep 2026", image: coverFluentia },
  { title: "HealthMate: Simple Health Tracking", description: "Web service · IT School Go IT course project · Jun⁠–⁠Jul 2026", image: coverHealthMate },
  {
    title: "Hotel Nostalgia: A Clearer, Warmer Website",
    description: "Website redesign · IT School Go IT course project · May 2026",
    image: coverHotelNostalgia,
  },
];

/** Selected works (#cases): right under the hero, titles visible without scrolling on 1440×900. */
export function Cases() {
  return (
    <section id="cases" aria-labelledby="cases-title">
      <h2 id="cases-title" className="sr-only">
        Selected works
      </h2>
      <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {cases.map((item) => (
          <li key={item.title}>
            <WorkCard
              title={item.title}
              description={item.description}
              href="#cases"
              image={item.image}
              sizes="(min-width: 1280px) 296px, (min-width: 768px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
