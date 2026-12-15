import Image from "next/image";
import { SHIMMER_DARK } from "@/utils/shimmer";

// A tilted wall of real client screens drifting up and down: the background of the "Recent work" band.
// Pure CSS animation (transform only). Each column holds its list twice so the loop has no seam.
const D = { w: 1440, h: 900 };
const M = { w: 780, h: 1688 };
const COLUMNS: { src: string; w: number; h: number }[][] = [
  [{ src: "/work/md-desktop.webp", ...D }, { src: "/work/kd-mobile.webp", ...M }, { src: "/work/kd-form-desktop.webp", ...D }],
  [{ src: "/work/md-mobile.webp", ...M }, { src: "/work/kd-desktop.webp", ...D }, { src: "/work/md-about.webp", ...D }],
  [{ src: "/work/kd-desktop.webp", ...D }, { src: "/work/md-ar-mobile.webp", ...M }, { src: "/work/md-desktop.webp", ...D }],
  [{ src: "/work/kd-form-mobile.webp", ...M }, { src: "/work/md-about.webp", ...D }, { src: "/work/kd-mobile-50.webp", ...M }],
  [{ src: "/work/md-about.webp", ...D }, { src: "/work/kd-mobile-25.webp", ...M }, { src: "/work/kd-form-desktop.webp", ...D }],
];

export default function WorkWall() {
  return (
    <div aria-hidden data-loop className="pointer-events-none absolute inset-0 overflow-hidden [content-visibility:auto]">
      <div className="absolute left-1/2 top-1/2 flex w-[150%] gap-3 [transform:translate(-50%,-50%)_rotate(-12deg)] sm:w-[125%] sm:gap-4">
        {COLUMNS.map((col, c) => (
          <div key={c} className={`flex-1 ${c > 2 ? "max-sm:hidden" : ""}`}>
            {/* will-change: measured, it cuts the main-thread cost of each frame of the drift by about a third */}
            <div
              style={{ animation: `${c % 2 ? "wall-down" : "wall-up"} ${48 + c * 7}s linear infinite` }}
              className="will-change-transform"
            >
              {[...col, ...col].map((img, n) => (
                // margin, not gap, so exactly half the list is one full loop
                <div key={n} className="mb-3 overflow-hidden rounded-xl bg-panel ring-1 ring-white/10 sm:mb-4 sm:rounded-2xl">
                  <Image src={img.src} alt="" width={img.w} height={img.h} placeholder={SHIMMER_DARK} sizes="(min-width: 640px) 22vw, 45vw" className="h-auto w-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
