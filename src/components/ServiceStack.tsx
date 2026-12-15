"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import EstimateLink from "@/components/EstimateLink";
import { ART } from "@/components/ServiceArt";
import type { Service } from "@/data/services";
import type { Dict } from "@/i18n/en";

// Each service is a colour panel at least as tall as the screen. Panels stick and stack as you scroll; as the next
// one slides over, the one below sinks back and dims (CSS scroll-driven, deck-sink/deck-dim in globals.css).
const THEMES: Record<string, { bg: string; dark: boolean; tile: string }> = {
  mobile: { bg: "bg-crimson", dark: true, tile: "bg-white/12 ring-1 ring-white/20" },
  websites: { bg: "bg-[#F3E4E8]", dark: false, tile: "bg-white ring-1 ring-black/5" },
  ecommerce: { bg: "bg-[#211D23] ring-1 ring-white/10", dark: true, tile: "bg-white/8 ring-1 ring-white/12" },
  webapps: { bg: "bg-[#E9E3DB]", dark: false, tile: "bg-white ring-1 ring-black/5" },
  desktop: { bg: "bg-[#3A0F1E] ring-1 ring-white/10", dark: true, tile: "bg-white/8 ring-1 ring-white/12" },
  crm: { bg: "bg-white", dark: false, tile: "bg-mist ring-1 ring-black/5" },
};

// Photo drift only on large screens with a mouse: it is a JS scroll effect. Everything else runs in CSS on all screens.
const WIDE = "(min-width: 1024px) and (pointer: fine)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(WIDE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useWide = () => useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches, () => false);

type Words = Pick<Dict["services"], "talk" | "inside">;

export default function ServiceStack({ services, t }: { services: Service[]; t: Words }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const wide = useWide();

  // Panel heights, so a panel taller than the screen sticks only once its bottom is in view (see Panel's top).
  const [heights, setHeights] = useState<number[]>([]);
  useEffect(() => {
    const els = [...ref.current!.querySelectorAll("article")];
    const ro = new ResizeObserver(() => setHeights(els.map((e) => e.offsetHeight)));
    els.forEach((e) => ro.observe(e));
    return () => ro.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* timeline-scope: each panel sinks on the scroll timeline of the panel after it */}
      <div ref={ref} className="relative" style={{ timelineScope: services.map((_, i) => `--svc-${i}`).join(", ") }}>
        {services.map((s, i) => (
          <Panel key={s.id} s={s} i={i} n={services.length} words={t} progress={scrollYProgress} wide={wide} h={heights[i]} nextH={heights[i + 1]} />
        ))}
      </div>
    </MotionConfig>
  );
}

