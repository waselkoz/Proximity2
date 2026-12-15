// Client projects, shared by the home page, /portfolio and the case-study pages.
// Everything here is taken from the live sites; the screenshots in public/work were captured from them.
// The words live in src/i18n (projects); this file holds the images, links and screenshot sizes.
import type { Dict } from "@/i18n/en";

export type Shot = { src: string; width: number; height: number; alt: string };

export type Project = {
  id: string; // also the case-study URL: /portfolio/[id]
  title: string;
  summary: string;
  tags: string[];
  image: string; // desktop screenshot of the live site
  mobileImage: string;
  logo: string;
  url: string;
  // case study
  headline: string;
  industry: string;
  location: string;
  scope: string[];
  stats: { value: string; label: string }[];
  features: { title: string; desc: string }[];
  fullPage: Shot; // the whole phone page, scrollable inside a phone frame
  panels: { title: string; text: string; shots: (Shot & { frame: "phone" | "browser" })[] }[];
};

type Frame = { src: string; width: number; height: number; frame: "phone" | "browser" };
const phone = (src: string): Frame => ({ src, width: 780, height: 1688, frame: "phone" });
const browser = (src: string): Frame => ({ src, width: 1440, height: 900, frame: "browser" });

// panels: the screenshots of each case-study panel, in the order of projects[id].panels[n].alts
const BASE: {
  id: keyof Dict["projects"]; title: string; image: string; mobileImage: string; logo: string; url: string;
  fullPage: { src: string; width: number; height: number }; panels: Frame[][];
}[] = [
  {
    id: "md-parfum",
    title: "M&D Parfum",
    image: "/work/md-desktop.webp",
    mobileImage: "/work/md-mobile.webp",
    logo: "/work/md-logo.webp",
    url: "https://www.m38dparfum.com/",
    fullPage: { src: "/work/md-mobile-full.webp", width: 585, height: 4590 },
    panels: [[phone("/work/md-mobile.webp"), phone("/work/md-ar-mobile.webp")], [browser("/work/md-about.webp")]],
  },
  {
    id: "king-delivery",
    title: "King Delivery",
    image: "/work/kd-desktop.webp",
    mobileImage: "/work/kd-mobile.webp",
    logo: "/work/kd-logo.webp",
    url: "https://www.king-delivery.site/",
    fullPage: { src: "/work/kd-mobile-full.webp", width: 585, height: 8151 },
    panels: [[browser("/work/kd-form-desktop.webp"), phone("/work/kd-form-mobile.webp")], [phone("/work/kd-mobile-25.webp"), phone("/work/kd-mobile-50.webp")]],
  },
];

export const getProjects = (t: Dict): Project[] =>
  BASE.map(({ id, panels, fullPage, ...b }) => {
    const { fullAlt, panels: words, ...text } = t.projects[id];
    return {
      id,
      ...b,
      ...text,
      fullPage: { ...fullPage, alt: fullAlt },
      panels: words.map(({ title, text, alts }, n) => ({ title, text, shots: panels[n].map((s, k) => ({ ...s, alt: alts[k] })) })),
    };
  });
