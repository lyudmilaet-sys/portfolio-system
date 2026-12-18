import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";

/** Menu items after the name (docs/layout.md), in the page's language: About, Works, Contact. */
export function pageLinks(locale: Locale) {
  return getDictionary(locale).nav.items.map((item) => ({ label: item.label, href: localePath(locale, item.path) }));
}

// Links shared by the contact section and the footer: docs/plan.md, block 9.
export const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/liudmyla-khlystun-72532641b/", external: true },
  { label: "Behance", href: "https://www.behance.net/531cddc8", external: true },
  { label: "lyudmila.et@gmail.com", href: "mailto:lyudmila.et@gmail.com", external: false },
];

/** Text link style shared by the page sections (same as the menu): ink, accent and underline on hover. */
export const textLinkClass =
  "rounded-control outline-ink transition-colors hover:text-accent hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4";

/**
 * Text link on a dark band (accent: home #contacts; ink: the footer): canvas text, canvas underline on hover and a
 * canvas focus outline — ink and accent don't show on accent (2.4:1 and 1:1). CLAUDE.md, «Смуга accent».
 */
export const bandLinkClass =
  "rounded-control outline-canvas decoration-canvas hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4";
