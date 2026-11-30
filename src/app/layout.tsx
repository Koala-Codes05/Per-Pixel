import type { Metadata } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import PageTransition from "@/components/PageTransition";
import { INTRO_BOOTSTRAP } from "@/lib/intro";

// Evaluate on page load so the seasonal edition can end on a statically built site.
const CHRISTMAS_BOOTSTRAP = `{
  const now = new Date();
  if (now >= new Date(2026, 10, 30) && now < new Date(2026, 11, 28))
    document.documentElement.dataset.season = 'christmas';
}`;

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PerPixel — Branding, Design, Editorial, Motion",
    template: "%s — PerPixel",
  },
  description:
    "PerPixel is a digital and brand design studio. We build design on clarity, speed, and care.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full bg-paper text-ink">
        <div id="pp-intro-bootstrap" dangerouslySetInnerHTML={{ __html: `<script>${CHRISTMAS_BOOTSTRAP}\n${INTRO_BOOTSTRAP}</script>` }} />
        <SmoothScroll />
        <Preloader />
        <PageTransition />
        {children}
        <div className="viewport-blur" aria-hidden="true">
          <div className="backdrop-blur-[0.5px]" />
          <div className="backdrop-blur-[1px]" />
          <div className="backdrop-blur-[1.5px]" />
          <div className="backdrop-blur-[2px]" />
          <div className="backdrop-blur-[3px]" />
          <div className="backdrop-blur-xs" />
        </div>
      </body>
    </html>
  );
}
