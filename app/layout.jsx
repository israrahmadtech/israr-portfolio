import { Archivo, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./global.css";
import { portfolioProfile } from "./data/portfolio";

/**
 * Typography system: Archivo (monumental display), Instrument Serif
 * italic (the human accent word), JetBrains Mono (data/metadata).
 * The site commits to dark — no theme toggle competing with the work.
 */
/* 600 is loaded because font-semibold is authored in 42 places
   across the public pages (section headings, badges, buttons,
   project cards): without a 600 face the browser's font matching
   for a desired 600 checks heavier weights first, so every one of
   those spots silently rendered at 700 — semibold and bold were
   the same weight, and the heading/button hierarchy the classes
   describe never existed. The landing uses no semibold (500 body,
   700 pills, 800/900 display), so its composition is unchanged;
   public-page semibold now renders at its authored weight and
   only gets marginally narrower, never wider. */
const display = Archivo({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], variable: "--font-display" });
/* Only the faces the site actually renders: serif is always the italic
   accent voice (.story-serif), mono always weight 400 (eyebrow/label/
   action voices + header/readout). The serif normal and mono 500 files
   were preloaded on every page and never used — dropped, zero visual
   change, two fewer font downloads competing with the hero portrait. */
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono" });

/* Title template: every route used to inherit the home title, so
   tab/ history / screen-reader page announcements named About,
   Projects, Contact etc. as the home page (WCAG 2.4.2 Page Titled).
   Home keeps the default; child pages supply only their own name. */
export const metadata = {
  title: {
    default: `${portfolioProfile.name} — ${portfolioProfile.role}`,
    template: `%s — ${portfolioProfile.name}`,
  },
  description: portfolioProfile.footerDescription,
};

/* Browser chrome matches the committed dark ink (--story-ink) instead
   of the default light bar flashing above a near-black page on mobile;
   colorScheme dark also stops form controls/scrollbars rendering light
   before CSS loads. */
export const viewport = {
  themeColor: "#0a0812",
  colorScheme: "dark",
  // Full-bleed under the notch / home indicator instead of the
  // browser reserving bars around the ink page. The safe-area
  // insets this exposes are paid back where content could collide:
  // header top padding, the gutter token, hero/footer bottom
  // padding and scroll-padding-top (global.css). Devices without
  // insets report 0 and render byte-identical.
  viewportFit: "cover",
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
        {/* No fixed film-grain overlay: a full-viewport noise layer
            sat above the header (z-60) compositing on every scroll
            frame and muddying type; the ink + atmosphere is the
            texture now. Subtract, don't add. */}
        {/* Smooth scroll lives in the (user) layout only: mounted
            here, GSAP + Lenis shipped to every route — admin
            included, where the panel scrolls its own inner
            container and neither library is ever used. No global
            through-line either: the motif is scene-local only. */}
        {children}
      </body>
    </html>
  );
}
