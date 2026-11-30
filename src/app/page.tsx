import { cacheLife } from "next/cache";
import Image, { type StaticImageData } from "next/image";
import coverFluentia from "@/assets/cover-fluentia.png";
import coverHealthMate from "@/assets/cover-healthmate.png";
import coverHotelNostalgia from "@/assets/cover-hotel-nostalgia.webp";
import coverOldLion from "@/assets/cover-old-lion.png";
import portrait from "@/assets/portrait.png";
import { ContactForm } from "@/app/contact/ContactForm";
import { Button } from "@/components/Button/Button";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Marquee } from "@/components/Marquee/Marquee";
import { Navigation } from "@/components/Navigation/Navigation";
import { WorkCard } from "@/components/WorkCard/WorkCard";

// Pages that don't exist yet are anchors to sections, so no link leads to a 404.
const navItems = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#cases" },
  { label: "Contacts", href: "#contacts" },
];

// No EN / DE versions yet: both stay on this page until translations exist.
const languages = [
  { code: "en", label: "EN", name: "English", href: "/" },
  { code: "de", label: "DE", name: "Deutsch", href: "/" },
];

// Order and texts: docs/plan.md, block 5. Case pages don't exist yet, so cards point to #cases.
// Covers from the case files in Figma (src/assets/cover-*.png); Hotel Nostalgia's from its Behance project.
const cases: { title: string; description: string; image: StaticImageData }[] = [
  {
    title: "Old Lion: One App for Every Book",
    // Word joiners and no-break spaces (here and below) keep the period on one line when the text wraps.
    description: "Mobile app · IT School Go IT internship for Old Lion Publishing House · Sep⁠–⁠Nov 2026",
    image: coverOldLion,
  },
  { title: "Fluentia: Learn by Live Practice", description: "Mobile app · IT School Go IT course project · Aug⁠–⁠Sep 2026", image: coverFluentia },
  { title: "HealthMate: Simple Health Tracking", description: "Web service · IT School Go IT course project · Jun⁠–⁠Jul 2026", image: coverHealthMate },
  {
    title: "Hotel Nostalgia: A Clearer, Warmer Website",
    description: "Website redesign · IT School Go IT course project · May 2026",
    image: coverHotelNostalgia,
  },
];

const path = ["20 years of teaching", "UX/UI", "AI"];

// Marquee: areas of work, list from docs/plan.md, block 3.
const areas = [
  "UX/UI Design",
  "AI UX/UI Engineering",
  "UX Research",
  "Competitor Analysis",
  "User Flow",
  "Information Architecture",
  "Wireframing",
  "Prototyping",
  "UI Design",
  "Design Systems",
  "Interaction Design",
  "Figma",
  "AI Tools (Claude)",
];

// Next to the contact form: texts from docs/copy.md, links from docs/plan.md (block 9).
const contactGroups = [
  {
    title: "Work preferences",
    items: ["Full-time", "Remote or hybrid", "Open to international opportunities", "Available from January 2027"],
  },
  { title: "Languages", items: ["English C1", "German C1", "Ukrainian and Russian native"] },
];

const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/liudmyla-khlystun-72532641b/", external: true },
  { label: "Behance", href: "https://www.behance.net/531cddc8", external: true },
  { label: "lyudmila.et@gmail.com", href: "mailto:lyudmila.et@gmail.com", external: false },
];

// About block: text and numbers from docs/copy.md.
const aboutStats = [
  { value: "20", label: "years of teaching English" },
  { value: "2026", label: "in UX/UI design since March" },
  { value: "4", label: "case studies" },
];

