import { cacheLife } from "next/cache";
import { contactLinks, textLinkClass } from "./links";

// The year is read when the page is cached and refreshed daily: Cache Components don't allow
// a bare `new Date()` while prerendering.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Footer (#footer): name, year, LinkedIn and Behance. Stacked on a phone, one row from md. */
export function SiteFooter() {
  return (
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
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
      </ul>
    </footer>
  );
}
