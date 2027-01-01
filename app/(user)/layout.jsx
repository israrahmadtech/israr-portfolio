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
      {/* Keyboard users skip the fixed header straight to the story.
          Its focused position pays back the safe-area insets like
          the header/gutter do (viewport-fit: cover): at a flat
          1rem/1rem it rested under the landscape notch (left inset
          ~47px) and inside the portrait status-bar band, so the
          one cue keyboard users get could be partly obscured on
          exactly the phones the insets exist for. Zero-inset
          screens keep the same 1rem offset. */}
      {/* Type is the shared action voice, not ad-hoc mono: it was
          the last tracked spot off the token system (text-xs at
          1rem leading, .2em tracking — neither label .25em nor
          action .3em), so the one cue keyboard users get spoke a
          fourth mono dialect and never tightened on phones like
          every other voice. Same .75rem size; leading 1.45 and
          the action tracking (phones .22em via the token) now
          match See the work / Visit site. Left padding carries
          the tracking unit that trails the last glyph, so the
          words rest centred in the pill instead of half a unit
          left (same cancel as the strand labels). */}
      <a
        href="#main"
        className="story-action sr-only focus:not-sr-only focus:fixed focus:left-[calc(1rem_+_env(safe-area-inset-left))] focus:top-[calc(1rem_+_env(safe-area-inset-top))] focus:z-[70] focus:bg-[var(--story-accent-deep)] focus:py-2 focus:pl-[calc(1rem_+_var(--story-action-tracking))] focus:pr-4 focus:text-white"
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
        {/* Type in rem, not px (same 10/11px at the default root):
            the mono voices and panel data already moved to rem so a
            reader who raises their browser font size gets larger
            labels; the header was the last px type on the landing,
            so the one bar every visitor reads stayed 10px while
            everything under it grew. */}
        <div className="flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-[0.18em] text-[#ede9f7] sm:text-[0.6875rem] sm:tracking-[0.3em]">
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
