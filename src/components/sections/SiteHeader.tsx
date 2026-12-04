import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Logo } from "@/components/Logo/Logo";
import { Navigation } from "@/components/Navigation/Navigation";

// About and Contact lead to their pages; Works leads to a section of the home page (docs/layout.md).
// The anchor starts with «/» so it works from any page.
const navItems = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/#cases" },
  { label: "Contact", href: "/contact" },
];

// No EN / DE versions yet: both stay on this page until translations exist.
const languages = [
  { code: "en", label: "EN", name: "English", href: "/" },
  { code: "de", label: "DE", name: "Deutsch", href: "/" },
];

/** Header (#nav): logo back to the top, menu and language switch. */
export function SiteHeader() {
  return (
    <header id="nav" className="flex flex-wrap items-center justify-between gap-6 pt-6 xl:pt-section-40">
      <Logo />
      <div className="flex items-center gap-6 xl:gap-section-96">
        <Navigation items={navItems} />
        <LanguageSwitch current="en" languages={languages} />
      </div>
    </header>
  );
}
