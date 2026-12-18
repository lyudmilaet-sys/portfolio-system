import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { Navigation } from "@/components/Navigation/Navigation";
import { LanguageLinks } from "./LanguageLinks";
import { pageLinks } from "./links";

/**
 * Header (#nav): the Navigation component — name → home page, About, Works, Contact — and the language switch.
 * From lg the switch sits in the row after the links (32 + 64 = 96 px from them at xl);
 * below lg it is inside the open menu, where -ml-2 lines its padded links up with the menu items.
 */
export function SiteHeader({ locale }: { locale: Locale }) {
  const { nav } = getDictionary(locale);
  return (
    <header id="nav" className="pt-6 xl:pt-section-40">
      <Navigation
        items={pageLinks(locale)}
        homeHref={localePath(locale, "/")}
        menuLabel={nav.menu}
        ariaLabel={nav.label}
        extra={
          <div className="-ml-2 lg:ml-0 xl:pl-section-64">
            <LanguageLinks locale={locale} ariaLabel={nav.languages} />
          </div>
        }
      />
    </header>
  );
}
