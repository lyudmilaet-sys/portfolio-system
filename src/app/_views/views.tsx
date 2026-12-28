import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getDictionary } from "@/app/lib/dictionaries";
import { locales, type Locale } from "@/app/lib/i18n";
import { getPreviewSource } from "@/app/lib/preview";
import { pageMetadata } from "@/app/lib/seo";
import { getPreviewCase, getPublishedCase, getPublishedWork } from "@/app/lib/work";
import { About } from "@/components/sections/About";
import { AboutAI } from "@/components/sections/AboutAI";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutStory } from "@/components/sections/AboutStory";
import { AboutTestimonials } from "@/components/sections/AboutTestimonials";
import { Areas } from "@/components/sections/Areas";
import { CaseContent } from "@/components/sections/CaseContent";
import { CaseHeader } from "@/components/sections/CaseHeader";
import { Cases } from "@/components/sections/Cases";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { MoreWork } from "@/components/sections/MoreWork";
import { NotFound } from "@/components/sections/NotFound";
import { WorkList } from "@/components/sections/WorkList";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

/**
 * The site's pages, shared by both languages (docs/i18n.md). The route files are thin: English ones in
 * src/app/(site)/ (/, /about, …), German ones in src/app/(de)/de/ (/de, /de/about, …); each passes its language.
 * The header, the footer and the page frame come from SiteDocument (docs/layout.md); section spacing comes from
 * layout tokens only (section-*). The same <main> spacing on every page except home, whose Contacts band runs
 * down to the footer.
 */

const pageMain = "flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120";

/* Home: sections from docs/homepage.md, top to bottom. */

export function homeMetadata(locale: Locale): Metadata {
  const { home } = getDictionary(locale);
  return pageMetadata({ locale, title: home.title, description: home.description, path: "/" });
}

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <ScrollReveal>
      <main className="flex flex-col gap-section-48 pt-8 xl:pt-section-64">
        <Hero locale={locale} />
        <Cases locale={locale} />
        <Areas locale={locale} />
        <About locale={locale} />
        <Contacts locale={locale} />
      </main>
    </ScrollReveal>
  );
}

/* About (/about), opened by «Read more» in About me on the home page. Sections: docs/about.md. */

export function aboutMetadata(locale: Locale): Metadata {
  const { about } = getDictionary(locale);
  return pageMetadata({ locale, title: about.title, description: about.description, path: "/about" });
}

export function AboutView({ locale }: { locale: Locale }) {
  return (
    <ScrollReveal>
      <main className={pageMain}>
        <AboutStory locale={locale} />
        <AboutAI locale={locale} />
        <AboutTestimonials locale={locale} />
        <AboutCta locale={locale} />
      </main>
    </ScrollReveal>
  );
}

/* Contact (/contact). Sections: docs/contact.md. */

export function contactMetadata(locale: Locale): Metadata {
  const { contact } = getDictionary(locale);
  return pageMetadata({ locale, title: contact.title, description: contact.description, path: "/contact" });
}

export function ContactView({ locale }: { locale: Locale }) {
  return (
    <ScrollReveal>
      <main className={pageMain}>
        <ContactIntro locale={locale} />
        {/* The contact channels stand next to the form, inside ContactFormSection. */}
        <ContactFormSection locale={locale} />
      </main>
    </ScrollReveal>
  );
}

/* Works (/work): every published case from Keystatic in the language, sorted by order (src/app/lib/work.ts). */

export function workMetadata(locale: Locale): Metadata {
  const { work } = getDictionary(locale);
  return pageMetadata({ locale, title: work.title, description: work.description, path: "/work" });
}

export async function WorkView({ locale }: { locale: Locale }) {
  const cases = await getPublishedWork(locale);
  return (
    <ScrollReveal>
      <main className={pageMain}>
        <WorkList cases={cases} locale={locale} />
      </main>
    </ScrollReveal>
  );
}

/*
 * Case (/work/[slug]) from Keystatic. Only published cases are prerendered; a draft or an unknown address shows
 * «not found» even when opened directly, because getPublishedCase returns null for it. With Cache Components the
 * list of addresses must not be empty: at least one case has to be published (in German too, for /de).
 *
 * In draft preview (src/app/lib/preview.ts, opened from the admin) the page is rendered on request for the
 * editor only and shows any case, drafts included, as saved in the admin (from GitHub on the live site).
 */

// cache(): the metadata and the page share one read per request (in preview that is one trip to GitHub).
const getCase = cache(async (slug: string, locale: Locale) => {
  const preview = await getPreviewSource();
  return preview ? getPreviewCase(slug, preview, locale) : getPublishedCase(slug, locale);
});

export async function caseStaticParams(locale: Locale) {
  const cases = await getPublishedWork(locale);
  return cases.map(({ slug }) => ({ slug }));
}

export async function caseMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const item = await getCase(slug, locale);
  if (!item) return notFoundMetadata(locale);
  // hreflang only to the languages the case is published in.
  const languages = (
    await Promise.all(locales.map(async (language) => ((await getPublishedCase(slug, language)) ? language : null)))
  ).filter((language): language is Locale => language !== null);
  // Title — the case name, description — its short description, og:image — the «Sharing image» field in the admin;
  // without one, the shared public/og-default.jpg (pageMetadata default).
  return pageMetadata({
    locale,
    title: `${item.title} | Liudmyla Khlystun`,
    description: item.summary,
    path: `/work/${slug}`,
    type: "article",
    languages: languages.length > 0 ? languages : [locale],
    image: item.ogImage
      ? { url: item.ogImage.src, width: item.ogImage.width, height: item.ogImage.height, alt: item.title }
      : undefined,
  });
}

export async function CaseView({ slug, locale }: { slug: string; locale: Locale }) {
  const item = await getCase(slug, locale);
  if (!item) notFound();
  const others = (await getPublishedWork(locale)).filter((other) => other.slug !== slug);

  return (
    <ScrollReveal>
      <main className={pageMain}>
        <CaseHeader item={item} locale={locale} />
        <CaseContent
          content={item.content}
          imagesAboveHeadings={item.imagesAboveHeadings}
          label={getDictionary(locale).work.case.content}
        />
        <MoreWork cases={others} locale={locale} />
      </main>
    </ScrollReveal>
  );
}

/*
 * Not found (404): shown by src/app/(site)/not-found.tsx and src/app/(de)/not-found.tsx. A wrong case address gets
 * here from CaseView, any other wrong address — from the catch-all pages ([...missing]) of each language, so the
 * visitor always sees the header, the footer and their language. Next.js adds noindex itself.
 */

export function notFoundMetadata(locale: Locale): Metadata {
  return { title: getDictionary(locale).notFound.title };
}

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <main className={pageMain}>
      <NotFound locale={locale} />
    </main>
  );
}
