import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Navigation } from "@/components/Navigation/Navigation";
import { pageLinks } from "./links";

// No EN / DE versions yet: both stay on this page until translations exist.
const languages = [
  { code: "en", label: "EN", name: "English", href: "/" },
  { code: "de", label: "DE", name: "Deutsch", href: "/" },
];

/**
 * Header (#nav): the Navigation component — name → /, About, Works, Contact — and the language switch.
 * From lg the switch sits in the row after the links (32 + 64 = 96 px from them at xl);
 * below lg it is inside the open menu, where -ml-2 lines its padded links up with the menu items.
 */
export function SiteHeader() {
  return (
    <header id="nav" className="pt-6 xl:pt-section-40">
      <Navigation
        items={pageLinks}
        extra={
          <div className="-ml-2 lg:ml-0 xl:pl-section-64">
            <LanguageSwitch current="en" languages={languages} />
          </div>
        }
      />
    </header>
  );
}
