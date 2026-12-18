/**
 * Site languages (docs/i18n.md): English at the root (/about), German under /de (/de/about).
 * The page names are the same in both languages, so switching only adds or removes /de.
 */

export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** og:locale of each language. */
export const ogLocales: Record<Locale, string> = { en: "en_US", de: "de_DE" };

/**
 * A page address in a language. `path` is the English address from the site root: «/», «/about», «/#cases».
 * localePath("de", "/about") → «/de/about»; localePath("de", "/") → «/de»; localePath("de", "/#cases") → «/de#cases».
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  if (path === "/") return "/de";
  if (path.startsWith("/#")) return `/de${path.slice(1)}`;
  return `/de${path}`;
}

/** The English address of a page from its address in any language: «/de/about» → «/about», «/de» → «/». */
export function basePath(pathname: string): string {
  if (pathname === "/de") return "/";
  if (pathname.startsWith("/de/")) return pathname.slice(3);
  return pathname;
}

/** The language of an address: «/de…» is German, everything else English. */
export function localeOf(pathname: string): Locale {
  return pathname === "/de" || pathname.startsWith("/de/") ? "de" : "en";
}
