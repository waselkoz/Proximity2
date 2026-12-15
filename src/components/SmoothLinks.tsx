"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// In-page links (#services, #contact...). A short hop glides there. A long jump (hero to contact)
// cross-fades straight to the section instead of racing past every panel, and first waits for the
// images on the landing screen. Once the page is idle, the remaining lazy images are fetched in the
// background so every section is ready before the visitor gets there.
export default function SmoothLinks() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return; // other pages: let Next navigate
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault(); // next/link checks this and skips its own (smooth, long) hash scroll
      if (location.hash !== url.hash) history.pushState(null, "", url.hash);
      jumpTo(el);
    };
    window.addEventListener("click", onClick, true); // capture: runs before next/link's handler
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (c?.saveData || /2g/.test(c?.effectiveType ?? "")) return; // respect data saver and very slow networks
    const warm = () =>
      document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
    // A moment after the page has loaded, so it never competes with what is on screen.
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(warm) : warm()), 1500);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}

function jumpTo(el: HTMLElement) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 1.5;
  if (reduce) return el.scrollIntoView({ behavior: "instant" });
  if (!far) return el.scrollIntoView({ behavior: "smooth" });

  if (document.startViewTransition) {
    document.startViewTransition(async () => {
      el.scrollIntoView({ behavior: "instant" });
      await imagesOnScreen();
    });
    return;
  }
  // No View Transitions: jump to one screen short of the target, then glide the rest.
  const dir = Math.sign(el.getBoundingClientRect().top);
  scrollBy({ top: el.getBoundingClientRect().top - dir * innerHeight * 0.6, behavior: "instant" });
  requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
}

/** Loads and decodes the images now in view, but never holds the jump for more than 450ms. */
function imagesOnScreen() {
  const visible = Array.from(document.images).filter((img) => {
    const r = img.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
  });
  visible.forEach((img) => (img.loading = "eager"));
  const decoded = Promise.all(visible.map((img) => img.decode().catch(() => undefined)));
  return Promise.race([decoded, new Promise((r) => setTimeout(r, 450))]);
}
