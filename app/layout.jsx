import { Toaster } from "react-hot-toast";
import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./global.css";
import { portfolioProfile } from "./data/portfolio";
import SmoothScroll from "./components/scrolly/SmoothScroll";
import ThroughLine from "./components/scrolly/ThroughLine";

/**
 * Typography system: Archivo (monumental display), Instrument Serif
 * italic (the human accent word), JetBrains Mono (data/metadata).
 * The site commits to dark — no theme toggle competing with the work.
 */
const display = Archivo({ subsets: ["latin"], weight: ["500", "700", "800", "900"], variable: "--font-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata = {
  title: `${portfolioProfile.name} — ${portfolioProfile.role}`,
  description: portfolioProfile.footerDescription,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/israr7.png" />
      </head>
      <body>
        <Toaster position="top-right" />
        <div aria-hidden="true" className="grain" />
        <ThroughLine />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
