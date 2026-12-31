import bn from "./bn.json";
import en from "./en.json";

export const localeMessages = {
  bn,
  en,
} as const;

export const locales = ["bn", "en"] as const;

export type Locale = (typeof locales)[number];
export type LocaleMessages = (typeof localeMessages)[Locale];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getLocaleMessages(locale: Locale): LocaleMessages {
  return localeMessages[locale];
}
