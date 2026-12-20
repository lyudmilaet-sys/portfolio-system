import { ViewTransition, type ReactNode } from "react";
import type { Locale } from "@/app/lib/i18n";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { inter } from "../fonts";
import "../globals.css";

/**
 * Shared frame of every page (docs/layout.md), in one language: <html lang>, background, side margins and
 * content width, the header (#nav) and the footer (#footer). Pages render only their <main>.
 * Used by the two root layouts of the site: English (src/app/(site)/layout.tsx) and German (src/app/(de)/layout.tsx).
 */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={inter.variable}>
      {/* bg-ink under the page: on a screen taller than a short page, the space below the footer stays the footer colour. */}
      <body className="bg-ink text-ink">
        <div id="top" className="overflow-x-clip bg-canvas px-4 font-sans text-ink lg:px-8 xl:px-section-80">
          <div className="mx-auto max-w-content">
            <PreviewBanner />
            <SiteHeader locale={locale} />
            {/* Page change: the old page fades out while the new one fades in (crossfade, globals.css, «Перехід між
                сторінками»). Browsers without view transitions just switch pages. Only the site; not the admin. */}
            <ViewTransition default="page">{children}</ViewTransition>
            <SiteFooter locale={locale} />
          </div>
        </div>
      </body>
    </html>
  );
}
