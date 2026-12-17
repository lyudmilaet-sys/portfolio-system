import type { Metadata } from "next";
import { defaultShareImage, siteName } from "@/app/lib/seo";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { inter } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  // The live site: relative image and page paths in metadata become full addresses (og:image, og:url).
  metadataBase: new URL("https://portfolio-system-psi.vercel.app/"),
  // Fallbacks only: every page sets its own title, description and og:* through pageMetadata (src/app/lib/seo.ts).
  title: "Liudmyla Khlystun | UX/UI Designer",
  description: "Portfolio of Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer.",
  // Shared sharing image (public/og-default.jpg, 1200 × 630) for pages without their own.
  openGraph: { siteName, type: "website", locale: "en_US", images: [defaultShareImage] },
  twitter: { card: "summary_large_image", images: [defaultShareImage.url] },
};

/**
 * Shared frame of every page (docs/layout.md): background, side margins and content width,
 * the header (#nav) and the footer (#footer). Pages render only their <main>.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      {/* bg-ink under the page: on a screen taller than a short page, the space below the footer stays the footer colour. */}
      <body className="bg-ink text-ink">
        <div id="top" className="overflow-x-clip bg-canvas px-4 font-sans text-ink lg:px-8 xl:px-section-80">
          <div className="mx-auto max-w-content">
            <PreviewBanner />
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
