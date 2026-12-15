// Loading skeleton for next/image: an animated shimmer used as the `placeholder`.
// Next shows it behind the image and removes it as soon as the image has loaded.
const svg = (base: string, glow: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300" preserveAspectRatio="none">` +
  `<defs><linearGradient id="g"><stop stop-color="${base}" offset="20%"/><stop stop-color="${glow}" offset="50%"/><stop stop-color="${base}" offset="80%"/></linearGradient></defs>` +
  `<rect width="400" height="300" fill="${base}"/><rect id="r" width="400" height="300" fill="url(#g)"/>` +
  `<animate href="#r" attributeName="x" from="-400" to="400" dur="1.3s" repeatCount="indefinite"/></svg>`;

const url = (s: string) => `data:image/svg+xml,${encodeURIComponent(s)}` as const;

/** For images on dark backgrounds (photos, dark site screenshots). */
export const SHIMMER_DARK = url(svg("#1d1a1f", "#2c282f"));
/** For images on light backgrounds. */
export const SHIMMER_LIGHT = url(svg("#ecebee", "#f7f6f8"));
