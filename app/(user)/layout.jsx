import Link from "next/link";
import FooterV2 from "../components/Footer/FooterV2";
import SmoothScroll from "../components/scrolly/SmoothScroll";
import { portfolioProfile } from "../data/portfolio";

/**
 * No sidebar, no theme toggle, no cursor glow. One quiet solid header
 * so scrolling type passes under it cleanly instead of colliding
 * with it.
 */
export default function UserLayout({ children }) {
  return (
    /* Smooth scroll wraps the public site only (it renders children
       unchanged, so DOM/layout are identical); the admin keeps native
       inner-container scrolling and no longer downloads GSAP/Lenis. */
    <SmoothScroll>
      {/* Keyboard users skip the fixed header straight to the story */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-[var(--story-accent-deep)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-white"
      >
        Skip to content
      </a>
      {/* No backdrop-blur: a fixed full-width blur repaints over every
          scroll frame; the solid ink alone keeps type readable. No
          drop shadow either: its 18px offset + 40px blur laid a
          ~58px dimming band under the nav, so every line of content
          scrolled through a half-faded strip before it was fully
          visible — a second separation system on top of the border,
          and a full-width shadow repainting over moving content.
          The border alone separates; content is either under the
          solid nav or fully readable below it.
          Nav stays complete on phones (tighter tracking/gaps below sm)
          instead of hiding Work/About. Link tap targets: py-2 rested
          at ~31px tall on phones (10px type at 1.5 leading + 16px
          padding) — the smallest targets on the page, in the one bar
          every visitor taps. py-[14px] with -my-[6px] grows the hit
          area to ~43px while the margin box (and so header height,
          text position and the 12px header padding the extra 6px
          borrows from) is unchanged; the focus outline still lands
          3px inside the header edges. */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#ede9f7]/8 bg-[#0a0812] px-[var(--story-gutter)] pb-3 pt-[calc(0.75rem_+_env(safe-area-inset-top))]">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#ede9f7] sm:text-[11px] sm:tracking-[0.3em]">
          <Link href="/" className="-my-[6px] py-[14px] transition-opacity hover:opacity-60">
            {portfolioProfile.name}
            <span className="text-[var(--story-accent)]">.</span>
          </Link>
          <nav aria-label="Primary" className="story-flush-end flex items-center gap-4 [--story-tracking-current:0.18em] sm:gap-8 sm:[--story-tracking-current:0.3em]">
            <Link href="/projects" className="-my-[6px] py-[14px] transition-opacity hover:opacity-60">
              Work
            </Link>
            <Link href="/about" className="-my-[6px] py-[14px] transition-opacity hover:opacity-60">
              About
            </Link>
            <Link href="/contact" className="-my-[6px] py-[14px] transition-opacity hover:opacity-60">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* tabIndex -1 so the skip link (and footer back-to-top) move
          keyboard focus here, not just the scroll position; the
          focus-visible outline is suppressed on this huge target —
          the skip link itself is the visible cue. */}
      <main id="main" tabIndex={-1} className="relative z-10 w-full focus-visible:outline-none">
        {children}
        <FooterV2 />
      </main>
    </SmoothScroll>
  );
}
