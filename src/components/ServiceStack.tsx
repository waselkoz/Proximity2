"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import EstimateLink from "@/components/EstimateLink";
import { ART } from "@/components/ServiceArt";
import { SERVICES, type Service } from "@/data/services";

// Each service is a full-height colour panel. Panels stick and stack as you scroll;
// the ones underneath shrink a little so the pile reads as a deck, and each photo drifts while its panel is pinned.
const THEMES: Record<string, { bg: string; dark: boolean; tile: string }> = {
  mobile: { bg: "bg-crimson", dark: true, tile: "bg-white/12 ring-1 ring-white/20" },
  websites: { bg: "bg-[#F3E4E8]", dark: false, tile: "bg-white ring-1 ring-black/5" },
  ecommerce: { bg: "bg-[#211D23] ring-1 ring-white/10", dark: true, tile: "bg-white/8 ring-1 ring-white/12" },
  webapps: { bg: "bg-[#E9E3DB]", dark: false, tile: "bg-white ring-1 ring-black/5" },
  desktop: { bg: "bg-[#3A0F1E] ring-1 ring-white/10", dark: true, tile: "bg-white/8 ring-1 ring-white/12" },
  crm: { bg: "bg-white", dark: false, tile: "bg-mist ring-1 ring-black/5" },
};

// Scroll-linked effects (deck shrink, photo drift) only on large screens with a mouse. On phones the panels
// stack with plain CSS sticky, which the browser runs off the main thread, so fast flicks don't flicker.
const WIDE = "(min-width: 1024px) and (pointer: fine)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useWide = () => useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => false);

export default function ServiceStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const wide = useWide();

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="relative">
        {SERVICES.map((s, i) => (
          <Panel key={s.id} s={s} i={i} progress={scrollYProgress} wide={wide} />
        ))}
      </div>
    </MotionConfig>
  );
}

function Panel({ s, i, progress, wide }: { s: Service; i: number; progress: MotionValue<number>; wide: boolean }) {
  const reduce = useReducedMotion();
  const n = SERVICES.length;
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : 1 - (n - 1 - i) * 0.03]);
  const photoY = useTransform(progress, [(i - 1) / n, (i + 1) / n], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  const t = THEMES[s.id];
  const Art = ART[s.id];
  const soft = t.dark ? "text-white/70" : "text-ink/65";

  return (
    <div
      id={`service-${s.id}`}
      className="sticky mb-5 scroll-mt-24 sm:mb-8 [@media(max-height:700px)]:static"
      style={{ top: `calc(5.25rem + ${i * 12}px)` }}
    >
      <motion.article
        style={wide ? { scale } : undefined}
        className={`isolate grid origin-top overflow-hidden rounded-[28px] sm:rounded-[36px] ${t.bg} ${t.dark ? "text-white" : "text-ink"} h-[calc(100svh-7rem)] max-h-[780px] min-h-[560px] grid-rows-[auto_1fr] lg:grid-cols-[1fr_1.1fr] lg:grid-rows-1 [@media(max-height:700px)]:h-auto`}
      >
        <div className="flex flex-col p-6 pb-2 sm:p-10 lg:p-14">
          <div className="flex items-center justify-between gap-4">
            <p className={`text-sm font-semibold ${soft}`}>{s.platforms.join(", ")}</p>
            <EstimateLink
              typeId={s.id}
              className={`group inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full pl-4 pr-3 text-sm font-semibold transition-colors ${
                t.dark ? "bg-white text-ink hover:bg-white/85" : "bg-ink text-white hover:bg-crimson"
              }`}
            >
              Talk to us <ArrowUpRight aria-hidden size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </EstimateLink>
          </div>
          <h3 className="mt-3 font-display text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.04em]">{s.label}</h3>
          <p className={`mt-4 max-w-[34ch] text-[17px] leading-snug sm:text-xl ${soft}`}>{s.line}</p>

          <div className={`mt-5 border-t pt-4 sm:mt-8 sm:pt-5 lg:mt-auto ${t.dark ? "border-white/20" : "border-ink/10"}`}>
            <p className={`text-sm font-semibold ${soft}`}>What&apos;s inside</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:mt-4 sm:gap-x-6 sm:gap-y-3.5">
              {s.inside.map(({ label, emoji }, n) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 + n * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium leading-tight sm:gap-3 sm:text-[15px]"
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[11px] sm:h-11 sm:w-11 sm:rounded-[13px] ${t.tile}`}>
                    <Image src={`/emoji/${emoji}.webp`} alt="" width={64} height={64} unoptimized className="h-[22px] w-[22px] sm:h-7 sm:w-7" />
                  </span>
                  {label}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative min-h-[220px] overflow-hidden [@media(max-height:700px)]:min-h-[300px]">
          <Art photoY={wide ? photoY : undefined} />
        </div>
      </motion.article>
    </div>
  );
}
