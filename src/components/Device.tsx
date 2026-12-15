// Realistic device frames drawn in CSS. Every size is in cqw (a percentage of the device's own width),
// so a phone looks the same at 140px or 340px wide. Screen content can use `em`: the screen sets the base size.

const titanium =
  "linear-gradient(140deg,#6f6f75 0%,#2b2b2f 14%,#1c1c1f 48%,#2b2b2f 84%,#77777d 100%)";

function StatusBar({ light = false }: { light?: boolean }) {
  const c = light ? "#fff" : "#0A0A0A";
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex h-[6%] items-center justify-between px-[8.5%] pt-[1.5%] text-[4.4cqw] font-semibold tracking-[-0.01em]" style={{ color: c }}>
      <span>9:41</span>
      <span className="flex items-center gap-[1.4cqw]" aria-hidden>
        <svg viewBox="0 0 18 12" className="h-[3.1cqw]" fill={c}><rect x="0" y="8" width="3" height="4" rx="0.8" /><rect x="5" y="5.5" width="3" height="6.5" rx="0.8" /><rect x="10" y="3" width="3" height="9" rx="0.8" /><rect x="15" y="0" width="3" height="12" rx="0.8" /></svg>
        <svg viewBox="0 0 16 12" className="h-[3.1cqw]" fill={c}><path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.6 10.6 0 0 0 8 .4C5.2.4 2.5 1.5.5 3.4l1.2 1.3A8.8 8.8 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.2-1.3A7.2 7.2 0 0 0 8 4c-1.8 0-3.5.7-4.9 1.9l1.2 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.5c-.6 0-1.1.2-1.5.6L8 11.5l1.5-1.6c-.4-.4-.9-.6-1.5-.6Z" /></svg>
        <svg viewBox="0 0 27 13" className="h-[3.2cqw]"><rect x="0.5" y="0.5" width="22" height="12" rx="3.5" fill="none" stroke={c} strokeOpacity=".4" /><rect x="2.2" y="2.2" width="17" height="8.6" rx="2" fill={c} /><rect x="24" y="4.2" width="2" height="4.6" rx="1" fill={c} fillOpacity=".45" /></svg>
      </span>
    </div>
  );
}

