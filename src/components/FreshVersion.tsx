"use client";

import { useEffect } from "react";

// Every visit should show the newest site. A fresh page load always does (Vercel serves the HTML with
// max-age=0). This covers the other case: coming back to a tab that was left open, or one restored from
// the back/forward cache, after a new version went live. It then reloads, unless the visitor is typing.
export default function FreshVersion() {
  useEffect(() => {
    const check = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/version", { cache: "no-store" });
        const { build } = (await res.json()) as { build?: string };
        const typing = Array.from(document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")).some((f) => f.value);
        if (build && build !== process.env.NEXT_PUBLIC_BUILD_ID && !typing) location.reload();
      } catch {
        // offline or blocked: keep the page as it is
      }
    };
    const onShow = (e: PageTransitionEvent) => e.persisted && check();
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  return null;
}
