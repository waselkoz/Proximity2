"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Pauses the CSS loops inside every [data-loop] element while it is off screen ([data-paused] in globals.css).
// A running loop costs the main thread a frame per frame, even off screen and inside content-visibility.
export default function PauseLoops() {
  const path = usePathname(); // run again after a client-side page change brings new loops
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.toggleAttribute("data-paused", !e.isIntersecting)));
    document.querySelectorAll("[data-loop]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
