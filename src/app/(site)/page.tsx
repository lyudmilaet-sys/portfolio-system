import { About } from "@/components/sections/About";
import { Areas } from "@/components/sections/Areas";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";

/**
 * Home page: sections from docs/homepage.md, top to bottom. Each section is a component in
 * src/components/sections/. The header, the footer, the background, side margins and content width
 * come from src/app/(site)/layout.tsx (docs/layout.md); section spacing comes from layout tokens only (section-*).
 */
export default function Home() {
  return (
    <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
      <Hero />
      <Cases />
      <Areas />
      <About />
      <Contacts />
    </main>
  );
}
