import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    <html lang="en" className={`${instrument.variable} h-full antialiased`}>
      <body id="top" className="min-h-full flex flex-col font-sans">
        {/* without JavaScript, show content that would otherwise wait for its scroll reveal */}
        <noscript><style>{".reveal{opacity:1;transform:none}"}</style></noscript>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
