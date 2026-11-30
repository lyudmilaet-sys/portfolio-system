import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Navigation } from "@/components/Navigation/Navigation";
import { textLinkClass } from "./links";

// Menu items lead to sections of this page (docs/homepage.md); pages that don't exist yet get no links.
const navItems = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#cases" },
  { label: "Contacts", href: "#contacts" },
];

// No EN / DE versions yet: both stay on this page until translations exist.
const languages = [
  { code: "en", label: "EN", name: "English", href: "/" },
  { code: "de", label: "DE", name: "Deutsch", href: "/" },
];

/** Header (#nav): name back to the top, menu and language switch. */
export function SiteHeader() {
  return (
    <header id="nav" className="flex flex-wrap items-center justify-between gap-6 pt-6 xl:pt-section-40">
      <a href="#top" className={`text-heading ${textLinkClass}`}>
        Liudmyla Khlystun
      </a>
      <div className="flex items-center gap-6 xl:gap-section-96">
        <Navigation items={navItems} />
        <LanguageSwitch current="en" languages={languages} />
      </div>
    </header>
  );
}
