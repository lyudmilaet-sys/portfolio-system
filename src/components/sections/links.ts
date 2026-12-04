// Menu items after the name (docs/layout.md). About and Contact are pages, Works is a section of
// the home page (no /works page yet). The anchor starts with «/» so it works from any page.
export const pageLinks = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/#cases" },
  { label: "Contact", href: "/contact" },
];

// Links shared by the contact section and the footer: docs/plan.md, block 9.
export const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/liudmyla-khlystun-72532641b/", external: true },
  { label: "Behance", href: "https://www.behance.net/531cddc8", external: true },
  { label: "lyudmila.et@gmail.com", href: "mailto:lyudmila.et@gmail.com", external: false },
];

/** Text link style shared by the page sections (same as the menu): ink, accent and underline on hover. */
export const textLinkClass =
  "rounded-control outline-ink transition-colors hover:text-accent hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4";
