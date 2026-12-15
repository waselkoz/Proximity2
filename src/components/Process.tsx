"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, BellRing, Check, Globe, ShieldCheck } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import { IPhone } from "@/components/Device";
import { SHIMMER_DARK } from "@/utils/shimmer";

const EASE = [0.22, 1, 0.36, 1] as const;

// shortcut: describes Proximity's process as written for the site; keep it in step with how projects really run.
const STEPS: {
  id: string; title: string; desc: string; yours: string;
  get: [label: string, emoji: string][]; // emoji: file in public/emoji
  photo: string; focus: string; Visual: () => React.JSX.Element;
}[] = [
  {
    id: "plan",
    title: "Plan",
    desc: "We start with a call about your business, your customers and what the software has to do. Then we write it all down, so we agree on it before anything is built.",
    yours: "Tell us how your business works and what success looks like.",
    get: [["A written scope", "memo"], ["A timeline", "spiral-calendar"], ["A quote", "page-curl"]],
    photo: "/photos/plan-sketch.webp",
    focus: "20% 50%",
    Visual: PlanVisual,
  },
  {
    id: "design",
    title: "Design",
    desc: "We design every screen and link them into a prototype you can tap through on your own phone. Changes cost little here, so this is where we get it right.",
    yours: "Try the prototype and tell us what feels wrong.",
    get: [["A clickable prototype", "palette"], ["Phone and desktop screens", "laptop"], ["Your feedback built in", "speech-balloon"]],
    photo: "/photos/design-tablet.webp",
    focus: "60% 50%",
    Visual: DesignVisual,
  },
  {
    id: "build",
    title: "Build",
    desc: "We build in short rounds. Every week there is a new working version for you to try, so you see progress and can change course early.",
    yours: "Open each new version and react to it.",
    get: [["A demo every week", "clapper"], ["A test version to try", "test-tube"], ["A direct line to the team", "telephone"]],
    photo: "/photos/build-team.webp",
    focus: "70% 40%",
    Visual: BuildVisual,
  },
  {
    id: "test",
    title: "Test",
    desc: "We test on real iPhones, Android phones and browsers, on slow connections and under heavy traffic, so nothing breaks the day your customers arrive.",
    yours: "Give it to a few real users before launch.",
    get: [["Checks on real devices", "mobile-phone"], ["Speed and security checks", "stopwatch"], ["Fixes before launch", "wrench"]],
    photo: "/photos/test-phones.webp",
    focus: "30% 50%",
    Visual: TestVisual,
  },
  {
    id: "launch",
    title: "Launch and look after",
    desc: "We put it live, publish your app on the App Store and Google Play, and stay with you to fix, update and grow it.",
    yours: "Say go, then tell us what to improve next.",
    get: [["Launch and store publishing", "rocket"], ["Hosting and backups", "cloud"], ["Updates after launch", "seedling"]],
    photo: "/photos/launch-team.webp",
    focus: "45% 50%",
    Visual: LaunchVisual,
  },
];

