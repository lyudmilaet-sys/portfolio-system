import type { Metadata } from "next";
import { getDictionary } from "./dictionaries";
import { localePath, locales, ogLocales, type Locale } from "./i18n";

/**
 * SEO and sharing tags for the site (not the admin). metadataBase in the site layouts turns the
 * paths below into full addresses (https://portfolio-system-psi.vercel.app/…).
 *
 * Next.js replaces a parent's openGraph as a whole when a page sets its own, so every page builds its tags
 * here: title, description, og:title, og:description, og:url, og:locale and an og:image (the shared one by default).
 * Each page also names its address in every language (hreflang), so search engines link /about and /de/about.
 */

export const siteName = "Liudmyla Khlystun";

/** The live site: relative image and page paths in metadata become full addresses (og:image, og:url). */
export const metadataBase = new URL("https://portfolio-system-psi.vercel.app/");

type ShareImage = { url: string; width?: number; height?: number; alt?: string };

/** Shared sharing image, 1200 × 630: used by every page and by cases without their own OG image. */
export function defaultShareImage(locale: Locale): ShareImage {
  return { url: "/og-default.jpg", width: 1200, height: 630, alt: getDictionary(locale).site.shareImageAlt };
}

/** Fallback tags of the whole site in a language (the layouts); every page sets its own through pageMetadata. */
export function siteMetadata(locale: Locale): Metadata {
  const { site } = getDictionary(locale);
  const image = defaultShareImage(locale);
  return {
    metadataBase,
    title: site.title,
    description: site.description,
    openGraph: { siteName, type: "website", locale: ogLocales[locale], images: [image] },
    twitter: { card: "summary_large_image", images: [image.url] },
  };
}

export function pageMetadata({
  locale,
  title,
  description,
  path,
  image,
  type = "website",
  languages = locales,
}: {
  locale: Locale;
  /** Full page title, e.g. «About | Liudmyla Khlystun». Also used as og:title. */
  title: string;
  /** One or two sentences for search results; also og:description. */
  description: string;
  /** The page's English address from the site root, e.g. /about; the German one gets /de in front. */
  path: string;
  image?: ShareImage;
  type?: "website" | "article";
  /** Languages this page exists in (a case may lack a German version). */
  languages?: readonly Locale[];
}): Metadata {
  const url = localePath(locale, path);
  const shareImage = image ?? defaultShareImage(locale);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries([
        ...languages.map((language) => [language, localePath(language, path)]),
        // Visitors whose language is neither get the English page.
        ...(languages.includes("en") ? [["x-default", path]] : []),
      ]),
    },
    openGraph: { title, description, url, siteName, type, locale: ogLocales[locale], images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
