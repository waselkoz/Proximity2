import Image from "next/image";
import { SHIMMER_LIGHT } from "@/utils/shimmer";
import type { Shot } from "@/data/projects";

// Static device frames around real screenshots.
export function Phone({ shot, sizes = "300px", className = "" }: { shot: Shot; sizes?: string; className?: string }) {
  return (
    <div className={`rounded-[34px] bg-[#111] p-2 shadow-[0_40px_80px_-30px_rgba(10,10,10,0.55)] ring-1 ring-white/10 ${className}`}>
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[27px] bg-white">
        <Image src={shot.src} alt={shot.alt} fill placeholder={SHIMMER_LIGHT} sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Browser({ shot, host, sizes = "(min-width: 1024px) 900px, 100vw", className = "" }: { shot: Shot; host: string; sizes?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-40px_rgba(10,10,10,0.45)] ring-1 ring-line ${className}`}>
      <div className="flex h-9 items-center gap-1.5 border-b border-line px-4" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-3 truncate text-xs text-body/70">{host}</span>
      </div>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} placeholder={SHIMMER_LIGHT} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

// A phone you can scroll: the whole live page sits inside the screen. Native scrolling, no JavaScript.
export function ScrollPhone({ shot, label }: { shot: Shot; label: string }) {
  return (
    <div className="rounded-[40px] bg-[#111] p-2.5 shadow-[0_50px_90px_-30px_rgba(10,10,10,0.6)] ring-1 ring-white/15">
      <div
        tabIndex={0}
        role="region"
        aria-label={label}
        className="relative aspect-[9/19.5] overflow-y-auto overscroll-contain rounded-[31px] bg-white [scrollbar-width:none] focus-visible:outline-offset-4"
      >
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} placeholder={SHIMMER_LIGHT} sizes="320px" className="h-auto w-full" />
      </div>
    </div>
  );
}
