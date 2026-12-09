import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keystatic | Liudmyla Khlystun",
  robots: { index: false, follow: false },
};

/**
 * Root layout of the CMS admin (/keystatic). Separate from the site's root layout
 * (src/app/(site)/layout.tsx): no header, footer, site background or globals.css,
 * so Keystatic takes the whole screen with its own styles.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
