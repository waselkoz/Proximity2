import Image from "next/image";
import {
  BadgeCheck, Bike, CalendarDays, ChevronLeft, FileText, Home, LayoutDashboard, Lock, MapPin, MessageSquare, Package,
  Phone, Plus, ScanLine, Search, Settings, ShoppingBag, Stethoscope, Store, User, Users,
} from "lucide-react";
import { motion, type MotionValue } from "framer-motion";
import { Android, IPhone, MacBook } from "@/components/Device";
import { SHIMMER_DARK, SHIMMER_LIGHT } from "@/utils/shimmer";

const EASE = [0.22, 1, 0.36, 1] as const;
// photoY is only passed on large screens with a mouse; phones get a still photo (see ServiceStack).
type ArtProps = { photoY?: MotionValue<string> };

// Artwork for each service panel: a photo of the setting the software is used in, with realistic devices on top.
// Client work uses real screenshots; the other screens are written out with believable content, never grey bars.
// Sizes use the scene's container units (cqw/cqh), so each composition keeps its shape from 360px to 720px wide.

function Scene({ photo, photoY, focus = "center", children }: { photo: string; photoY?: MotionValue<string>; focus?: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-2 isolate overflow-hidden rounded-[20px] [container-type:size] sm:inset-3 sm:rounded-[26px] lg:inset-4 lg:start-0">
      {/* taller than the scene so it can drift while the panel is pinned */}
      <motion.div style={photoY ? { y: photoY } : undefined} className={`absolute inset-x-0 -inset-y-[9%] ${photoY ? "will-change-transform" : ""}`}>
        <Image src={photo} alt="" fill placeholder={SHIMMER_DARK} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: focus }} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/30 via-black/5 to-black/55" />
      {children}
    </div>
  );
}

