// Thick brand-coloured ribbons sweeping behind a section heading, echoing the strokes of the Proximity mark.
// Static SVG, no animation, so it costs nothing while scrolling. "slice" keeps the curves crossing the middle on phones.
const TONES = {
  // edge: a narrow band along the main ribbon, lighter above it on dark, a soft fold below it on light
  dark: { main: "#90243B", second: "#C2546C", line: "#FFFFFF", edge: "#E07A90", edgeY: -46 },
  light: { main: "#FFFFFF", second: "#FFFFFF", line: "#C2546C", edge: "#E3BCC6", edgeY: 52 },
};

const MAIN = "M-120 860C240 860 420 600 720 560S1180 420 1560 380";

export default function Ribbons({ tone, className = "" }: { tone: keyof typeof TONES; className?: string }) {
  const c = TONES[tone];
  const id = `ribbon-${tone}`;
  const fade = (name: string, color: string, peak: number) => (
    <linearGradient id={`${id}-${name}`} x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor={color} stopOpacity="0" />
      <stop offset=".3" stopColor={color} stopOpacity={peak} />
      <stop offset=".75" stopColor={color} stopOpacity={peak} />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </linearGradient>
  );
  return (
    <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className={`h-full w-full ${className}`}>
      <defs>
        {fade("a", c.main, tone === "dark" ? 0.75 : 0.9)}
        {fade("b", c.second, tone === "dark" ? 0.35 : 0.6)}
        {fade("c", c.line, tone === "dark" ? 0.18 : 0.3)}
        {fade("e", c.edge, tone === "dark" ? 0.3 : 0.7)}
      </defs>
      <g fill="none" strokeLinecap="round">
        <path d={MAIN} stroke={`url(#${id}-a)`} strokeWidth="150" />
        <path d={MAIN} stroke={`url(#${id}-e)`} strokeWidth="28" transform={`translate(0 ${c.edgeY})`} />
        <path d="M-120 990C280 990 470 720 790 680S1250 560 1560 530" stroke={`url(#${id}-b)`} strokeWidth="64" />
        <path d="M-120 1090C320 1090 520 810 860 772S1290 660 1560 650" stroke={`url(#${id}-c)`} strokeWidth="3" />
      </g>
    </svg>
  );
}