// The year is read when the page is cached and refreshed daily: Cache Components don't allow
// a bare `new Date()` while prerendering.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Home() {
  return (
    <div id="top" className="bg-canvas px-4 font-sans text-ink lg:px-8 xl:px-section-80">
      <div className="mx-auto max-w-content">
        <header id="nav" className="flex flex-wrap items-center justify-between gap-6 pt-6 xl:pt-section-40">
          <a
            href="#top"
            className="rounded-control text-heading outline-ink transition-colors hover:text-accent hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Liudmyla Khlystun
          </a>
          <div className="flex items-center gap-6 xl:gap-section-96">
            <Navigation items={navItems} />
            <LanguageSwitch current="en" languages={languages} />
          </div>
        </header>

        <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
          {/* Hero: text on the left, photo with the path caption on the right (photo first on narrow screens). */}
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
                <Button variant="secondary" fullWidth="mobile" disabled disabledReason="CV coming soon">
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

          {/* Selected works: right under the hero, titles visible without scrolling on 1440×900. */}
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

          {/* Areas of work: block 3 of the plan. 48 + main's 48 gap = 96 from the cases. */}
          <section aria-labelledby="areas-title" className="pt-section-48">
            <h2 id="areas-title" className="sr-only">
              What I do
            </h2>
            <Marquee items={areas} />
          </section>

          {/* About: text on the left, numbers on the right (under the text on narrow screens). 48 + main's 48 gap = 96 from the strip. */}
          <section id="about" aria-labelledby="about-title" className="flex flex-col gap-8 pt-section-48">
            <h2 id="about-title" className="text-heading">
              About me
            </h2>
            <div className="flex flex-col gap-section-48 lg:flex-row lg:justify-between lg:gap-section-96">
              <div className="flex max-w-lead flex-col gap-6 text-body md:text-lead">
                <p>
                  Hi! I&apos;m Liudmyla, a UX/UI Designer and AI UX/UI Engineer. I create digital products where design,
                  technology and artificial intelligence meet. I design interfaces around users&apos; needs, build user
                  flows, create wireframes and prototypes, and use AI tools to speed up research, generate ideas and
                  improve the design process.
                </p>
                <p>
                  For over 20 years I taught English, and this experience helps me create digital products that are easy
                  to use and understand. It taught me to understand people&apos;s needs, analyse their behaviour and
                  explain complex things in simple words.
                </p>
              </div>
              <dl className="grid grid-cols-3 gap-6 lg:flex lg:w-photo lg:shrink-0 lg:flex-col lg:gap-8">
                {aboutStats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
                    <dt className="text-caption text-ink-muted">{stat.label}</dt>
                    <dd className="text-heading md:text-display-tablet">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Contact form: layout in docs/homepage.md. Right column (lg+) stays free for the rest of block 9. */}
          <section id="contacts" aria-labelledby="contacts-title" className="flex flex-col gap-8 pt-section-48">
            <h2 id="contacts-title" className="text-heading">
              Contacts
            </h2>
            <div className="flex flex-col gap-section-48 lg:flex-row lg:justify-between lg:gap-section-96">
              <div className="max-w-lead flex-1">
                <ContactForm />
              </div>

              {/* Call to action and other ways to get in touch: texts in docs/copy.md, layout in docs/homepage.md. */}
              <div className="flex flex-col gap-8 lg:w-photo lg:shrink-0">
                <div className="flex flex-col gap-3">
                  <h3 className="text-lead font-semibold">
                    Open to full-time roles as a UX/UI Designer or AI UX/UI Engineer
                  </h3>
                  <p className="text-body">From startups to large tech companies.</p>
                </div>
                {contactGroups.map((group) => (
                  <div key={group.title} className="flex flex-col gap-2">
                    <h4 className="text-caption font-medium text-ink-muted">{group.title}</h4>
                    <ul className="flex flex-col gap-2 text-body">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="flex flex-col gap-2">
                  <h4 className="text-caption font-medium text-ink-muted">Find me online</h4>
                  <ul className="flex flex-col gap-2 text-body">
                    {contactLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="rounded-control outline-ink transition-colors hover:text-accent hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                          {link.label}
                          {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer: name, year, LinkedIn and Behance. Stacked on a phone, one row from md. */}
        <footer
          id="footer"
          className="flex flex-col gap-3 border-t border-line py-8 text-body md:flex-row md:items-center md:justify-between"
        >
          <p>
            Liudmyla Khlystun · <CopyrightYear />
          </p>
          <ul className="flex flex-col gap-3 md:flex-row md:gap-8">
            {contactLinks
              .filter((link) => link.external)
              .map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-control outline-ink transition-colors hover:text-accent hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
