import type { Metadata } from "next";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { inter } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  // Absolute addresses for sharing images (the OG image of a case page).
  metadataBase: new URL("https://portfolio-system-psi.vercel.app"),
  title: "Liudmyla Khlystun | UX/UI Designer",
  description: "Portfolio of Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer.",
};

/**
 * Shared frame of every page (docs/layout.md): background, side margins and content width,
 * the header (#nav) and the footer (#footer). Pages render only their <main>.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-canvas text-ink">
        <div id="top" className="bg-canvas px-4 font-sans text-ink lg:px-8 xl:px-section-80">
          <div className="mx-auto max-w-content">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