/** Positions a device in the scene and lifts it into place the first time the panel comes into view. */
function Rise({ className = "", delay = 0, from = 80, children }: { className?: string; delay?: number; from?: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: from }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      // isolate: the device's own layers (notch z-20, glare z-30) stay inside it, under the floating cards
      className={`absolute isolate ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Small floating card that pops in after the devices; text scales with the scene. */
function Float({ className = "", delay = 0.7, children }: { className?: string; delay?: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={`absolute z-10 rounded-[1.1em] bg-white/95 p-[0.8em] text-[clamp(10px,1.9cqw,14px)] leading-snug text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Credit({ logo, children }: { logo: string; children: React.ReactNode }) {
  return (
    <span className="absolute left-[4%] top-[5%] z-10 flex items-center gap-[0.5em] rounded-full bg-white py-[0.35em] pl-[0.35em] pr-[0.9em] text-[clamp(11px,1.8cqw,14px)] font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
      <Image src={logo} alt="" width={28} height={28} className="h-[1.7em] w-[1.7em] rounded-full" />
      {children}
    </span>
  );
}

/** A real full-page mobile capture inside a phone, below the status bar, slowly scrolling top to bottom and back,
 *  with the browser's address pill at the bottom. `to` = how far to scroll, as a share of the page height. */
function Shot({ src, alt, url, height, to, seconds, sizes }: { src: string; alt: string; url: string; height: number; to: string; seconds: number; sizes: string }) {
  return (
    <>
      <div className="absolute inset-x-0 bottom-0 top-[6.5%] overflow-hidden">
        <div style={{ animation: `site-scroll ${seconds}s ease-in-out 1.5s infinite alternate`, ["--to" as string]: to }}>
          <Image src={src} alt={alt} width={585} height={height} placeholder={SHIMMER_LIGHT} sizes={sizes} className="h-auto w-full" />
        </div>
      </div>
      <span className="absolute inset-x-[7%] bottom-[3.2%] z-10 flex h-[5%] items-center justify-center gap-[0.4em] rounded-full bg-white/92 text-[0.85em] font-medium text-ink/80 shadow-[0_4px_14px_rgba(0,0,0,0.18)]">
        <Lock aria-hidden className="h-[0.85em] w-[0.85em]" />{url}
      </span>
      <HomeBar />
    </>
  );
}

const HomeBar = ({ light = false }: { light?: boolean }) => (
  <span aria-hidden className={`absolute bottom-[1%] left-1/2 z-10 h-[0.55%] w-[36%] -translate-x-1/2 rounded-full ${light ? "bg-white/80" : "bg-ink/85"}`} />
);

/* ---------------- Mobile apps ---------------- */

function TrackingScreen() {
  return (
    <div className="absolute inset-0 bg-[#ECE7DF]">
      <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 top-0 h-[60%] w-full" aria-hidden>
        <path d="M128 0h72v78c-28 6-52-6-72-30Z" fill="#D3E5C8" />
        <path d="M0 200c50-24 98-6 132 10s52 4 68-4v44H0Z" fill="#C4DCEB" />
        <g stroke="#fff" fill="none" strokeLinecap="round">
          <path d="M-10 62 210 40M-10 140l220-22M58-10 76 260M150-10l-14 270" strokeWidth="9" />
          <path d="M-10 100h220M110-10v260M20 180l170-40M30 0l40 70" strokeWidth="4" />
        </g>
        <path d="M66 176 70 124l70-8-6-62" fill="none" stroke="#90243B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M66 176 70 124l70-8-6-62" fill="none" stroke="#C2546C" strokeWidth="1.6" strokeDasharray="2 4" strokeLinecap="round" />
        <circle cx="134" cy="54" r="7" fill="#0A0A0A" stroke="#fff" strokeWidth="3" />
      </svg>
      {/* The driver follows the route, waits at the door, then starts again. A CSS transform on an HTML layer,
          so the GPU moves it: a JS or SVG animation would repaint the page on every frame. Keyframes in globals.css. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[60%] animate-[courier_16s_linear_infinite]">
        <svg viewBox="-11 -11 22 22" className="absolute left-0 top-0 w-[11.4%] -translate-x-1/2 -translate-y-1/2">
          <circle r="11" fill="#90243B" fillOpacity=".18" />
          <circle r="6.5" fill="#90243B" stroke="#fff" strokeWidth="2.5" />
        </svg>
      </div>
      <div className="absolute inset-x-[5%] top-[8%] flex items-center justify-between">
        <span className="grid h-[2.3em] w-[2.3em] place-items-center rounded-full bg-white shadow-sm"><ChevronLeft className="h-[1.2em] w-[1.2em]" /></span>
        <span className="rounded-full bg-white px-[0.9em] py-[0.45em] text-[0.85em] font-semibold shadow-sm">Order #2041</span>
        <span className="w-[2.3em]" />
      </div>

      <div className="absolute inset-x-0 bottom-0 top-[54%] rounded-t-[1.6em] bg-white px-[1.25em] pt-[0.6em] shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
        <span className="mx-auto block h-[0.3em] w-[2.6em] rounded-full bg-black/15" />
        <div className="mt-[0.8em] flex items-end justify-between">
          <div>
            <p className="text-[0.85em] text-body">Arriving in</p>
            <p className="text-[2.1em] font-bold leading-none tracking-[-0.04em]">12 min</p>
          </div>
          <p className="pb-[0.2em] text-right text-[0.8em] text-body">Around<br /><span className="font-semibold text-ink">14:32</span></p>
        </div>
        <div className="mt-[0.9em] grid grid-cols-4 gap-[0.3em]">
          {["Confirmed", "Ready", "On the way", "Delivered"].map((l, n) => (
            <div key={l}>
              <span className={`block h-[0.32em] rounded-full ${n < 2 ? "bg-crimson" : n === 2 ? "bg-[linear-gradient(90deg,#90243B_60%,#E8E7EA_60%)]" : "bg-line"}`} />
              <p className={`mt-[0.45em] text-[0.68em] ${n === 2 ? "font-semibold text-ink" : "text-body"}`}>{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-[1em] flex items-center gap-[0.7em] border-t border-line pt-[0.9em]">
          <span className="grid h-[2.6em] w-[2.6em] shrink-0 place-items-center rounded-full bg-crimson-soft text-[0.9em] font-bold text-crimson">YB</span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-tight">Yacine B.</p>
            <p className="text-[0.8em] text-body">Scooter, rated 4.9</p>
          </div>
          <span className="grid h-[2.4em] w-[2.4em] place-items-center rounded-full bg-mist"><MessageSquare className="h-[1.05em] w-[1.05em]" /></span>
          <span className="grid h-[2.4em] w-[2.4em] place-items-center rounded-full bg-crimson text-white"><Phone className="h-[1.05em] w-[1.05em]" /></span>
        </div>
        <p className="mt-[0.9em] flex items-center gap-[0.4em] text-[0.8em] text-body"><MapPin className="h-[1.1em] w-[1.1em] text-crimson" /> 12 Rue Didouche Mourad, Algiers</p>
      </div>
      <HomeBar />
    </div>
  );
}

function OrdersScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white px-[1.2em] pt-[3.2em]">
      <p className="text-[0.85em] text-body">Good morning,</p>
      <p className="text-[1.5em] font-bold leading-tight tracking-[-0.03em]">Amina</p>
      <span className="mt-[0.8em] flex items-center gap-[0.5em] rounded-full bg-mist px-[0.9em] py-[0.6em] text-[0.8em] text-body"><Search className="h-[1.1em] w-[1.1em]" /> Shops, pharmacies, food</span>
      <div className="mt-[0.9em] rounded-[1.1em] bg-crimson p-[0.9em] text-white">
        <p className="text-[0.75em] text-white/70">Order #2041</p>
        <p className="font-semibold">On the way</p>
        <div className="mt-[0.6em] flex gap-[0.25em]">{[1, 1, 1, 0].map((on, n) => <span key={n} className={`h-[0.28em] flex-1 rounded-full ${on ? "bg-white" : "bg-white/30"}`} />)}</div>
        <p className="mt-[0.5em] text-[0.75em] text-white/80">Arrives around 14:32</p>
      </div>
      <p className="mt-[1em] text-[0.9em] font-semibold">Order again</p>
      {[["Boulangerie Amine", "20 min", "#E9C46A"], ["Pharmacie Centrale", "25 min", "#7FB7A4"], ["Le Petit Café", "15 min", "#B08968"]].map(([n, t, c]) => (
        <div key={n} className="mt-[0.55em] flex items-center gap-[0.6em]">
          <span className="h-[2.2em] w-[2.2em] shrink-0 rounded-[0.6em]" style={{ background: c }} />
          <span className="min-w-0 flex-1 truncate text-[0.85em] font-medium">{n}</span>
          <span className="text-[0.75em] text-body">{t}</span>
        </div>
      ))}
      <div className="mt-auto mb-[1.6em] flex justify-around border-t border-line pt-[0.7em] text-body">
        <Home className="h-[1.2em] w-[1.2em] text-crimson" /><Search className="h-[1.2em] w-[1.2em]" /><ShoppingBag className="h-[1.2em] w-[1.2em]" /><User className="h-[1.2em] w-[1.2em]" />
      </div>
      <HomeBar />
    </div>
  );
}

function MobileArt({ photoY }: ArtProps) {
  return (
    <Scene photo="/photos/courier-night.webp" focus="35% 50%" photoY={photoY}>
      <Rise delay={0.15} className="left-1/2 top-[17%] w-[min(34cqw,35cqh)] -translate-x-full -rotate-[4deg]">
        <Android><OrdersScreen /></Android>
      </Rise>
      <Rise className="left-1/2 top-[8%] w-[min(40cqw,41cqh)] -translate-x-[26%]">
        <IPhone><TrackingScreen /></IPhone>
      </Rise>
      <Float delay={0.9} className="bottom-[6%] left-[4%] flex w-[min(62cqw,340px)] items-start gap-[0.7em]">
        <span className="grid h-[2.4em] w-[2.4em] shrink-0 place-items-center rounded-[0.7em] bg-crimson text-white"><Bike className="h-[1.3em] w-[1.3em]" /></span>
        <span className="min-w-0 flex-1">
          <span className="flex justify-between gap-2 font-semibold">Your order is 5 minutes away <span className="font-normal text-body">now</span></span>
          <span className="block text-body">Yacine is on Rue Didouche Mourad</span>
        </span>
      </Float>
    </Scene>
  );
}

/* ---------------- Websites ---------------- */

function WebsiteArt({ photoY }: ArtProps) {
  return (
    <Scene photo="/photos/parcels.webp" photoY={photoY}>
      <Credit logo="/work/kd-logo.webp">King Delivery, built by Proximity</Credit>
      <Rise className="bottom-[8%] left-[3%] w-[min(98cqw,136cqh)]">
        <MacBook url="king-delivery.site">
          <Image src="/work/kd-desktop.webp" alt="The King Delivery website on a laptop" fill placeholder={SHIMMER_LIGHT} sizes="(min-width: 1024px) 640px, 90vw" className="object-cover object-top" />
        </MacBook>
      </Rise>
      <Rise delay={0.3} className="bottom-[3%] right-[4%] w-[min(25cqw,40cqh)]">
        <IPhone>
          <Shot src="/work/kd-mobile-full.webp" height={8151} to="-84%" seconds={70} sizes="(min-width: 1024px) 170px, 100px" alt="The King Delivery website on a phone" url="king-delivery.site" />
        </IPhone>
      </Rise>
    </Scene>
  );
}

/* ---------------- Online stores ---------------- */

function StoreArt({ photoY }: ArtProps) {
  return (
    <Scene photo="/photos/shopping-bags.webp" photoY={photoY}>
      <Credit logo="/work/md-logo.webp">M&amp;D Parfum, built by Proximity</Credit>
      <Rise delay={0.15} className="left-1/2 top-[19%] w-[min(34cqw,35cqh)] -translate-x-[96%] -rotate-[4deg]">
        <Android>
          <div className="absolute inset-x-0 bottom-0 top-[6.5%]">
            <Image src="/work/md-ar-mobile.webp" alt="The M&D Parfum store in Arabic" fill placeholder={SHIMMER_DARK} sizes="(min-width: 1024px) 240px, 130px" className="object-cover object-top" />
          </div>
          <HomeBar />
        </Android>
      </Rise>
      <Rise className="left-1/2 top-[13%] w-[min(40cqw,40cqh)] -translate-x-[22%] rotate-[2deg]">
        <IPhone>
          <Shot src="/work/md-mobile-full.webp" height={4590} to="-72%" seconds={40} sizes="(min-width: 1024px) 270px, 150px" alt="The M&D Parfum store in French" url="m38dparfum.com" />
        </IPhone>
      </Rise>
    </Scene>
  );
}

/* ---------------- Web apps and portals ---------------- */

const APPTS: { doc: number; at: number; len: number; who: string; what: string; tone: "soft" | "ink" | "mist" }[] = [
  { doc: 0, at: 0, len: 1, who: "Sara Amrani", what: "Consultation", tone: "soft" },
  { doc: 0, at: 1.5, len: 2, who: "Karim Haddad", what: "Follow-up", tone: "soft" },
  { doc: 0, at: 5, len: 1, who: "Yasmine Toumi", what: "Check-up", tone: "mist" },
  { doc: 1, at: 0.5, len: 1.5, who: "Omar Cherif", what: "Consultation", tone: "soft" },
  { doc: 1, at: 3, len: 1, who: "Nadia Ferhat", what: "Blood test", tone: "mist" },
  { doc: 1, at: 4.5, len: 2, who: "Rami Bouzid", what: "Follow-up", tone: "soft" },
  { doc: 2, at: 0, len: 2, who: "Leila Saadi", what: "Scan", tone: "mist" },
  { doc: 2, at: 2.5, len: 1.5, who: "Lina Mansouri", what: "First visit", tone: "ink" },
  { doc: 2, at: 5, len: 1.5, who: "Adel Kaci", what: "Consultation", tone: "soft" },
];
const TONE = { soft: "bg-crimson-soft text-crimson-dark border-crimson", ink: "bg-ink text-white border-crimson-light", mist: "bg-mist text-ink border-ink/30" };

function SchedulerScreen() {
  const slot = 3.1; // em per half hour
  return (
    <div className="flex h-full">
      <aside className="w-[10.5em] shrink-0 bg-ink px-[0.8em] py-[1em] text-[0.95em] text-white/60">
        <p className="mb-[1em] flex items-center gap-[0.5em] font-semibold text-white"><Stethoscope className="h-[1.1em] w-[1.1em] text-crimson-light" /> Clinic portal</p>
        {[["Overview", LayoutDashboard], ["Calendar", CalendarDays], ["Patients", Users], ["Invoices", FileText], ["Settings", Settings]].map(([l, I]) => {
          const Icon = I as typeof Users;
          return (
            <p key={l as string} className={`mt-[0.2em] flex items-center gap-[0.55em] rounded-[0.5em] px-[0.6em] py-[0.5em] ${l === "Calendar" ? "bg-white/10 text-white" : ""}`}>
              <Icon className="h-[1em] w-[1em]" /> {l as string}
            </p>
          );
        })}
      </aside>
      <div className="min-w-0 flex-1 px-[1.4em] py-[1em]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[1.5em] font-bold leading-none tracking-[-0.03em]">Today</p>
            <p className="mt-[0.3em] text-body">32 bookings, 6 free slots</p>
          </div>
          <div className="flex items-center gap-[0.5em]">
            <span className="flex rounded-[0.5em] bg-mist p-[0.2em] text-[0.9em]"><span className="rounded-[0.4em] bg-white px-[0.7em] py-[0.25em] font-semibold shadow-sm">Day</span><span className="px-[0.7em] py-[0.25em] text-body">Week</span></span>
            <span className="flex items-center gap-[0.3em] rounded-[0.5em] bg-crimson px-[0.8em] py-[0.45em] font-semibold text-white"><Plus className="h-[1em] w-[1em]" /> New booking</span>
          </div>
        </div>
        <div className="mt-[1em] grid grid-cols-[3.4em_1fr_1fr_1fr] border-b border-line pb-[0.6em]">
          <span />
          {[["Dr. Benali", "SB"], ["Dr. Haddad", "MH"], ["Dr. Mansouri", "AM"]].map(([d, i]) => (
            <span key={d} className="flex items-center gap-[0.45em] px-[0.4em] font-semibold">
              <span className="grid h-[1.9em] w-[1.9em] place-items-center rounded-full bg-crimson-soft text-[0.8em] text-crimson">{i}</span>{d}
            </span>
          ))}
        </div>
        <div className="relative grid grid-cols-[3.4em_1fr_1fr_1fr]" style={{ height: `${slot * 7}em` }}>
          <div className="text-[0.85em] text-body">
            {["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00"].map((t) => (
              <p key={t} style={{ height: `${slot / 0.85}em` }} className="pt-[0.3em]">{t}</p>
            ))}
          </div>
          {[0, 1, 2].map((d) => (
            <div key={d} className="relative border-l border-line" style={{ backgroundImage: `repeating-linear-gradient(180deg,transparent 0 calc(${slot}em - 1px),#F0EFF2 calc(${slot}em - 1px) ${slot}em)` }}>
              {APPTS.filter((a) => a.doc === d).map((a) => (
                // the dark booking is the one that just came in: it drops into its slot after the laptop lands
                <motion.div
                  key={a.who}
                  initial={a.tone === "ink" ? { opacity: 0, scale: 0.85 } : false}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.3, ease: EASE }}
                  className={`absolute inset-x-[0.35em] overflow-hidden rounded-[0.45em] border-l-[0.25em] px-[0.5em] py-[0.3em] leading-tight ${TONE[a.tone]}`}
                  style={{ top: `${a.at * slot + 0.15}em`, height: `${a.len * slot - 0.3}em` }}
                >
                  <p className="truncate font-semibold">{a.who}</p>
                  <p className="truncate opacity-75">{a.what}</p>
                </motion.div>
              ))}
            </div>
          ))}
          <div className="absolute left-[3.4em] right-0 flex items-center" style={{ top: `${3.35 * slot}em` }}>
            <span className="-ml-[0.3em] h-[0.6em] w-[0.6em] rounded-full bg-crimson" /><span className="h-[0.12em] flex-1 bg-crimson" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfirmScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white px-[1.2em] pt-[3.4em]">
      <span className="grid h-[2.8em] w-[2.8em] place-items-center rounded-[0.8em] bg-crimson-soft text-crimson"><CalendarDays className="h-[1.4em] w-[1.4em]" /></span>
      <p className="mt-[0.9em] text-[1.45em] font-bold leading-tight tracking-[-0.03em]">Booking confirmed</p>
      <p className="mt-[0.3em] font-semibold text-crimson">Tomorrow at 10:15</p>
      <div className="mt-[1em] space-y-[0.55em] rounded-[1em] bg-mist p-[0.9em] text-[0.88em]">
        {[["Doctor", "Dr. Mansouri"], ["Visit", "First visit"], ["Room", "3, first floor"]].map(([k, v]) => (
          <p key={k} className="flex justify-between"><span className="text-body">{k}</span><span className="font-semibold">{v}</span></p>
        ))}
      </div>
      <span className="mt-[1em] rounded-full bg-ink py-[0.7em] text-center text-[0.9em] font-semibold text-white">Add to calendar</span>
      <span className="mt-[0.5em] rounded-full bg-mist py-[0.7em] text-center text-[0.9em] font-semibold">Change time</span>
      <HomeBar />
    </div>
  );
}

function WebAppArt({ photoY }: ArtProps) {
  return (
    <Scene photo="/photos/reception-tablet.webp" photoY={photoY}>
      <Rise className="bottom-[8%] left-[3%] w-[min(98cqw,136cqh)]">
        <MacBook title="Clinic portal"><SchedulerScreen /></MacBook>
      </Rise>
      <Rise delay={1.6} from={120} className="bottom-[3%] right-[4%] w-[min(24cqw,38cqh)] rotate-[3deg]">
        <IPhone><ConfirmScreen /></IPhone>
      </Rise>
    </Scene>
  );
}

/* ---------------- Desktop apps ---------------- */

const STOCK = [
  { name: "Oud Royal, 100 ml", sku: "OUD-100", qty: 24, max: 40, price: "12,500", c: "#7A4A2A" },
  { name: "Musk Blanc, 50 ml", sku: "MSK-050", qty: 6, max: 40, price: "6,900", c: "#D8CFC4" },
  { name: "Amber Night, 75 ml", sku: "AMB-075", qty: 0, max: 40, price: "9,800", c: "#C77D2E" },
  { name: "Rose Taif, 30 ml", sku: "ROS-030", qty: 31, max: 40, price: "4,200", c: "#C2546C" },
  { name: "Gift box, large", sku: "BOX-L", qty: 13, max: 40, price: "2,500", c: "#90243B" },
  { name: "Discovery set", sku: "SET-06", qty: 37, max: 40, price: "1,800", c: "#2F3A4A" },
];

function InventoryScreen() {
  return (
    <div className="flex h-full">
      <aside className="w-[9.5em] shrink-0 border-r border-line bg-[#F6F6F8] px-[0.7em] py-[1em] text-[0.95em] text-body">
        {[["Sales", ShoppingBag], ["Stock", Package], ["Suppliers", Store], ["Reports", FileText]].map(([l, I]) => {
          const Icon = I as typeof Package;
          return (
            <p key={l as string} className={`flex items-center gap-[0.5em] rounded-[0.5em] px-[0.6em] py-[0.5em] ${l === "Stock" ? "bg-white font-semibold text-ink shadow-sm" : ""}`}>
              <Icon className="h-[1em] w-[1em]" /> {l as string}
            </p>
          );
        })}
        <p className="mt-[1.4em] px-[0.6em] text-[0.85em]">Main shop</p>
        <p className="px-[0.6em] text-[0.85em]">Warehouse</p>
      </aside>
      <div className="min-w-0 flex-1 px-[1.4em] py-[1em]">
        <div className="flex items-center gap-[0.6em]">
          <p className="mr-auto text-[1.5em] font-bold tracking-[-0.03em]">Stock</p>
          <span className="flex w-[15em] items-center gap-[0.4em] rounded-[0.5em] border border-line px-[0.6em] py-[0.4em] text-body"><Search className="h-[1em] w-[1em]" /> Search 1,284 products</span>
          <span className="flex items-center gap-[0.35em] rounded-[0.5em] bg-ink px-[0.8em] py-[0.45em] font-semibold text-white"><ScanLine className="h-[1em] w-[1em]" /> Scan</span>
        </div>
        <div className="mt-[1em] grid grid-cols-[1fr_9em_6em_5.5em] gap-[0.8em] border-b border-line pb-[0.5em] text-[0.9em] text-body">
          <span>Product</span><span>In stock</span><span className="text-right">Price</span><span className="text-right">Status</span>
        </div>
        {STOCK.map((p, i) => (
          <div key={p.sku} className="grid grid-cols-[1fr_9em_6em_5.5em] items-center gap-[0.8em] border-b border-line py-[0.55em]">
            <span className="flex min-w-0 items-center gap-[0.6em]">
              <span className="h-[2.1em] w-[2.1em] shrink-0 rounded-[0.5em]" style={{ background: `linear-gradient(160deg, ${p.c}, ${p.c}cc 60%, #0006)` }} />
              <span className="min-w-0 leading-tight"><span className="block truncate font-semibold">{p.name}</span><span className="text-[0.85em] text-body">{p.sku}</span></span>
            </span>
            <span className="flex items-center gap-[0.5em]">
              <span className="h-[0.4em] flex-1 overflow-hidden rounded-full bg-line">
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: p.qty / p.max }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.8 + i * 0.08, ease: EASE }}
                  className={`block h-full origin-left rounded-full ${p.qty < 8 ? "bg-crimson" : "bg-ink"}`}
                />
              </span>
              <span className="w-[1.6em] text-right font-semibold">{p.qty}</span>
            </span>
            <span className="text-right">{p.price} DA</span>
            <span className="text-right">
              <span className={`rounded-full px-[0.6em] py-[0.15em] text-[0.85em] font-semibold ${p.qty === 0 ? "bg-crimson text-white" : p.qty < 8 ? "bg-crimson-soft text-crimson" : "bg-mist text-ink"}`}>
                {p.qty === 0 ? "Out" : p.qty < 8 ? "Low" : "In stock"}
              </span>
            </span>
          </div>
        ))}
        <p className="mt-[0.9em] flex items-center gap-[0.45em] text-body"><span className="h-[0.55em] w-[0.55em] rounded-full bg-[#28C840]" /> Synced 2 minutes ago. Keeps working offline.</p>
      </div>
    </div>
  );
}

