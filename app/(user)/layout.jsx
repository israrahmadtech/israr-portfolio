import Link from "next/link";
import FooterV2 from "../components/Footer/FooterV2";
import SmoothScroll from "../components/scrolly/SmoothScroll";
import { portfolioProfile } from "../data/portfolio";

/**
 * No sidebar, no theme toggle, no cursor glow. One quiet header with a
 * gradient backdrop so scrolling type passes under it cleanly instead
 * of colliding with it.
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
          scroll frame; the ink gradient alone keeps type readable.
          Nav stays complete on phones (tighter tracking/gaps below sm)
          instead of hiding Work/About; py-2 gives real tap targets
          while pt/pb shrink so total header height is unchanged. */}
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#0a0812]/92 via-[#0a0812]/60 to-transparent px-[var(--story-gutter)] pb-6 pt-3">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#ede9f7] sm:text-[11px] sm:tracking-[0.3em]">
          <Link href="/" className="py-2 transition-opacity hover:opacity-60">
            {portfolioProfile.name}
            <span className="text-[var(--story-accent)]">.</span>
          </Link>
          <nav aria-label="Primary" className="story-flush-end flex items-center gap-4 [--story-tracking-current:0.18em] sm:gap-8 sm:[--story-tracking-current:0.3em]">
            <Link href="/projects" className="py-2 transition-opacity hover:opacity-60">
              Work
            </Link>
            <Link href="/about" className="py-2 transition-opacity hover:opacity-60">
              About
            </Link>
            <Link href="/contact" className="py-2 transition-opacity hover:opacity-60">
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
