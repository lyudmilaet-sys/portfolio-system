import { cacheLife } from "next/cache";
import Link from "next/link";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { LogoMark } from "@/components/Logo/Logo";
import { HomeLink } from "./HomeLink";
import { bandLinkClass, contactLinks, pageLinks } from "./links";

// The year is read when the page is cached and refreshed daily: Cache Components don't allow
// a bare `new Date()` while prerendering.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

// inline-block: the link box takes the line height (18 px × 1.5 = 27 px), so each target is at least 24 px tall.
const footerLinkClass = `inline-block ${bandLinkClass}`;

/**
 * Footer (#footer): the logo mark (32 px) and name (a link to the home page), year, the pages from the menu (About, Works, Contact), LinkedIn and Behance.
 * Stacked on a phone, one row from md. Sits on an ink band (the darkest mocha) as wide as the window, on every page:
 * canvas text, band links, the light logo mark (Dec 17, 2026). On the home page it follows the accent Contacts band;
 * the change of shade separates them, so there is no line.
 */
export function SiteFooter({ locale }: { locale: Locale }) {
  const { common } = getDictionary(locale);
  return (
    <footer
      id="footer"
      className="relative flex flex-col gap-3 py-8 text-body text-canvas md:flex-row md:items-center md:justify-between"
    >
      {/* The band: as wide as the window, behind the content (like #contacts). -bottom-2 covers the sub-pixel seam
          above the body (also ink). The part under the scrollbar is cut off by overflow-x-clip in the layout. */}
      <div aria-hidden="true" className="absolute top-0 -bottom-2 left-1/2 w-screen -translate-x-1/2 bg-ink" />
      {/* The logo mark (decorative) and the name lead to the home page, as in the header (Dec 27, 2026); the year is
          plain text. The underline is on the name only, so the link has its own classes instead of bandLinkClass. */}
      <p className="relative flex items-center whitespace-nowrap">
        <HomeLink
          href={localePath(locale, "/")}
          className="group inline-flex items-center gap-3 rounded-control outline-canvas focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <LogoMark className="size-8" tone="light" />
          <span className="decoration-canvas group-hover:link-underline">Liudmyla Khlystun</span>
        </HomeLink>
        <span className="whitespace-pre">
          {" · "}
          <CopyrightYear />
        </span>
      </p>
      {/* gap-4 up to lg: the German links and the name fit one row at 768. */}
      <ul className="relative flex flex-col gap-3 md:flex-row md:gap-4 lg:gap-8">
        {pageLinks(locale).map((link) => (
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
                <span className="sr-only">{common.newTab}</span>
              </a>
            </li>
          ))}
      </ul>
    </footer>
  );
}
