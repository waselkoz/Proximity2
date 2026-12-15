"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SHIMMER_DARK, SHIMMER_LIGHT } from "@/utils/shimmer";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WORDS = ["online stores", "web apps", "booking systems", "client portals", "admin dashboards"];
const EASE = [0.22, 1, 0.36, 1] as const;

const clients = [
  { name: "M&D Parfum", logo: "/work/md-logo.webp", url: "https://www.m38dparfum.com" },
  { name: "King Delivery", logo: "/work/kd-logo.webp", url: "https://www.king-delivery.site" },
];

const facts = [
  { value: "Every screen", label: "Phone, web and desktop" },
  { value: "Weekly demos", label: "See progress as we build" },
  { value: "One team", label: "Design, build and hosting" },
  { value: "Worldwide", label: "Working remotely from London" },
];

// One word that slides up out of a mask.
function MaskWord({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  // the word only turns while the hero is on screen: off screen it would keep the phone repainting for nothing
  const section = useRef<HTMLElement>(null);
  const onScreen = useInView(section);

  useEffect(() => {
    if (reduce || !onScreen) return;
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2800);
    return () => clearInterval(id);
  }, [reduce, onScreen]);

  // The laptop starts tilted back and stands up as it scrolls into view.
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1]);
  const phoneY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, 0]);

  return (
    <section ref={section} className="relative overflow-hidden bg-[linear-gradient(180deg,#0E0C0F_0%,#0E0C0F_52%,#3A1620_66%,#F3E6EA_82%,#FFFFFF_92%)] text-white">
      {/* the Proximity mark turning slowly behind the stage, fading out before the white area */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1250px] [content-visibility:auto] [mask-image:linear-gradient(to_bottom,black_50%,transparent_85%)]">
        <div className="absolute left-1/2 top-[420px] sm:top-[440px] w-[640px] sm:w-[980px] -translate-x-1/2 opacity-[0.13] animate-[spin-slow_120s_linear_infinite] will-change-transform">
          <Image src="/logo-mark-lg.png" alt="" width={1341} height={1299} preload fetchPriority="high" sizes="(min-width: 640px) 980px, 640px" className="h-auto w-full" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 pt-36 sm:pt-44 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-white/80"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-crimson-light" />
          Software development studio
        </motion.p>

        <h1 className="font-display mx-auto mt-8 text-[clamp(2.6rem,7vw,6.5rem)] leading-[1] tracking-[-0.035em]">
          <span className="sr-only">We design and build online stores, web apps, booking systems and client portals for growing businesses.</span>
          <span aria-hidden className="block">
            {"We design and build".split(" ").map((w, n) => (
              <span key={w}><MaskWord delay={0.08 + n * 0.06}>{w}</MaskWord> </span>
            ))}
          </span>
          {/* rotating line: old and new word share one grid cell, so the line never empties */}
          <span aria-hidden className="grid place-items-center py-[0.04em]">
            <AnimatePresence initial={false}>
              <motion.span
                key={WORDS[i]}
                className="relative col-start-1 row-start-1 whitespace-nowrap"
                initial={{ y: "55%", opacity: 0, filter: "blur(6px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-55%", opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                {i === 0 ? <MaskWord delay={0.3}>{WORDS[0]}</MaskWord> : WORDS[i]}
                {/* hand-drawn underline, redrawn for every word */}
                <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.04em] left-[2%] h-[0.16em] w-[96%] overflow-visible">
                  <motion.path
                    d="M3 16 C 70 6, 170 4, 297 11"
                    fill="none"
                    stroke="#C2546C"
                    strokeWidth="6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: i === 0 ? 1 : 0.35, ease: EASE }}
                  />
                </svg>
              </motion.span>
            </AnimatePresence>
          </span>
          <span aria-hidden className="block text-white/50">
            {"for growing businesses.".split(" ").map((w, n) => (
              <span key={w}><MaskWord delay={0.42 + n * 0.06}>{w}</MaskWord> </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          className="mx-auto mt-8 max-w-[50ch] text-lg sm:text-xl leading-relaxed text-white/65"
        >
          From the first call to launch day, one small team handles the planning, design, build and hosting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <a href="#contact" className="group inline-flex h-13 items-center gap-2 rounded-full bg-crimson pl-7 pr-6 font-semibold transition-colors hover:bg-crimson-dark">
            Start a project <ArrowRight aria-hidden size={18} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a href="#work" className="inline-flex h-13 items-center rounded-full border border-white/25 px-7 font-semibold transition-colors hover:border-white/70 hover:bg-white/5">
            See our work
          </a>
        </motion.div>

        {/* Device stage */}
        <div ref={stage} className="relative mx-auto mt-16 sm:mt-24 max-w-[1080px] [perspective:1400px]">
          <motion.div
            style={{ rotateX, scale }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            className="relative mx-auto w-[94%] sm:w-[82%] origin-bottom"
          >
            <div className="rounded-t-[14px] sm:rounded-t-[22px] bg-[#1d1a1f] p-1.5 sm:p-3 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
              <div className="relative aspect-[16/9.4] overflow-hidden rounded-[8px] sm:rounded-[10px]">
                <Image src="/work/md-desktop.webp" alt="The M&D Parfum online store, built by Proximity" fill preload placeholder={SHIMMER_DARK} sizes="(min-width: 1080px) 880px, 94vw" className="object-cover object-top" />
              </div>
            </div>
            <div className="mx-[-4%] h-3 sm:h-6 rounded-b-[18px] bg-[linear-gradient(#dcd9de,#a7a3aa)]" />
          </motion.div>

          {/* phone, rising faster than the laptop */}
          <motion.div
            style={{ y: phoneY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="absolute -right-1 sm:right-0 top-[18%] w-[34%] sm:w-[23%] max-w-[240px]"
          >
            <div className="aspect-[9/19] rounded-[28px] sm:rounded-[40px] bg-[#111] p-1.5 sm:p-2.5 shadow-[0_50px_90px_-30px_rgba(10,10,10,0.6)] ring-1 ring-white/15">
              <div className="relative h-full overflow-hidden rounded-[22px] sm:rounded-[31px] bg-white">
                <Image src="/work/kd-mobile.webp" alt="The King Delivery website on a phone, built by Proximity" fill placeholder={SHIMMER_LIGHT} sizes="(min-width: 640px) 240px, 34vw" className="object-cover object-top" />
              </div>
            </div>
          </motion.div>

          {/* floating notifications */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="absolute left-0 sm:-left-2 top-[6%] sm:top-[10%]"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-white p-2.5 sm:p-3 pr-4 sm:pr-5 text-left text-ink shadow-[0_24px_50px_-20px_rgba(10,10,10,0.5)] animate-[float_6s_ease-in-out_2s_infinite_alternate]">
              <span className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-xl ring-1 ring-line"><Image src="/work/md-logo.webp" alt="" fill sizes="40px" className="object-cover" /></span>
              <span>
                <span className="block text-[12px] sm:text-[15px] font-semibold">M&amp;D Parfum</span>
                <span className="block text-[11px] sm:text-[13px] text-body">Online store in 3 languages</span>
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
            className="absolute left-[4%] bottom-[14%] hidden sm:block"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-left text-ink shadow-[0_24px_50px_-20px_rgba(10,10,10,0.5)] animate-[float_7s_ease-in-out_2.6s_infinite_alternate-reverse]">
              <span className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-xl ring-1 ring-line"><Image src="/work/kd-logo.webp" alt="" fill sizes="40px" className="object-cover" /></span>
              <span>
                <span className="block text-[12px] sm:text-[15px] font-semibold">King Delivery</span>
                <span className="block text-[11px] sm:text-[13px] text-body">Arabic site, built for phones</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Proof strip, on the white the hero fades into */}
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 pt-24 sm:pt-20 pb-6 text-ink">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
          <p className="text-[15px] text-body">Live projects we&apos;ve built for</p>
          <ul className="flex items-center gap-3">
            {clients.map((c) => (
              <li key={c.name}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2.5 sm:gap-3 whitespace-nowrap rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 sm:pr-5 text-[15px] sm:text-base font-semibold transition-colors hover:border-crimson/40">
                  <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-line"><Image src={c.logo} alt="" fill sizes="36px" className="object-cover" /></span>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 rounded-3xl border border-line">
          {facts.map((f, n) => (
            <div key={f.label} className={`p-6 sm:p-8 ${n % 2 ? "border-l border-line" : ""} ${n > 1 ? "border-t lg:border-t-0 border-line" : ""} ${n === 2 ? "lg:border-l" : ""}`}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-2xl sm:text-[2rem] tracking-[-0.02em]">{f.value}</dd>
              <dd className="mt-1 text-sm sm:text-[15px] text-body">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
