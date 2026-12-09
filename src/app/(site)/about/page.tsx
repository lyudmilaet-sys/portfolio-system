import { AboutAI } from "@/components/sections/AboutAI";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutStory } from "@/components/sections/AboutStory";

/**
 * About page (/about), opened by «Read more» in About me on the home page. Sections: docs/about.md.
 * The header, the footer and the page frame come from src/app/(site)/layout.tsx (docs/layout.md);
 * spacing of <main> is the same as on the home page.
 */
export default function AboutPage() {
  return (
    <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
      <AboutStory />
      <AboutAI />
      <AboutCta />
    </main>
  );
}
