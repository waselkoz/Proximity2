import "server-only";
import { ar } from "./ar";
import { en, type Dict } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";

// Server only: pages pass each client component just the strings it shows, so no dictionary ships to the browser.
const DICTS: Record<Locale, Dict> = { en, fr, ar };
export const getDict = (lang: Locale) => DICTS[lang];
export type { Dict };
