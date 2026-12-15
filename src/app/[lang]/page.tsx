import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Plus } from "lucide-react";
import { SiNextdotjs, SiReact, SiNodedotjs, SiPostgresql, SiRedis, SiDocker, SiCloudflare } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Configurator from "@/components/Configurator";
import ServiceStack from "@/components/ServiceStack";
import Process from "@/components/Process";
import ProjectCard from "@/components/ProjectCard";
import ScrollMarquee from "@/components/ScrollMarquee";
import WorkWall from "@/components/WorkWall";
import Ribbons from "@/components/Ribbons";
import { getProjects } from "@/data/projects";
import { getServices } from "@/data/services";
import { isLocale, localPath } from "@/i18n/config";
import { getDict } from "@/i18n/dict";

const stack = [
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Redis", icon: SiRedis },
  { name: "Docker", icon: SiDocker },
  { name: "AWS", icon: FaAws },
  { name: "Cloudflare", icon: SiCloudflare },
];

const container = "mx-auto max-w-[1320px] px-5 sm:px-8";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  const services = getServices(t);
  const [beforeEmail, afterEmail] = t.faq.more.split("{email}");

  return (
    <>
      <Hero t={t.hero} />

      {/* SERVICES: a dark stage; big words drift with the scroll, then the colour panels stack */}
      <section id="services" className="scroll-mt-20 px-2 pt-16 sm:px-3 sm:pt-24">
        <div className="grain rounded-[28px] bg-night pt-20 pb-16 text-white [--grain:0.14] sm:rounded-[36px] sm:pt-28 sm:pb-24">
          {/* crimson ribbons behind the heading and the moving words; under the grain (z -2 vs -1). The ribbon then runs
              on down the page: out from under the last panel into the next section, and so on to the contact form. */}
          <Ribbons tone="dark" className="-z-2 rounded-t-[28px] sm:rounded-t-[36px]" />
          <Ribbons tone="dark" cross="left" at="end" className="-z-2 rounded-b-[28px] sm:rounded-b-[36px]" />
          <div className={container}>
            <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2 className="lg:col-span-7 text-[clamp(2.8rem,6.4vw,5.75rem)] font-display leading-[0.95] tracking-[-0.04em]">{t.services.title}</h2>
              <p className="lg:col-span-5 max-w-[42ch] text-lg leading-relaxed text-white/65">{t.services.intro}</p>
            </Reveal>
          </div>
          <div className="mt-12 sm:mt-16">
            <ScrollMarquee rows={t.services.marquee} />
          </div>
          <div className={container}>
            <nav aria-label={t.services.nav} className="-mx-5 mt-12 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:mt-16 sm:px-0">
              <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
                {services.map((s) => (
                  <li key={s.id}>
                    <a href={`#service-${s.id}`} className="inline-flex min-h-12 items-center rounded-full border border-white/15 px-4 text-[15px] font-medium text-white/85 transition-colors hover:border-white/60 hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mx-auto mt-8 max-w-[1400px] px-2 sm:mt-10 sm:px-3">
            <ServiceStack services={services} t={{ talk: t.services.talk, inside: t.services.inside }} />
          </div>
        </div>
      </section>

      {/* PROCESS + STACK */}
      <section id="process" className="scroll-mt-20 p-2 sm:p-3">
        <div className="grain rounded-[28px] bg-crimson-soft pt-20 pb-24 [--grain:0.22] sm:rounded-[36px] sm:pt-28 sm:pb-32">
        {/* the ribbon from the dark stage comes in white across the top, behind the heading, and leaves at the bottom */}
        <Ribbons tone="light" cross="left" at="start" className="-z-2 rounded-t-[28px] sm:rounded-t-[36px]" />
        <Ribbons tone="light" cross="right" at="end" className="-z-2 rounded-b-[28px] sm:rounded-b-[36px]" />
        <div className={container}>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="lg:col-span-7 text-[clamp(2.8rem,6.4vw,5.75rem)] font-display leading-[0.95] tracking-[-0.04em]">{t.process.title}</h2>
            <p className="lg:col-span-5 max-w-[42ch] text-lg leading-relaxed text-body">{t.process.intro}</p>
          </Reveal>
          <div className="mt-16 sm:mt-24">
            <Process t={t.process} />
          </div>

          <div id="stack" className="mt-28 rounded-3xl bg-white px-6 py-10 sm:px-12">
            <h3 className="text-center text-sm font-semibold text-body">{t.stack}</h3>
            <ul className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-8">
              {stack.map((t) => (
                <li key={t.name} className="flex flex-col items-center gap-2.5 text-ink/55 transition-colors hover:text-ink">
                  <t.icon aria-hidden className="h-8 w-8" />
                  <span className="text-sm font-medium">{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </section>

      {/* WORK: a band of real client screens drifting behind the heading, then the project cards */}
      <section id="work" className="scroll-mt-24 pb-24 sm:pb-32">
        <div className="px-2 sm:px-3">
          <div className="relative h-[460px] overflow-hidden rounded-[28px] bg-night text-white sm:h-[540px] sm:rounded-[36px]">
            {/* the ribbon runs behind the screens, showing between them */}
            <Ribbons tone="dark" cross="right" at="start" />
            <WorkWall />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night via-night/75 to-night/25 lg:bg-linear-to-r lg:from-night lg:via-night/80 lg:to-night/10 rtl:lg:bg-linear-to-l" />
            <div className={`${container} relative flex h-full flex-col justify-end pb-10 sm:pb-14 lg:justify-center lg:pb-0`}>
              <Reveal className="max-w-xl">
                <h2 className="text-[clamp(2.6rem,5.4vw,4.75rem)] font-display leading-[0.98] tracking-[-0.035em]">{t.work.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/70">{t.work.text}</p>
                <Link href={localPath(lang, "/portfolio")} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-ink transition-colors hover:bg-white/85">
                  {t.work.all} <ArrowRight aria-hidden size={17} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
        <div className={`${container} mt-14 grid gap-14 sm:mt-20 md:grid-cols-2 md:gap-10`}>
          {getProjects(t).map((p) => (
            <ProjectCard key={p.id} project={p} lang={lang} t={t.portfolio} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative isolate scroll-mt-24 overflow-hidden bg-mist py-24 sm:py-32">
        {/* the ribbon again, coming in from the side and on into the contact panel */}
        <Ribbons tone="light" cross="left" at="end" className="-z-1" />
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <Reveal className="lg:col-span-4">
            <h2 className="text-[clamp(2.4rem,4.6vw,3.75rem)] font-display leading-[1.02] tracking-[-0.03em]">{t.faq.title}</h2>
            <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-body">
              {beforeEmail}
              <a href="mailto:proximitywa@gmail.com" dir="ltr" className="font-semibold text-ink underline decoration-crimson/40 underline-offset-4 hover:decoration-crimson">proximitywa@gmail.com</a>
              {afterEmail}
            </p>
          </Reveal>
          <div className="lg:col-span-8 divide-y divide-ink/10 border-y border-ink/10">
            {t.faq.items.map((f, n) => (
              <details key={f.q} name="faq" open={n === 0} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg sm:text-xl font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus aria-hidden className="h-6 w-6 shrink-0 text-crimson transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="max-w-[62ch] pb-7 leading-relaxed text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CONFIGURATOR */}
      <section id="contact" className="scroll-mt-24 p-2 sm:p-3">
        <div className="grain relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-night text-white [--grain:0.14]">
          <Ribbons tone="dark" cross="left" at="start" className="-z-2" />
          {/* the Proximity mark from the hero, turning slowly in the corner: the page ends where it began */}
          {/* data-loop: the spin pauses while the section is off screen (PauseLoops), and while the form is in use (globals.css) */}
          <div aria-hidden data-loop className="pointer-events-none absolute inset-0 [content-visibility:auto]">
            <div className="absolute -right-48 -top-40 w-[560px] opacity-[0.09] animate-[spin-slow_120s_linear_infinite] will-change-transform sm:-right-56 sm:-top-56 sm:w-[860px]">
              <Image src="/logo-mark-lg.png" alt="" width={1341} height={1299} sizes="(min-width: 640px) 860px, 560px" className="h-auto w-full" />
            </div>
          </div>
          <div className={`${container} relative py-20 sm:py-28`}>
            <div className="max-w-2xl">
              <h2 className="text-[clamp(2.1rem,4.5vw,3.75rem)] font-display leading-[1.02] tracking-[-0.03em]">{t.contact.title}</h2>
              <p className="mt-5 text-lg text-white/65 leading-relaxed">{t.contact.text}</p>
            </div>
            <div className="mt-12">
              <Configurator lang={lang} services={services} t={t.form} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