export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* desktop: the steps stay in view; the line fills as you read */}
        <nav aria-label="Steps" className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-28">
            <div className="relative">
              <span aria-hidden className="absolute bottom-6 left-[1.3rem] top-6 w-px bg-line" />
              <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-6 left-[1.3rem] top-6 w-px origin-top bg-crimson" />
              <ol className="relative space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#step-${s.id}`} className="group flex min-h-12 items-center gap-4 py-1.5">
                      <Dot n={i} on={i <= active} />
                      <span className={`text-lg font-semibold tracking-[-0.01em] transition-colors duration-300 ${i === active ? "text-ink" : "text-ink/35 group-hover:text-ink/70"}`}>
                        {s.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            <StartCard className="mt-10" />
          </div>
        </nav>

        <ol ref={listRef} className="relative space-y-20 pl-14 sm:space-y-28 sm:pl-16 lg:col-span-8 lg:pl-0">
          {/* phones and tablets: a rail down the left side does the same job as the desktop list */}
          <span aria-hidden className="absolute bottom-0 left-[1.3rem] top-0 w-px bg-line lg:hidden" />
          <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-0 left-[1.3rem] top-0 w-px origin-top bg-crimson lg:hidden" />

          {STEPS.map((s, i) => (
            <motion.li
              key={s.id}
              id={`step-${s.id}`}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-45% 0px -45% 0px" }}
              className="relative scroll-mt-28"
            >
              <Dot n={i} on={i <= active} className="absolute -left-14 top-0 sm:-left-16 lg:hidden" />
              <p className="pt-2 text-sm font-semibold text-crimson lg:pt-0">Step {i + 1} of {STEPS.length}</p>
              <h3 className="mt-2 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1] tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-body">{s.desc}</p>

              <div className="mt-8 overflow-hidden rounded-[24px] bg-[#1A0910] text-white sm:rounded-[30px] md:grid md:grid-cols-[1.5fr_1fr]">
                <div className="relative aspect-square overflow-hidden [container-type:inline-size] sm:aspect-[4/3] md:aspect-auto md:min-h-[430px]">
                  {/* slow push-in on the photo the first time the step is seen */}
                  <motion.div
                    initial={{ scale: 1.16 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 2.4, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image src={s.photo} alt="" fill placeholder={SHIMMER_DARK} sizes="(min-width: 1024px) 520px, (min-width: 768px) 55vw, 90vw" className="object-cover" style={{ objectPosition: s.focus }} />
                  </motion.div>
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#1A0910]/80 via-[#1A0910]/20 to-[#1A0910]/10 md:bg-linear-to-r md:from-[#1A0910]/10 md:via-[#1A0910]/25 md:to-[#1A0910]/80" />
                  <s.Visual />
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <p className="text-sm font-semibold text-white/55">You get</p>
                  <ul className="mt-4 space-y-3">
                    {s.get.map(([g, emoji], n) => (
                      <motion.li
                        key={g}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 + n * 0.1, ease: EASE }}
                        className="flex items-center gap-3 text-[17px] font-semibold leading-snug"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-white/8 ring-1 ring-white/12">
                          <Image src={`/emoji/${emoji}.webp`} alt="" width={64} height={64} unoptimized className="h-7 w-7" />
                        </span>
                        {g}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-7 border-t border-white/12 pt-5 md:mt-auto">
                    <p className="text-sm font-semibold text-white/55">Your part</p>
                    <p className="mt-2 leading-relaxed text-white/85">{s.yours}</p>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
        <StartCard className="lg:hidden" />
      </div>
    </MotionConfig>
  );
}

function StartCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-3xl bg-mist p-6 ${className}`}>
      <p className="font-semibold">It starts with a short call.</p>
      <p className="mt-1.5 text-body">Tell us what you need and we&apos;ll come back with a plan.</p>
      <a href="#contact" className="group mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-crimson">
        Start a project <ArrowRight aria-hidden size={17} className="transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}

function Dot({ n, on, className = "" }: { n: number; on: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative grid h-[2.6rem] w-[2.6rem] shrink-0 place-items-center rounded-full text-sm font-bold ring-[5px] ring-white transition-colors duration-300 ${
        on ? "bg-crimson text-white" : "border border-line bg-white text-body"
      } ${className}`}
    >
      {n + 1}
    </span>
  );
}

/** Artifact that rises into place once its step scrolls into view. Text scales with the photo box. */
function Card({ className = "", delay = 0, tone = "bg-white text-ink", children }: { className?: string; delay?: number; tone?: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={`absolute rounded-[1.1em] text-[clamp(10px,2.7cqw,13.5px)] leading-snug shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${tone} ${className}`}
    >
      {children}
    </motion.div>
  );
}

function PlanVisual() {
  const bars: [string, number, number][] = [["Design", 0, 3], ["Build", 3, 7], ["Test", 9, 2], ["Launch", 11, 1]];
  return (
    <Card className="right-[6%] top-[8%] w-[min(66cqw,320px)] rotate-[2deg] p-[1.2em]">
      <div className="flex items-baseline justify-between">
        <p className="text-[1.25em] font-bold tracking-[-0.02em]">Project plan</p>
        <span className="text-body">Version 2</span>
      </div>
      <p className="mt-[0.9em] text-[0.85em] font-semibold text-body">Scope</p>
      {[["Customer app, iPhone and Android", true], ["Order tracking with live map", true], ["Admin dashboard", false]].map(([l, done]) => (
        <p key={l as string} className="mt-[0.4em] flex items-center gap-[0.55em]">
          <span className={`grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-[0.3em] ${done ? "bg-crimson text-white" : "border border-ink/25"}`}>
            {done && <Check className="h-[0.8em] w-[0.8em]" strokeWidth={3} />}
          </span>
          {l as string}
        </p>
      ))}
      <p className="mt-[1em] text-[0.85em] font-semibold text-body">Timeline, 12 weeks</p>
      <div className="mt-[0.4em] space-y-[0.35em]">
        {bars.map(([l, from, len]) => (
          <div key={l} className="grid grid-cols-[3.6em_1fr] items-center gap-[0.5em]">
            <span className="text-[0.85em]">{l}</span>
            <span className="relative h-[0.7em] rounded-full bg-mist">
              <span className="absolute inset-y-0 rounded-full bg-crimson" style={{ left: `${(from / 12) * 100}%`, width: `${(len / 12) * 100}%` }} />
            </span>
          </div>
        ))}
      </div>
      <p className="mt-[1em] flex justify-between border-t border-line pt-[0.7em]"><span className="text-body">Quote</span><span className="font-semibold">Attached</span></p>
    </Card>
  );
}

function DesignVisual() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.9, ease: EASE }}
        className="absolute right-[10%] top-[14%] w-[min(40cqw,210px)] rotate-[4deg]"
      >
        <IPhone>
          <div className="absolute inset-0 flex flex-col bg-white px-[1.1em] pt-[3.2em]">
            <p className="text-center text-[0.75em] font-semibold text-body">Prototype, version 3</p>
            <div className="mt-[0.7em] grid aspect-square place-items-center rounded-[1em] bg-[linear-gradient(160deg,#F7EBEE,#E9C9D1)]">
              <span className="h-[55%] w-[34%] rounded-t-[1.2em] rounded-b-[0.6em] bg-[linear-gradient(160deg,#90243B,#4A1020)] shadow-[0_10px_20px_-6px_rgba(74,16,32,0.6)]" />
            </div>
            <p className="mt-[0.8em] text-[1.25em] font-bold tracking-[-0.02em]">Oud Royal</p>
            <p className="text-[0.85em] text-body">Eau de parfum</p>
            <div className="mt-[0.6em] flex gap-[0.4em] text-[0.8em]">
              <span className="rounded-full border border-line px-[0.8em] py-[0.3em]">50 ml</span>
              <span className="rounded-full border-2 border-ink px-[0.8em] py-[0.3em] font-semibold">100 ml</span>
            </div>
            <span className="relative mt-[0.9em] rounded-full bg-crimson py-[0.9em] text-center font-semibold text-white">
              Add to bag
              <span aria-hidden className="absolute left-[62%] top-1/2 h-[2.2em] w-[2.2em] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/45" />
            </span>
          </div>
        </IPhone>
      </motion.div>
      <Card delay={0.25} className="left-[5%] top-[8%] w-[min(54cqw,250px)] p-[0.9em]">
        <p className="flex items-center gap-[0.5em] font-semibold"><span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-ink text-[0.72em] text-white">You</span>Your comment</p>
        <p className="mt-[0.4em]">Can the button be bigger? My customers are older.</p>
      </Card>
      <Card delay={0.45} tone="bg-crimson text-white" className="left-[12%] top-[38%] w-[min(50cqw,230px)] p-[0.9em]">
        <p className="font-semibold">Proximity</p>
        <p className="mt-[0.3em] text-white/85">Done. Version 3 is on your phone.</p>
      </Card>
    </>
  );
}

