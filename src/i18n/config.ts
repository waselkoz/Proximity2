// Site languages. English lives at the bare URLs (/, /portfolio); next.config rewrites those to /en/...
// French and Arabic live under /fr and /ar. Arabic pages are laid out right to left.
// Client components import this file, so it must not import the dictionaries (see dict.ts).
export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const NATIVE_NAMES: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية" };

export const isLocale = (s: string): s is Locale => (LOCALES as readonly string[]).includes(s);
export const dirOf = (lang: Locale) => (lang === "ar" ? "rtl" : "ltr");

/** A path on the site in the given language: localPath("fr", "/portfolio") is "/fr/portfolio". */
export const localPath = (lang: Locale, path: string) => (lang === "en" ? path : `/${lang}${path === "/" ? "" : path}`);

/** A section on the home page, e.g. homeHash("fr", "contact") is "/fr#contact". */
export const homeHash = (lang: Locale, id: string) => `${lang === "en" ? "/" : `/${lang}`}#${id}`;

/** Fills {name} placeholders: fill("Step {n}", { n: 2 }) is "Step 2". */
export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
