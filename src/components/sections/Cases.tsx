import type { StaticImageData } from "next/image";
import Link from "next/link";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { getPublishedWork } from "@/app/lib/work";
import coverFluentia from "@/assets/cover-fluentia-screens.webp";
import coverHealthMate from "@/assets/cover-healthmate.png";
import coverOldLion from "@/assets/cover-old-lion.png";
import coverPortfolio from "@/assets/cover-portfolio.webp";
import { WorkCard } from "@/components/WorkCard/WorkCard";
import { textLinkClass } from "./links";

// Order: docs/plan.md, block 5. Covers from the case files in Figma (src/assets/cover-*.png).
// `slug` is the case's address in Keystatic: while that case is published in the page's language the card
// opens /work/<slug> (/de/work/<slug>); otherwise it points to #cases. Titles and descriptions: the dictionaries.
const cases: { slug: string; image: StaticImageData }[] = [
  { slug: "old-lion-book-app", image: coverOldLion },
  { slug: "fluentia-language-learning-app", image: coverFluentia },
  { slug: "healthmate-web-service", image: coverHealthMate },
  { slug: "portfolio-website", image: coverPortfolio },
];

/**
 * Selected works (#cases): right under the hero. One column on a phone, two from 768, four across
 * the full width from 1280. Under the cards, «All works →» leads to the Works page (/work).
 * pt-4 + main's 48 gap = 64 from the hero buttons (Dec 27, 2026).
 */
export async function Cases({ locale }: { locale: Locale }) {
  const { home, common } = getDictionary(locale);
  const published = new Set((await getPublishedWork(locale)).map(({ slug }) => slug));
  return (
    <section id="cases" aria-labelledby="cases-title" className="flex flex-col gap-8 pt-4">
      <h2 id="cases-title" className="sr-only">
        {home.cases.title}
      </h2>
      <ul data-reveal="sequence" className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {cases.map((item) => {
          const text = home.cases.items[item.slug];
          return (
            <li key={item.slug}>
              <WorkCard
                title={text.title}
                label={text.label}
                description={text.description}
                href={published.has(item.slug) ? localePath(locale, `/work/${item.slug}`) : "#cases"}
                image={item.image}
                sizes="(min-width: 1280px) 300px, (min-width: 768px) 50vw, 100vw"
              />
            </li>
          );
        })}
      </ul>
      <Link href={localePath(locale, "/work")} data-reveal="text" className={`self-start font-medium ${textLinkClass}`}>
        {common.allWorks}{" "}
        <span aria-hidden="true" className="text-accent">
          →
        </span>
      </Link>
    </section>
  );
}
