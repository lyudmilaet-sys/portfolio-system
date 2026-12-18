"use client";

import { usePathname } from "next/navigation";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { basePath, localePath, type Locale } from "@/app/lib/i18n";

/**
 * The header's EN / DE switch: each language leads to the same page in that language
 * (/about ↔ /de/about, /work/old-lion-book-app ↔ /de/work/old-lion-book-app). docs/i18n.md.
 */
export function LanguageLinks({ locale, ariaLabel }: { locale: Locale; ariaLabel: string }) {
  const page = basePath(usePathname());
  return (
    <LanguageSwitch
      current={locale}
      ariaLabel={ariaLabel}
      languages={[
        { code: "en", label: "EN", name: "English", href: localePath("en", page) },
        { code: "de", label: "DE", name: "Deutsch", href: localePath("de", page) },
      ]}
    />
  );
}
