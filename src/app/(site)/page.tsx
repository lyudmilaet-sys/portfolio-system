import { pageMetadata } from "@/app/lib/seo";
import { About } from "@/components/sections/About";
import { Areas } from "@/components/sections/Areas";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";

export const metadata = pageMetadata({
  title: "Liudmyla Khlystun | UX/UI Designer",
  description:
    "Portfolio of Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer: case studies of mobile apps and web services, from research to UI.",
  path: "/",
});

/**
 * Home page: sections from docs/homepage.md, top to bottom. Each section is a component in
 * src/components/sections/. The header, the footer, the background, side margins and content width
 * come from src/app/(site)/layout.tsx (docs/layout.md); section spacing comes from layout tokens only (section-*).
 * No bottom padding: the Contacts band runs down to the footer.
 */
export default function Home() {
  return (
    <main className="flex flex-col gap-section-48 pt-8 xl:pt-section-64">
      <Hero />
      <Cases />
      <Areas />
      <About />
      <Contacts />
    </main>
  );
}
