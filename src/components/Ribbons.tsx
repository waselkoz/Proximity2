// Thick brand-coloured ribbons, echoing the strokes of the Proximity mark. One ribbon runs on down the page: where it
// leaves a section through the bottom (at "end"), the next section takes it up at the top (at "start"). Both draw the
// same crossing split at the seam, in boxes of the same height and width, so it reads as one ribbon passing behind the gap.
// Static SVG, no animation, so it costs nothing while scrolling. "slice" keeps the curves crossing the middle on phones.
const TONES = {
  // edge: a narrow band along the main ribbon, lighter above it on dark, a soft fold below it on light
  dark: { main: "#90243B", second: "#C2546C", line: "#FFFFFF", edge: "#E07A90", edgeY: -46 },
  light: { main: "#FFFFFF", second: "#FFFFFF", line: "#C2546C", edge: "#E3BCC6", edgeY: 52 },
};

// The opening sweep behind the services heading, rising to the right: main ribbon, second band, thin line.
const OPEN = [
  "M-120 860C240 860 420 600 720 560S1180 420 1560 380",
  "M-120 990C280 990 470 720 790 680S1250 560 1560 530",
  "M-120 1090C320 1090 520 810 860 772S1290 660 1560 650",
];
// Crossings, 1800 high with the seam at y 900. "left" comes in at the right edge, leaves through the seam heading left
// and goes out at the left edge of the next section; "right" is its mirror. The bands follow it, shifted by dx, 110 down.
const CROSS = {
  left: { d: "M1740 300C1300 380 980 680 760 900S100 1400 -300 1440", dx: 80 },
  right: { d: "M-300 300C140 380 460 680 680 900S1340 1400 1740 1440", dx: -80 },
};

type Props = { tone: keyof typeof TONES; cross?: keyof typeof CROSS; at?: "start" | "end"; className?: string };

export default function Ribbons({ tone, cross, at, className = "" }: Props) {
  const c = TONES[tone];
  const x = cross && CROSS[cross];
  const [main, second, line] = x ? [x.d, x.d, x.d] : OPEN;
  const shift = (k: number) => (x ? `translate(${x.dx * k} ${110 * k})` : undefined);
  const id = `ribbon-${tone}-${cross ?? "open"}-${at ?? ""}`; // unique per page: each piece appears once
  const fade = (name: string, color: string, peak: number) => (
    <linearGradient id={`${id}-${name}`} x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor={color} stopOpacity="0" />
      <stop offset=".3" stopColor={color} stopOpacity={peak} />
      <stop offset=".75" stopColor={color} stopOpacity={peak} />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </linearGradient>
  );
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 h-[640px] overflow-hidden sm:h-[860px] ${at === "end" ? "bottom-0" : "top-0"} ${className}`}>
      <svg
        viewBox={at === "start" ? "0 900 1440 900" : "0 0 1440 900"}
        preserveAspectRatio={`xMid${at === "start" ? "YMin" : at === "end" ? "YMax" : "YMid"} slice`}
        className="h-full w-full"
      >
        <defs>
          {fade("a", c.main, tone === "dark" ? 0.75 : 0.9)}
          {fade("b", c.second, tone === "dark" ? 0.35 : 0.6)}
          {fade("c", c.line, tone === "dark" ? 0.18 : 0.3)}
          {fade("e", c.edge, tone === "dark" ? 0.3 : 0.7)}
        </defs>
        <g fill="none" strokeLinecap="round">
          <path d={main} stroke={`url(#${id}-a)`} strokeWidth="150" />
          <path d={main} stroke={`url(#${id}-e)`} strokeWidth="28" transform={`translate(0 ${c.edgeY})`} />
          <path d={second} stroke={`url(#${id}-b)`} strokeWidth="64" transform={shift(1)} />
          <path d={line} stroke={`url(#${id}-c)`} strokeWidth="3" transform={shift(2)} />
        </g>
      </svg>
    </div>
  );
}
