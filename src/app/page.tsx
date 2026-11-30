import { About } from "@/components/sections/About";
import { Areas } from "@/components/sections/Areas";
import { Cases } from "@/components/sections/Cases";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Skills } from "@/components/sections/Skills";

/**
 * Home page: sections from docs/homepage.md, top to bottom. Each section is a component in
 * src/components/sections/. Content width and section spacing come from layout tokens only
 * (max-w-content, section-*); side margins on narrow screens use system steps (px-4, lg:px-8).
 */
export default function Home() {
  return (
    <div id="top" className="bg-canvas px-4 font-sans text-ink lg:px-8 xl:px-section-80">
      <div className="mx-auto max-w-content">
        <SiteHeader />
        <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
          <Hero />
          <Cases />
          <Areas />
          <Skills />
          <About />
          <Contacts />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