function BuildVisual() {
  return (
    <>
      <Card className="left-[5%] top-[8%] w-[min(70cqw,330px)] p-[1.1em]">
        <p className="font-semibold">Weekly demos</p>
        <div className="mt-[0.8em] flex items-center justify-between">
          {[1, 2, 3, 4, 5, 6].map((w) => (
            <span key={w} className="flex flex-col items-center gap-[0.35em] text-[0.8em]">
              <span
                className={`grid h-[2.3em] w-[2.3em] place-items-center rounded-full font-semibold ${
                  w < 4 ? "bg-crimson text-white" : w === 4 ? "bg-white text-crimson ring-2 ring-crimson" : "border border-line text-body"
                }`}
              >
                {w}
              </span>
              <span className={w === 4 ? "font-semibold" : "text-body"}>Week {w}</span>
            </span>
          ))}
        </div>
      </Card>
      <Card delay={0.3} className="bottom-[7%] right-[5%] flex w-[min(68cqw,320px)] items-start gap-[0.7em] p-[0.9em]">
        <span className="grid h-[2.4em] w-[2.4em] shrink-0 place-items-center rounded-[0.7em] bg-crimson text-white"><BellRing className="h-[1.25em] w-[1.25em]" /></span>
        <span className="min-w-0">
          <span className="block font-semibold">Week 4 demo is ready</span>
          <span className="block text-body">Order tracking and payments are in. Open the test version to try them.</span>
        </span>
      </Card>
    </>
  );
}

