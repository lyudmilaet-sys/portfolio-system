import type { Metadata } from "next";

/**
 * SEO and sharing tags for the site (not the admin). metadataBase in src/app/(site)/layout.tsx turns the
 * paths below into full addresses (https://portfolio-system-psi.vercel.app/…).
 *
 * Next.js replaces a parent's openGraph as a whole when a page sets its own, so every page builds its tags
 * here: title, description, og:title, og:description, og:url and an og:image (the shared one by default).
 */

export const siteName = "Liudmyla Khlystun";

/** Shared sharing image, 1200 × 630: used by every page and by cases without their own OG image. */
export const defaultShareImage = { url: "/og-default.jpg", width: 1200, height: 630, alt: "Liudmyla Khlystun, UX/UI Designer & AI UX/UI Engineer" };

type ShareImage = { url: string; width?: number; height?: number; alt?: string };

export function pageMetadata({
  title,
  description,
  path,
  image = defaultShareImage,
  type = "website",
}: {
  /** Full page title, e.g. «About | Liudmyla Khlystun». Also used as og:title. */
  title: string;
  /** One or two sentences for search results; also og:description. */
  description: string;
  /** Page address from the site root, e.g. /about. */
  path: string;
  image?: ShareImage;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, url: path, siteName, type, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
