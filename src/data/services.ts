// What Proximity builds. Drives the services panels, the inquiry form and the footer.
// The words live in src/i18n (serviceText, platforms); this file holds what doesn't change with the language.
import type { Dict } from "@/i18n/en";

export const PICK_EVENT = "proximity:pick-project";

export type Service = {
  id: string;
  label: string;
  line: string;
  inside: { label: string; emoji: string }[]; // emoji: file in public/emoji
  platforms: string; // already joined, e.g. "iOS, Android"
};

type Platform = keyof Dict["platforms"];

// emoji: one per "what's inside" item, in the order of serviceText[id].inside
const BASE: { id: keyof Dict["serviceText"]; emoji: string[]; platforms: Platform[] }[] = [
  { id: "mobile", emoji: ["mobile-phone", "key", "bell", "credit-card", "airplane", "rocket"], platforms: ["iOS", "Android"] },
  { id: "websites", emoji: ["pencil", "speaking-head", "telephone", "zap", "magnifier", "bar-chart"], platforms: ["Web", "Mobile web"] },
  { id: "ecommerce", emoji: ["control-knobs", "cart", "coin", "truck", "label", "globe-meridians"], platforms: ["Web", "iOS", "Android"] },
  { id: "webapps", emoji: ["door", "calendar", "chart-up", "shield", "plug", "lock"], platforms: ["Web", "Tablet"] },
  { id: "desktop", emoji: ["desktop", "arrows", "printer", "gear", "racing-car", "package"], platforms: ["Windows", "macOS"] },
  { id: "crm", emoji: ["busts", "dividers", "receipt", "clipboard", "page", "inbox"], platforms: ["Web", "iOS", "Android"] },
];

export const getServices = (t: Dict): Service[] =>
  BASE.map(({ id, emoji, platforms }) => {
    const s = t.serviceText[id];
    return {
      id,
      label: s.label,
      line: s.line,
      inside: s.inside.map((label, n) => ({ label, emoji: emoji[n] })),
      platforms: platforms.map((p) => t.platforms[p]).join(t.listSep),
    };
  });