function TestVisual() {
  const rows: [string, string, "Passed" | "Fixed"][] = [
    ["iPhone 15", "Safari", "Passed"],
    ["Pixel 8", "Chrome", "Passed"],
    ["Galaxy A14", "Slow 3G", "Fixed"],
    ["Windows laptop", "Edge", "Passed"],
    ["Heavy traffic", "Load test", "Passed"],
  ];
  return (
    <Card className="right-[6%] top-[8%] w-[min(68cqw,320px)] p-[1.1em]">
      <div className="flex items-baseline justify-between">
        <p className="text-[1.2em] font-bold tracking-[-0.02em]">Test report</p>
        <span className="text-body">Before launch</span>
      </div>
      <div className="mt-[0.6em] divide-y divide-line">
        {rows.map(([d, how, r]) => (
          <p key={d} className="flex items-center justify-between gap-[0.5em] py-[0.5em]">
            <span><span className="font-semibold">{d}</span> <span className="text-body">{how}</span></span>
            <span className={`rounded-full px-[0.7em] py-[0.15em] text-[0.85em] font-semibold ${r === "Fixed" ? "bg-crimson-soft text-crimson" : "bg-mist"}`}>{r}</span>
          </p>
        ))}
      </div>
    </Card>
  );
}

function LaunchVisual() {
  const rows = [
    [Globe, "Website", "Live"],
    [SiAppstore, "App Store", "Published"],
    [SiGoogleplay, "Google Play", "Published"],
    [ShieldCheck, "Backups", "Every night"],
  ] as const;
  return (
    <Card className="bottom-[7%] left-[5%] w-[min(70cqw,320px)] p-[1.1em]">
      <p className="flex items-center gap-[0.55em] font-semibold">
        <span className="relative flex h-[0.7em] w-[0.7em]">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#28C840]/60" />
          <span className="relative h-full w-full rounded-full bg-[#28C840]" />
        </span>
        Everything is running
      </p>
      <div className="mt-[0.7em] space-y-[0.45em]">
        {rows.map(([Icon, l, v]) => (
          <p key={l} className="flex items-center gap-[0.6em] rounded-[0.7em] bg-mist px-[0.7em] py-[0.55em]">
            <Icon aria-hidden className="h-[1.15em] w-[1.15em] shrink-0" />
            <span className="flex-1 font-semibold">{l}</span>
            <span className="text-body">{v}</span>
          </p>
        ))}
      </div>
    </Card>
  );
}
