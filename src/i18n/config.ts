export type Locale = (typeof locales)[number];

export const locales = ["en", "fr"] as const;
export const defaultLocale: Locale = "en";

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const isLocale = (value?: string | null): value is Locale =>
  locales.includes(value as Locale);

// Picks the visitor's preferred supported language from Accept-Language.
export const matchLocale = (acceptLanguage?: string | null): Locale => {
  const preferred = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return {
        language: tag.toLowerCase().split("-")[0],
        quality: q ? Number(q.trim().slice(2)) : 1,
      };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .find(({ language }) => isLocale(language));

  return (preferred?.language as Locale) ?? defaultLocale;
};
