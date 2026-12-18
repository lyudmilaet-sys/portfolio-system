import type { Locale } from "../i18n";
import { de } from "./de";
import { en, type Dictionary } from "./en";

export type { Dictionary, RichText } from "./en";

const dictionaries: Record<Locale, Dictionary> = { en, de };

/** All texts of the site in one language (server components; client ones get the part they need as props). */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
