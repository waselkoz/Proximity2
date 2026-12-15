import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Browser, Phone } from "@/components/Devices";
import { getProjects } from "@/data/projects";
import { fill, homeHash, isLocale, localPath } from "@/i18n/config";
import { getDict } from "@/i18n/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/portfolio">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDict(lang);
  return { title: meta.portfolioTitle, description: meta.portfolioDescription };
}

const container = "mx-auto max-w-[1320px] px-5 sm:px-8";

export default async function PortfolioPage({ params }: PageProps<"/[lang]/portfolio">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const all = getDict(lang);
  const t = all.portfolio;

  return (
    <>
      <section className="relative overflow-hidden bg-night text-white">
        {/* the Proximity mark, turning slowly in the corner */}
        <div aria-hidden data-loop className="pointer-events-none absolute -right-40 -top-24 w-[560px] sm:-right-24 sm:w-[760px] opacity-[0.12] animate-[spin-slow_120s_linear_infinite] will-change-transform">
          <Image src="/logo-mark-lg.png" alt="" width={1341} height={1299} sizes="760px" className="h-auto w-full" />
        </div>
        <div className={`${container} relative pt-36 sm:pt-44 pb-20 sm:pb-28`}>
          <h1 className="animate-rise text-[clamp(2.8rem,7vw,6rem)] font-display leading-[0.98] tracking-[-0.035em]">{t.title}</h1>
          <p className="animate-rise mt-6 max-w-[46ch] text-lg sm:text-xl leading-relaxed text-white/65 [animation-delay:100ms]">
            {t.intro}
          </p>
        </div>
      </section>

      <section className={`${container} space-y-24 sm:space-y-36 py-20 sm:py-28`}>
        {getProjects(all).map((p, n) => {
          const host = new URL(p.url).hostname.replace(/^www\./, "");
          return (
            <Reveal key={p.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Link
                href={localPath(lang, `/portfolio/${p.id}`)}
                aria-label={fill(t.caseLabel, { title: p.title })}
                className={`group relative block rounded-3xl bg-mist p-5 pb-10 sm:p-10 sm:pb-14 transition-colors hover:bg-crimson-soft lg:col-span-7 ${n % 2 ? "lg:order-2" : ""}`}
              >
                <Browser shot={{ src: p.image, width: 1440, height: 900, alt: fill(t.website, { title: p.title }) }} host={host} sizes="(min-width: 1024px) 640px, 90vw" className="w-[86%] transition-transform duration-700 ease-out group-hover:-translate-y-1" />
                <Phone
                  shot={{ src: p.mobileImage, width: 780, height: 1688, alt: fill(t.onPhone, { title: p.title }) }}
                  sizes="(min-width: 1024px) 180px, 28vw"
                  className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 w-[27%] max-w-[190px] transition-transform duration-700 ease-out group-hover:-translate-y-3"
                />
              </Link>

              <div className="lg:col-span-5">
                <div className="flex items-center gap-3">
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-line">
                    <Image src={p.logo} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span className="text-lg font-semibold">{p.title}</span>
                  <span className="text-body">{p.location}</span>
                </div>
                <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.75rem)] font-display leading-[1.05] tracking-[-0.025em]">{p.headline}</h2>
                <p className="mt-4 max-w-[46ch] leading-relaxed text-body">{p.summary}</p>
                <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
                  {p.stats.slice(0, 2).map((s) => (
                    <div key={s.label}>
                      <dd className="font-display text-4xl leading-none tracking-[-0.03em] text-crimson">{s.value}</dd>
                      <dt className="mt-2 text-sm text-body">{s.label}</dt>
                    </div>
                  ))}
                </dl>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href={localPath(lang, `/portfolio/${p.id}`)} className="inline-flex h-13 items-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-crimson">
                    {t.readCase} <ArrowRight aria-hidden size={18} />
                  </Link>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center gap-2 rounded-full border border-line px-7 font-semibold transition-colors hover:border-ink">
                    {t.visit} <ArrowUpRight aria-hidden size={18} />
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section className={`${container} pb-24 sm:pb-32`}>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-crimson p-8 sm:p-12 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-[clamp(1.9rem,3vw,2.5rem)] font-display leading-[1.05] tracking-[-0.025em]">{t.nextTitle}</h2>
            <p className="mt-2 text-white/75">{t.nextText}</p>
          </div>
          <Link href={homeHash(lang, "contact")} className="inline-flex h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition-colors hover:bg-crimson-soft">
            {t.start} <ArrowRight aria-hidden size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
