// Menu items after the name (docs/layout.md): all three are pages. Works is the list of cases from Keystatic.
export const pageLinks = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/work" },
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

/**
 * Text link on a dark band (accent: home #contacts; ink: the footer): canvas text, canvas underline on hover and a
 * canvas focus outline — ink and accent don't show on accent (2.4:1 and 1:1). CLAUDE.md, «Смуга accent».
 */
export const bandLinkClass =
  "rounded-control outline-canvas decoration-canvas hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4";