function DesktopArt({ photoY }: ArtProps) {
  return (
    <Scene photo="/photos/shop-counter.webp" photoY={photoY}>
      <Rise className="bottom-[9%] left-[3%] w-[min(98cqw,136cqh)]">
        <MacBook title="Stock, main shop"><InventoryScreen /></MacBook>
      </Rise>
      <Rise delay={1} from={140} className="bottom-[3%] left-[4%] z-10 w-[min(30cqw,200px)] -rotate-3">
      <div className="bg-white px-[0.9em] pb-[1.1em] pt-[0.9em] font-mono text-[clamp(8px,1.5cqw,11px)] leading-relaxed text-ink shadow-[0_30px_50px_-16px_rgba(0,0,0,0.6)] [clip-path:polygon(0_0,100%_0,100%_100%,95%_97%,90%_100%,85%_97%,80%_100%,75%_97%,70%_100%,65%_97%,60%_100%,55%_97%,50%_100%,45%_97%,40%_100%,35%_97%,30%_100%,25%_97%,20%_100%,15%_97%,10%_100%,5%_97%,0_100%)]">
        <p className="text-center font-bold">MAISON AMBRE</p>
        <p className="text-center opacity-60">Ticket 0418</p>
        <p className="mt-[0.4em] flex justify-between border-t border-dashed border-ink/30 pt-[0.4em]"><span>Oud Royal</span><span>12,500</span></p>
        <p className="flex justify-between"><span>Gift box</span><span>2,500</span></p>
        <p className="mt-[0.4em] flex justify-between border-t border-dashed border-ink/30 pt-[0.4em] font-bold"><span>TOTAL</span><span>15,000 DA</span></p>
      </div>
      </Rise>
    </Scene>
  );
}

