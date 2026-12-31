import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./global.css";
import { portfolioProfile } from "./data/portfolio";

/**
 * Typography system: Archivo (monumental display), Instrument Serif
 * italic (the human accent word), JetBrains Mono (data/metadata).
 * The site commits to dark — no theme toggle competing with the work.
 */
const display = Archivo({ subsets: ["latin"], weight: ["500", "700", "800", "900"], variable: "--font-display" });
/* Only the faces the site actually renders: serif is always the italic
   accent voice (.story-serif), mono always weight 400 (eyebrow/label/
   action voices + header/readout). The serif normal and mono 500 files
   were preloaded on every page and never used — dropped, zero visual
   change, two fewer font downloads competing with the hero portrait. */
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono" });

export const metadata = {
  title: `${portfolioProfile.name} — ${portfolioProfile.role}`,
  description: portfolioProfile.footerDescription,
};

/* Browser chrome matches the committed dark ink (--story-ink) instead
   of the default light bar flashing above a near-black page on mobile;
   colorScheme dark also stops form controls/scrollbars rendering light
   before CSS loads. */
export const viewport = {
  themeColor: "#0a0812",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        {/* Favicon through the image optimizer at 64px: the raw
            /israr7.png is a 1000x1000, ~880KB portrait — browsers
            were downloading the whole file for a 16-32px tab icon,
            competing with the hero portrait on first load. Same
            image, resized by Next (w=64 is a default imageSize). */}
        <link rel="icon" type="image/png" sizes="64x64" href="/_next/image?url=%2Fisrar7.png&w=64&q=75" />
      </head>
      <body>
        <div aria-hidden="true" className="grain" />
        {/* The story through-line + developer readout live on the home
            page only (see (user)/page.jsx), and smooth scroll lives in
            the (user) layout: mounted here, GSAP + Lenis shipped to
            every route — admin included, where the panel scrolls its
            own inner container and neither library is ever used. */}
        {children}
      </body>
    </html>
  );
}