function Panel({ s, i, n, words, progress, wide, h, nextH }: { s: Service; i: number; n: number; words: Words; progress: MotionValue<number>; wide: boolean; h?: number; nextH?: number }) {
  const reduce = useReducedMotion();
  const photoY = useTransform(progress, [(i - 1) / n, (i + 1) / n], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  const t = THEMES[s.id];
  const Art = ART[s.id];
  const soft = t.dark ? "text-white/70" : "text-ink/65";
  const last = i === n - 1;

  // Where the next panel is: "far" (below the screen), "near" (sliding over this one) or "covered" (stuck on top).
  // near: this panel sinks and dims with the scroll. covered: it holds the end state and its loops pause.
  // Only near runs the scroll-driven animation: Chrome keeps servicing one every frame even once it has ended.
  // Pausing, not content-visibility: hidden, so the scene is still painted the moment it is uncovered.
  // The next panel's first child is a 1px marker at its top edge. Two observers, both cut off just below its sticky
  // offset: one ends at the screen's bottom (in view = near), one reaches far below it (out = covered), so a jump
  // straight past (a link to a later service) still flips "covered".
  const wrap = useRef<HTMLDivElement>(null);
  const [deck, setDeck] = useState<"far" | "near" | "covered">("far");
  useEffect(() => {
    const next = wrap.current?.nextElementSibling as HTMLElement | null;
    const marker = next?.firstElementChild;
    if (!next || !marker) return;
    const cut = -((parseFloat(getComputedStyle(next).top) || 0) + 2);
    let near = false;
    let below = true;
    const watch = (bottom: string, set: (v: boolean) => void) => {
      const io = new IntersectionObserver(
        ([e]) => {
          set(e.isIntersecting);
          setDeck(!below ? "covered" : near ? "near" : "far");
        },
        { rootMargin: `${cut}px 0px ${bottom} 0px` }
      );
      io.observe(marker);
      return io;
    };
    const ios = [watch("0px", (v) => (near = v)), watch("100000px", (v) => (below = v))];
    return () => ios.forEach((io) => io.disconnect());
  }, [nextH]);
  const covered = deck === "covered";

  // --top: where the panel sticks, 12px lower per panel so the edges of the ones below show as a deck.
  // A panel taller than the screen (long text, short phone) sticks higher, with its bottom 12px above the
  // screen's bottom edge, so all of it is seen before the next one covers it.
  const base = `calc(5.25rem + ${i * 12}px)`;
  return (
    <div
      ref={wrap}
      id={`service-${s.id}`}
      data-deck={last ? undefined : deck}
      className="sticky mb-5 scroll-mt-24 sm:mb-8"
      style={{
        ["--top" as string]: base,
        top: h ? `min(${base}, calc(100svh - ${h + 12}px))` : base,
        viewTimelineName: `--svc-${i}`,
      }}
    >
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px" />
      <article
        style={last ? undefined : { animationTimeline: `--svc-${i + 1}` }}
        className={`relative isolate grid origin-top overflow-hidden rounded-[28px] sm:rounded-[36px] ${t.bg} ${t.dark ? "text-white" : "text-ink"} max-lg:min-h-[calc(100svh-var(--top)-12px)] grid-rows-[auto_minmax(15rem,1fr)] lg:h-[min(780px,calc(100svh-var(--top)-1rem))] lg:min-h-[560px] lg:grid-cols-[1fr_1.1fr] lg:grid-rows-1`}
      >
        <div className="flex flex-col p-6 pb-2 sm:p-10 lg:p-14">
          <div className="flex items-center justify-between gap-4">
            <p className={`text-sm font-semibold ${soft}`}>
              <span className={`me-2 tabular-nums ${t.dark ? "text-white" : "text-crimson"}`}>{String(i + 1).padStart(2, "0")}</span>
              {s.platforms}
            </p>
            <EstimateLink
              typeId={s.id}
              className={`group inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-full ps-4 pe-3 text-sm font-semibold transition-colors ${
                t.dark ? "bg-white text-ink hover:bg-white/85" : "bg-ink text-white hover:bg-crimson"
              }`}
            >
              {words.talk} <ArrowUpRight aria-hidden size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </EstimateLink>
          </div>
          <h3 className="mt-3 font-display text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.04em]">{s.label}</h3>
          <p className={`mt-4 max-w-[34ch] text-[17px] leading-snug sm:text-xl ${soft}`}>{s.line}</p>

          <div className={`mt-5 border-t pt-4 sm:mt-8 sm:pt-5 lg:mt-auto ${t.dark ? "border-white/20" : "border-ink/10"}`}>
            <p className={`text-sm font-semibold ${soft}`}>{words.inside}</p>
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

        {/* content-visibility: an off-screen scene skips rendering (Chrome renders it half a screen ahead).
            data-loop: its loops pause off screen (PauseLoops); content-visibility alone does not stop them.
            dir="ltr": the screens in the scene are English product UIs, laid out left to right in every language. */}
        <div dir="ltr" data-loop data-covered={covered || undefined} className="relative overflow-hidden [content-visibility:auto]">
          <Art photoY={wide ? photoY : undefined} />
        </div>

        {/* darkens as the next panel slides over */}
        {!last && <span aria-hidden style={{ animationTimeline: `--svc-${i + 1}` }} className="deck-shade pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />}
      </article>
    </div>
  );
}
