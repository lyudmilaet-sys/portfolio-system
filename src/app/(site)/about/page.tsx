import { pageMetadata } from "@/app/lib/seo";
import { AboutAI } from "@/components/sections/AboutAI";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutStory } from "@/components/sections/AboutStory";
import { AboutTestimonials } from "@/components/sections/AboutTestimonials";

export const metadata = pageMetadata({
  title: "About | Liudmyla Khlystun",
  description:
    "From 20 years of teaching English to UX/UI design and AI tools: how Liudmyla Khlystun works and what she brings to a product team.",
  path: "/about",
});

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
      <AboutTestimonials />
      <AboutCta />
    </main>
  );
}
