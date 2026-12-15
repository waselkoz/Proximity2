"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Two rows of very large words that slide in opposite directions as the page scrolls.
// Decoration only: the same words are in the panels below.
export default function ScrollMarquee({ rows }: { rows: [string[], string[]] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], reduce ? ["-10%", "-10%"] : ["0%", "-28%"]);
  const right = useTransform(scrollYProgress, [0, 1], reduce ? ["-20%", "-20%"] : ["-34%", "-6%"]);

  return (
    // dir="ltr": the rows slide from a left anchor; in a right-to-left page they would start from the right edge
    <div ref={ref} aria-hidden dir="ltr" className="overflow-hidden py-2 font-display text-[clamp(3.4rem,10.5vw,9.5rem)] leading-[1.02] tracking-[-0.045em] select-none">
      {rows.map((words, r) => (
        <motion.div key={r} style={{ x: r ? right : left }} className="flex w-max items-center gap-[0.35em] whitespace-nowrap will-change-transform">
          {[...words, ...words, ...words].map((w, n) => (
            <span key={n} className="flex items-center gap-[0.35em]">
              <span className={r ? "text-white/15" : "text-white"}>{w}</span>
              <Image src="/logo-mark-sm.webp" alt="" width={112} height={109} unoptimized className="h-[0.42em] w-auto opacity-90" />
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
