"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe } from "lucide-react";
import { LOCALES, NATIVE_NAMES, homeHash, localPath, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";

// Floating pill navbar: tightens on scroll, a highlight slides between hovered links.
export default function Navbar({ lang, t }: { lang: Locale; t: Dict["nav"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40); // React skips the render when unchanged
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section links point at the home page in this language; on the home page itself SmoothLinks glides there.
  const links = [
    { label: t.services, href: homeHash(lang, "services") },
    { label: t.process, href: homeHash(lang, "process") },
    { label: t.work, href: localPath(lang, "/portfolio") },
    { label: t.contact, href: homeHash(lang, "contact") },
  ];

  return (
    <header className="fixed inset-x-0 top-3 sm:top-4 z-50 px-3">
      <nav
        aria-label={t.main}
        className={`relative mx-auto flex h-15 items-center justify-between rounded-full border border-white/10 bg-[#141215]/80 ps-4 pe-2 text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] backdrop-blur-md transition-[max-width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "max-w-[880px] bg-[#141215]/90" : "max-w-[1120px]"
        }`}
      >
        <Link href={localPath(lang, "/")} className="flex items-center gap-2" aria-label={t.home}>
          <Image src="/logo-mark.png" alt="" width={30} height={29} preload />
          <span className="text-[19px] font-semibold tracking-[-0.02em]">Proximity</span>
        </Link>

        <ul className="hidden md:flex items-center" onMouseLeave={() => setHovered(null)}>
          {links.map((l) => (
            <li key={l.label} className="relative">
              <Link
                href={l.href}
                onMouseEnter={() => setHovered(l.label)}
                className="relative z-10 block rounded-full px-4 py-2 text-[15px] font-medium text-white/75 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
              {hovered === l.label && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Languages lang={lang} label={t.language} />
          <Link
            href={homeHash(lang, "contact")}
            className="group hidden sm:inline-flex h-11 items-center gap-2 rounded-full bg-crimson ps-5 pe-4 text-[15px] font-semibold whitespace-nowrap transition-colors hover:bg-crimson-dark"
          >
            {t.start}
            <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.open}
            className="md:hidden grid h-11 w-11 place-items-center rounded-full bg-white/10"
          >
            {/* two bars that cross into an X */}
            <span className="relative block h-3 w-4.5">
              <span className={`absolute left-0 h-[1.5px] w-full rounded bg-white transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full rounded bg-white transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden mx-auto mt-2 max-w-[1120px] origin-top rounded-[28px] border border-white/10 bg-[#141215] p-3 text-white shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]"
          >
            <ul>
              {links.map((l, i) => (
                <motion.li key={l.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-13 items-center rounded-2xl px-4 text-lg font-medium hover:bg-white/5">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link
              href={homeHash(lang, "contact")}
              onClick={() => setOpen(false)}
              className="mt-2 flex h-13 items-center justify-center gap-2 rounded-full bg-crimson font-semibold"
            >
              {t.start} <ArrowRight aria-hidden size={17} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Language menu. Links to the same page in each language; plain <a>, so the page reloads with the right
// lang and direction on <html>. The pathname is read without its language prefix, which is the same on the
// server (/en/portfolio, before the rewrite) and in the browser (/portfolio), so hydration matches.
function Languages({ lang, label }: { lang: Locale; label: string }) {
  const rest = usePathname().replace(/^\/(en|fr|ar)(?=\/|$)/, "") || "/";
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(e.target as Node)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <details ref={menu} className="group/lang relative">
      <summary
        aria-label={`${label}: ${NATIVE_NAMES[lang]}`}
        className="flex h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold uppercase text-white/80 transition-colors hover:bg-white/10 hover:text-white group-open/lang:bg-white/10 [&::-webkit-details-marker]:hidden"
      >
        <Globe aria-hidden size={17} />
        {lang}
      </summary>
      <ul className="absolute end-0 top-full mt-3 w-44 rounded-2xl border border-white/10 bg-[#141215] p-1.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={localPath(l, rest)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              className={`flex min-h-12 items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors hover:bg-white/8 ${l === lang ? "text-white" : "text-white/70"}`}
            >
              {NATIVE_NAMES[l]}
              <span className="text-xs uppercase text-white/40">{l}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
