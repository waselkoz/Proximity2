import type { Metadata } from "next";
import Image from "next/image";
import { SHIMMER_LIGHT } from "@/utils/shimmer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Browser, Phone, ScrollPhone } from "@/components/Devices";
import { PROJECTS, type Project } from "@/data/projects";

export const dynamicParams = false; // only the projects below exist; anything else is a 404

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.id === slug);
  return p ? { title: `${p.title} case study | Proximity`, description: p.summary } : {};
}

const container = "mx-auto max-w-[1320px] px-5 sm:px-8";
const h2 = "text-[clamp(2.2rem,4.2vw,3.5rem)] font-display leading-[1.02] tracking-[-0.03em]";

export default async function CaseStudy({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.id === slug);
  if (index < 0) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const host = new URL(p.url).hostname.replace(/^www\./, "");
  const mobile = { src: p.mobileImage, width: 780, height: 1688, alt: `${p.title} on a phone` };

  return (
    <>
      {/* HERO: dark, fading to white behind the devices */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#0E0C0F_0%,#0E0C0F_58%,#3A1620_72%,#F3E6EA_86%,#FFFFFF_96%)] text-white">
        <div className={`${container} relative pt-32 sm:pt-40`}>
          <Link href="/portfolio" className="animate-rise inline-flex min-h-12 items-center gap-2 text-[15px] font-medium text-white/60 transition-colors hover:text-white">
            <ArrowLeft aria-hidden size={17} /> All work
          </Link>

          <div className="animate-rise mt-6 flex items-center gap-3 [animation-delay:60ms]">
            <span className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-white/20">
              <Image src={p.logo} alt="" fill sizes="44px" className="object-cover" />
            </span>
            <span className="text-lg font-semibold">{p.title}</span>
          </div>

          <h1 className="animate-rise mt-6 max-w-[20ch] text-[clamp(2.5rem,6vw,5.25rem)] font-display leading-[1] tracking-[-0.035em] [animation-delay:120ms]">
            {p.headline}
          </h1>

          <div className="animate-rise mt-10 grid gap-8 border-t border-white/12 pt-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_auto] lg:items-end [animation-delay:200ms]">
            <Meta label="Industry" value={p.industry} />
            <Meta label="Location" value={p.location} />
            <Meta label="What we did" value={p.scope.join(", ")} />
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition-colors hover:bg-crimson-soft"
            >
              Visit {host} <ArrowUpRight aria-hidden size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* devices */}
          <div className="animate-rise relative mx-auto mt-16 sm:mt-20 max-w-[1120px] pb-10 [animation-delay:320ms]">
            <Browser shot={{ src: p.image, width: 1440, height: 900, alt: `${p.title} website on a computer` }} host={host} className="w-[88%] sm:w-[84%]" />
            <Phone shot={mobile} sizes="(min-width: 640px) 260px, 30vw" className="absolute bottom-0 right-0 w-[30%] sm:w-[24%] max-w-[260px]" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className={`${container} pt-16 sm:pt-20`}>
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
          {p.stats.map((s) => (
            <div key={s.label} className="bg-white p-7 sm:p-9">
              <dd className="font-display text-[clamp(2.75rem,5vw,4rem)] leading-none tracking-[-0.03em] text-crimson">{s.value}</dd>
              <dt className="mt-3 max-w-[26ch] text-body">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* WHAT WE BUILT */}
      <section className={`${container} py-24 sm:py-32`}>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className={h2}>What we built</h2>
              <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-body">{p.summary}</p>
            </div>
          </Reveal>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {p.features.map((f, n) => (
              <li key={f.title} className="relative border-t border-line pt-7">
                <Reveal delay={(n % 2) * 90}>
                  <span aria-hidden className="absolute -top-px left-0 h-[3px] w-12 rounded-full bg-crimson" />
                  <h3 className="text-xl font-bold tracking-[-0.01em]">{f.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-body">{f.desc}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRY IT: the real page, scrollable inside a phone */}
      <section className="p-2 sm:p-3">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-night text-white">
          <div className={`${container} grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2`}>
            <div className="order-2 mx-auto w-full max-w-[320px] lg:order-1">
              <ScrollPhone shot={p.fullPage} label={`The full ${p.title} home page. Scroll inside to read it.`} />
            </div>
            <Reveal className="order-1 lg:order-2">
              <h2 className={h2}>Scroll the real page</h2>
              <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/65">
                This is the whole {p.title} home page as it looks on a phone today. Scroll inside the screen to go from top to bottom.
              </p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 font-semibold text-white transition-colors hover:text-crimson-light">
                Or open {host} <ArrowUpRight aria-hidden size={18} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section className={`${container} space-y-24 sm:space-y-32 py-24 sm:py-32`}>
        {p.panels.map((panel) => (
          <Reveal key={panel.title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-display leading-[1.05] tracking-[-0.025em]">{panel.title}</h2>
              <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-body">{panel.text}</p>
            </div>
            <div className="lg:col-span-8">
              <Shots shots={panel.shots} host={host} />
            </div>
          </Reveal>
        ))}
      </section>

      {/* NEXT */}
      <section className={`${container} pb-24 sm:pb-32`}>
        <div className="grid gap-4 lg:grid-cols-3">
          <Link href={`/portfolio/${next.id}`} className="group relative overflow-hidden rounded-3xl bg-mist p-7 sm:p-10 lg:col-span-2">
            <span className="text-sm font-semibold text-body">Next project</span>
            <span className="mt-3 flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-line">
                <Image src={next.logo} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] tracking-[-0.025em]">{next.title}</span>
              <ArrowRight aria-hidden className="h-7 w-7 text-crimson transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block max-w-[48ch] text-body">{next.summary}</span>
            <div className="relative mt-8 -mb-16 sm:-mb-24 overflow-hidden rounded-2xl ring-1 ring-line transition-transform duration-700 ease-out group-hover:-translate-y-2">
              <Image src={next.image} alt="" width={1440} height={900} placeholder={SHIMMER_LIGHT} sizes="(min-width: 1024px) 840px, 100vw" className="h-auto w-full" />
            </div>
          </Link>
          <div className="flex flex-col justify-between rounded-3xl bg-crimson p-7 sm:p-10 text-white">
            <p className="font-display text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.025em]">Want something like this?</p>
            <div>
              <p className="mt-6 text-white/75">Tell us what you need in under a minute.</p>
              <Link href="/#contact" className="mt-6 inline-flex h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition-colors hover:bg-crimson-soft">
                Start a project <ArrowRight aria-hidden size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-white/50">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

// Lays out one or two screenshots: a computer with a phone over it, two phones side by side, or one computer.
function Shots({ shots, host }: { shots: Project["panels"][number]["shots"]; host: string }) {
  const browser = shots.find((s) => s.frame === "browser");
  const phones = shots.filter((s) => s.frame === "phone");
  return (
    <div className="rounded-3xl bg-mist p-5 sm:p-10">
      {browser ? (
        <div className="relative">
          <Browser shot={browser} host={host} className={phones.length ? "w-[86%]" : ""} />
          {phones[0] && <Phone shot={phones[0]} sizes="(min-width: 640px) 200px, 28vw" className="absolute -bottom-4 right-0 w-[28%] max-w-[200px]" />}
        </div>
      ) : (
        <div className="mx-auto grid max-w-[560px] grid-cols-2 gap-5 pb-10 sm:gap-8">
          {phones.map((s, n) => (
            <Phone key={s.src} shot={s} sizes="(min-width: 640px) 260px, 42vw" className={n % 2 ? "translate-y-10" : ""} />
          ))}
        </div>
      )}
    </div>
  );
}
