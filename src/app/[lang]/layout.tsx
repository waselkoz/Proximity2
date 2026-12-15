import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Instrument_Sans, Noto_Sans_Arabic } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothLinks from "@/components/SmoothLinks";
import FreshVersion from "@/components/FreshVersion";
import PauseLoops from "@/components/PauseLoops";
import { LOCALES, dirOf, isLocale } from "@/i18n/config";
import { getDict } from "@/i18n/dict";
import { getServices } from "@/data/services";

// Variable font: one file covers every weight and width.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"], // narrower cut for headlines
});

// Arabic pages only, and not preloaded: English and French pages never download it.
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  axes: ["wdth"],
  preload: false,
});
// On Arabic pages: Instrument Sans first for Latin words (its files cover only Latin letters), then Noto Sans
// Arabic for the Arabic letters. Instrument's own size-adjusted fallback is left out: it is a local Arial with
// no letter range, which would catch the Arabic letters before Noto. Names come from next/font, not hard-coded.
const ARABIC_STACK = `${instrument.style.fontFamily.split(",")[0]}, ${arabic.style.fontFamily}, system-ui, sans-serif`;

export const dynamicParams = false; // /en, /fr and /ar only; anything else is a 404

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDict(lang);
  return { title: meta.title, description: meta.description };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);

  return (
    // data-scroll-behavior: page changes jump straight to the top; in-page links glide (SmoothLinks)
    <html lang={lang} dir={dirOf(lang)} data-scroll-behavior="smooth" className={`${instrument.variable} h-full antialiased`}>
      <body id="top" className="min-h-full flex flex-col font-sans" style={lang === "ar" ? { fontFamily: ARABIC_STACK } : undefined}>
        {/* without JavaScript, show content that would otherwise wait for its scroll reveal */}
        <noscript><style>{".reveal{opacity:1;transform:none}"}</style></noscript>
        <Navbar lang={lang} t={t.nav} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} t={t.footer} services={getServices(t)} />
        <SmoothLinks />
        <PauseLoops />
        <FreshVersion />
      </body>
    </html>
  );
}
