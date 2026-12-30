import Link from "next/link";
import FooterV2 from "../components/Footer/FooterV2";
import { portfolioProfile } from "../data/portfolio";

/**
 * No sidebar, no theme toggle, no cursor glow. One quiet header with a
 * gradient backdrop so scrolling type passes under it cleanly instead
 * of colliding with it.
 */
export default function UserLayout({ children }) {
  return (
    <>
      {/* Keyboard users skip the fixed header straight to the story */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-[var(--story-accent-deep)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-white"
      >
        Skip to content
      </a>
      {/* No backdrop-blur: a fixed full-width blur repaints over every
          scroll frame; the ink gradient alone keeps type readable. */}
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#0a0812]/92 via-[#0a0812]/60 to-transparent px-[5vw] pb-8 pt-5">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-[#ede9f7]">
          <Link href="/" className="transition-opacity hover:opacity-60">
            {portfolioProfile.name}
            <span className="text-[var(--story-accent)]">.</span>
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-8">
            <Link href="/projects" className="hidden transition-opacity hover:opacity-60 sm:block">
              Work
            </Link>
            <Link href="/about" className="hidden transition-opacity hover:opacity-60 sm:block">
              About
            </Link>
            <Link href="/contact" className="transition-opacity hover:opacity-60">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main id="main" className="relative z-10 w-full">
        {children}
        <FooterV2 />
      </main>
    </>
  );
}
