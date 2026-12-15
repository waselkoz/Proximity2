import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothLinks from "@/components/SmoothLinks";
import FreshVersion from "@/components/FreshVersion";

// Variable font: one file covers every weight and width.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"], // narrower cut for headlines
});

export const metadata: Metadata = {
  title: "Proximity | Software development studio",
  description: "Proximity plans, designs and builds web applications, online stores and custom platforms for growing businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: page changes jump straight to the top; in-page links glide (SmoothLinks)
    <html lang="en" data-scroll-behavior="smooth" className={`${instrument.variable} h-full antialiased`}>
      <body id="top" className="min-h-full flex flex-col font-sans">
        {/* without JavaScript, show content that would otherwise wait for its scroll reveal */}
        <noscript><style>{".reveal{opacity:1;transform:none}"}</style></noscript>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <SmoothLinks />
        <FreshVersion />
      </body>
    </html>
  );
}
