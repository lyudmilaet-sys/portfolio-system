import { cacheLife } from "next/cache";
import Link from "next/link";
import { LogoMark } from "@/components/Logo/Logo";
import { contactLinks, pageLinks, textLinkClass } from "./links";

// The year is read when the page is cached and refreshed daily: Cache Components don't allow
// a bare `new Date()` while prerendering.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

// inline-block: the link box takes the line height (18 px × 1.5 = 27 px), so each target is at least 24 px tall.
const footerLinkClass = `inline-block ${textLinkClass}`;

/**
 * Footer (#footer): the logo mark (32 px), name, year, the pages from the menu (About, Contact), LinkedIn and Behance.
 * Stacked on a phone, one row from md.
 */
export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-3 border-t border-line py-8 text-body md:flex-row md:items-center md:justify-between"
    >
      {/* The logo mark (decorative) before the name, as in the header but smaller and not a link. */}
      <p className="flex items-center gap-3">
        <LogoMark className="size-8" />
        <span>
          Liudmyla Khlystun · <CopyrightYear />
        </span>
      </p>
      <ul className="flex flex-col gap-3 md:flex-row md:gap-8">
        {pageLinks
          .filter((link) => !link.href.includes("#"))
          .map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={footerLinkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        {contactLinks
          .filter((link) => link.external)
          .map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
      </ul>
    </footer>
  );
}
