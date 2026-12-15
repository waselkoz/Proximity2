"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Floating pill navbar: tightens on scroll, a highlight slides between hovered links.
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40); // React skips the render when unchanged
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section links live on the home page; elsewhere they point back to it.
  const home = pathname === "/" ? "" : "/";
  const links = [
    { label: "Services", href: `${home}#services` },
    { label: "How we work", href: `${home}#process` },
    { label: "Work", href: "/portfolio" },
    { label: "Contact", href: `${home}#contact` },
  ];

  return (
    <header className="fixed inset-x-0 top-3 sm:top-4 z-50 px-3">
      <nav
        aria-label="Main"
        className={`relative mx-auto flex h-15 items-center justify-between rounded-full border border-white/10 bg-[#141215]/80 pl-4 pr-2 text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)] backdrop-blur-md transition-[max-width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "max-w-[880px] bg-[#141215]/90" : "max-w-[1120px]"
        }`}
      >
        <Link href="/" className="flex items-center gap-2" aria-label="Proximity home">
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
          <Link
            href={`${home}#contact`}
            className="group hidden sm:inline-flex h-11 items-center gap-2 rounded-full bg-crimson pl-5 pr-4 text-[15px] font-semibold transition-colors hover:bg-crimson-dark"
          >
            Start a project
            <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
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
              href={`${home}#contact`}
              onClick={() => setOpen(false)}
              className="mt-2 flex h-13 items-center justify-center gap-2 rounded-full bg-crimson font-semibold"
            >
              Start a project <ArrowRight aria-hidden size={17} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