/** iPhone (Pro style): titanium edge, side buttons, Dynamic Island, glass glare. */
export function IPhone({
  children,
  className = "",
  light = false,
  screenBg = "bg-white",
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean; // white status bar text, for dark screens
  screenBg?: string;
}) {
  return (
    <div className={`@container ${className}`}>
      <div
        className="relative aspect-[70.6/146.6] rounded-[17cqw] p-[1.15cqw] shadow-[0_2px_2px_rgba(0,0,0,0.25),0_30px_60px_-12px_rgba(0,0,0,0.55),0_60px_120px_-40px_rgba(0,0,0,0.5)]"
        style={{ background: titanium }}
      >
        {/* side buttons */}
        <span aria-hidden className="absolute -left-[0.9cqw] top-[17%] h-[4.2%] w-[1.3cqw] rounded-l-[0.7cqw]" style={{ background: titanium }} />
        <span aria-hidden className="absolute -left-[0.9cqw] top-[25%] h-[7.5%] w-[1.3cqw] rounded-l-[0.7cqw]" style={{ background: titanium }} />
        <span aria-hidden className="absolute -left-[0.9cqw] top-[34%] h-[7.5%] w-[1.3cqw] rounded-l-[0.7cqw]" style={{ background: titanium }} />
        <span aria-hidden className="absolute -right-[0.9cqw] top-[27%] h-[11%] w-[1.3cqw] rounded-r-[0.7cqw]" style={{ background: titanium }} />
        {/* edge highlight */}
        <span aria-hidden className="pointer-events-none absolute inset-[0.35cqw] rounded-[16.6cqw] ring-1 ring-white/15" />

        <div className="relative h-full rounded-[15.8cqw] bg-black p-[2.7cqw]">
          <div className={`relative h-full overflow-hidden rounded-[13.2cqw] text-[4.2cqw] text-ink ${screenBg}`}>
            <StatusBar light={light} />
            <div className="absolute inset-0">{children}</div>
            {/* Dynamic Island */}
            <span aria-hidden className="absolute left-1/2 top-[1.7%] z-30 h-[3.5%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
            <span aria-hidden className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(118deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.05)_26%,transparent_40%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Android phone (Pixel style): flat matte frame, centred punch-hole camera. */
export function Android({ children, className = "", screenBg = "bg-white" }: { children: React.ReactNode; className?: string; screenBg?: string }) {
  return (
    <div className={`@container ${className}`}>
      <div className="relative aspect-[72/150] rounded-[13cqw] bg-[#1d1f22] p-[1.2cqw] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
        <span aria-hidden className="absolute -right-[0.8cqw] top-[22%] h-[7%] w-[1.2cqw] rounded-r-[0.6cqw] bg-[#2a2c30]" />
        <span aria-hidden className="absolute -right-[0.8cqw] top-[32%] h-[12%] w-[1.2cqw] rounded-r-[0.6cqw] bg-[#2a2c30]" />
        <div className="relative h-full rounded-[12cqw] bg-black p-[2.2cqw]">
          <div className={`relative h-full overflow-hidden rounded-[10cqw] text-[4.2cqw] text-ink ${screenBg}`}>
            <StatusBar />
            <div className="absolute inset-0">{children}</div>
            <span aria-hidden className="absolute left-1/2 top-[1.8%] z-30 h-[3.4cqw] w-[3.4cqw] -translate-x-1/2 rounded-full bg-black" />
            <span aria-hidden className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(118deg,rgba(255,255,255,0.12)_0%,transparent_35%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** MacBook Pro style laptop: black glass bezel with notch, aluminium base with thumb cut-out.
 *  `url` adds a browser bar; `title` adds a plain app title bar instead. */
export function MacBook({
  children,
  className = "",
  url,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  url?: string;
  title?: string;
}) {
  return (
    <div className={`@container ${className}`}>
      <div className="relative mx-auto w-[86%] rounded-t-[2.4cqw] bg-[#0c0c0e] p-[1.25cqw] pb-[1.6cqw] shadow-[0_0_0_0.22cqw_#8d8d93,0_40px_80px_-30px_rgba(0,0,0,0.6)]">
        <div className="relative aspect-[16/10.3] overflow-hidden rounded-[0.5cqw] bg-white text-[1.45cqw] text-ink">
          {/* macOS menu bar, which the notch sits in */}
          <div className="flex h-[3.6%] items-center justify-between bg-[#ececef] px-[1.4%] text-[0.75em] font-medium text-ink/80">
            <span className="font-semibold">{title ? title.split(",")[0] : "Safari"}</span>
            <span>Mon 9:41</span>
          </div>
          {url && (
            <div className="flex h-[6%] items-center gap-[0.6em] border-b border-black/10 bg-[#f6f6f8] px-[1.2%]">
              <span className="flex gap-[0.35em]" aria-hidden>
                <i className="h-[0.65em] w-[0.65em] rounded-full bg-[#FF5F57]" /><i className="h-[0.65em] w-[0.65em] rounded-full bg-[#FEBC2E]" /><i className="h-[0.65em] w-[0.65em] rounded-full bg-[#28C840]" />
              </span>
              <span className="mx-auto w-[38%] truncate rounded-[0.45em] bg-black/[0.06] py-[0.2em] text-center text-[0.8em] text-ink/70">{url}</span>
            </div>
          )}
          {title && !url && (
            <div className="flex h-[6%] items-center gap-[0.6em] border-b border-black/10 bg-[#f6f6f8] px-[1.2%]">
              <span className="flex gap-[0.35em]" aria-hidden>
                <i className="h-[0.65em] w-[0.65em] rounded-full bg-[#FF5F57]" /><i className="h-[0.65em] w-[0.65em] rounded-full bg-[#FEBC2E]" /><i className="h-[0.65em] w-[0.65em] rounded-full bg-[#28C840]" />
              </span>
              <span className="mx-auto text-[0.85em] font-semibold text-ink/70">{title}</span>
            </div>
          )}
          <div className={`absolute inset-x-0 bottom-0 ${url || title ? "top-[9.6%]" : "top-[3.6%]"}`}>{children}</div>
          {/* notch with camera */}
          <span aria-hidden className="absolute left-1/2 top-0 z-20 flex h-[3.8%] w-[10%] -translate-x-1/2 items-center justify-center rounded-b-[0.7cqw] bg-[#0c0c0e]">
            <i className="h-[0.5cqw] w-[0.5cqw] rounded-full bg-[#1f2a3a]" />
          </span>
          <span aria-hidden className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(115deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_30%,transparent_45%)]" />
        </div>
      </div>
      {/* base */}
      <div className="relative h-[2.2cqw] w-full rounded-b-[1.6cqw] rounded-t-[0.25cqw]" style={{ background: "linear-gradient(180deg,#f1f1f3 0%,#d3d3d8 30%,#a9a9af 75%,#808086 100%)" }}>
        <span aria-hidden className="absolute left-1/2 top-0 h-[42%] w-[15%] -translate-x-1/2 rounded-b-[1.2cqw]" style={{ background: "linear-gradient(180deg,#9c9ca2,#c8c8cd)" }} />
      </div>
      <span aria-hidden className="mx-auto -mt-[0.4cqw] block h-[1.6cqw] w-[88%] rounded-[50%] bg-black/35 blur-[6px]" />
    </div>
  );
}