/* ---------------- CRMs and business tools ---------------- */

const PIPE: [string, [string, string, string][]][] = [
  ["New lead", [["Atlas Imports", "450,000", "NK"], ["Nour Clinic", "180,000", "SA"], ["Sahel Foods", "95,000", "YB"]]],
  ["Meeting", [["Kenza Store", "320,000", "NK"], ["Tassili Travel", "610,000", "SA"]]],
  ["Quote sent", [["Riad Hotel", "1,200,000", "NK"], ["Medina Print", "140,000", "YB"]]],
  ["Won", [["Bab Ezzouar Gym", "260,000", "SA"]]],
];

function PipelineScreen() {
  return (
    <div className="h-full bg-[#F7F7F8] px-[1.4em] py-[1em]">
      <div className="flex items-center justify-between">
        <p className="text-[1.5em] font-bold tracking-[-0.03em]">Sales pipeline</p>
        <span className="flex items-center gap-[0.3em] rounded-[0.5em] bg-crimson px-[0.8em] py-[0.45em] font-semibold text-white"><Plus className="h-[1em] w-[1em]" /> New deal</span>
      </div>
      <div className="mt-[0.9em] grid grid-cols-3 gap-[0.8em]">
        {[["Open deals", "18"], ["In the pipeline", "4,240,000 DA"], ["Won this month", "1,460,000 DA"]].map(([l, v]) => (
          <div key={l} className="rounded-[0.7em] bg-white px-[0.9em] py-[0.7em] shadow-[0_1px_0_#E8E7EA]">
            <p className="text-body">{l}</p>
            <p className="text-[1.35em] font-bold tracking-[-0.03em]">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-[0.9em] grid grid-cols-4 gap-[0.7em]">
        {PIPE.map(([col, cards]) => (
          <div key={col} className="rounded-[0.7em] bg-[#EEEDF0] p-[0.55em]">
            <p className="mb-[0.5em] px-[0.2em] font-semibold text-body">{col} <span className="text-ink/40">{cards.length}</span></p>
            <div className="space-y-[0.45em]">
              {cards.map(([c, v, who]) => {
                const hot = c === "Riad Hotel";
                return (
                  <div key={c} className={`rounded-[0.55em] bg-white p-[0.6em] ${hot ? "-rotate-2 shadow-[0_12px_24px_-10px_rgba(144,36,59,0.55)] ring-1 ring-crimson/50" : "shadow-[0_1px_0_#E8E7EA]"}`}>
                    <p className="truncate font-semibold leading-tight">{c}</p>
                    <p className="mt-[0.3em] flex items-center justify-between">
                      <span className={col === "Won" ? "font-semibold text-crimson" : "text-body"}>{v} DA</span>
                      <span className="grid h-[1.7em] w-[1.7em] place-items-center rounded-full bg-crimson-soft text-[0.75em] font-bold text-crimson">{who}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-white px-[1.2em] pt-[3.4em]">
      <p className="flex items-center gap-[0.2em] text-[0.85em] text-crimson"><ChevronLeft className="h-[1.1em] w-[1.1em]" /> Clients</p>
      <span className="mt-[0.8em] grid h-[3em] w-[3em] place-items-center rounded-full bg-ink text-[1.05em] font-bold text-white">RH</span>
      <p className="mt-[0.6em] text-[1.4em] font-bold leading-tight tracking-[-0.03em]">Riad Hotel</p>
      <p className="text-[0.85em] text-body">Mourad Kaci, manager</p>
      <div className="mt-[0.8em] grid grid-cols-2 gap-[0.4em] text-[0.85em] font-semibold">
        <span className="flex items-center justify-center gap-[0.35em] rounded-full bg-crimson py-[0.6em] text-white"><Phone className="h-[1em] w-[1em]" /> Call</span>
        <span className="flex items-center justify-center gap-[0.35em] rounded-full bg-mist py-[0.6em]"><MessageSquare className="h-[1em] w-[1em]" /> Note</span>
      </div>
      <p className="mt-[1em] text-[0.8em] font-semibold text-body">Next</p>
      <div className="mt-[0.3em] rounded-[0.9em] bg-mist p-[0.8em] text-[0.85em]">
        <p className="font-semibold">Send signed contract</p>
        <p className="text-body">Today, 16:00</p>
      </div>
      <p className="mt-[0.8em] text-[0.8em] font-semibold text-body">History</p>
      {[["Quote accepted", "Today"], ["Site visit", "Monday"], ["First call", "2 Dec"]].map(([a, b]) => (
        <p key={a} className="mt-[0.4em] flex justify-between text-[0.85em]"><span>{a}</span><span className="text-body">{b}</span></p>
      ))}
      <HomeBar />
    </div>
  );
}

function CrmArt({ photoY }: ArtProps) {
  return (
    <Scene photo="/photos/deal-won.webp" focus="center 30%" photoY={photoY}>
      <Float delay={1.1} className="left-[4%] top-[5%] flex w-[min(54cqw,300px)] items-center gap-[0.7em]">
        <span className="grid h-[2.4em] w-[2.4em] shrink-0 place-items-center rounded-[0.7em] bg-crimson text-white"><BadgeCheck className="h-[1.3em] w-[1.3em]" /></span>
        <span className="min-w-0">
          <span className="block font-semibold">Deal won: Riad Hotel</span>
          <span className="block text-body">1,200,000 DA, moved by Nadia</span>
        </span>
      </Float>
      <Rise className="bottom-[8%] left-[3%] w-[min(98cqw,136cqh)]">
        <MacBook url="crm.yourcompany.com"><PipelineScreen /></MacBook>
      </Rise>
      <Rise delay={0.35} className="bottom-[3%] right-[4%] w-[min(24cqw,38cqh)] rotate-[3deg]">
        <IPhone><ClientScreen /></IPhone>
      </Rise>
    </Scene>
  );
}

export const ART: Record<string, (p: ArtProps) => React.JSX.Element> = {
  mobile: MobileArt,
  websites: WebsiteArt,
  ecommerce: StoreArt,
  webapps: WebAppArt,
  desktop: DesktopArt,
  crm: CrmArt,
};
