import Link from "next/link";
import CursorEffect from "../components/CursorEffect/CursorEffect";
import DarkModeToggle from "../components/DarkMode/DarkMode";
import FooterV2 from "../components/Footer/FooterV2";
import { portfolioProfile } from "../data/portfolio";

/**
 * No sidebar. The old 350px sidebar grid squeezed every section and its
 * inner `h-screen overflow-y-auto` scroll container fought Lenis and
 * ScrollTrigger, which expect the document itself to scroll. Full width,
 * normal document scroll, one minimal top bar: name + contact.
 */
export default function UserLayout({ children }) {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[8vw] py-5 mix-blend-difference">
        <Link href="/" className="font-mono text-sm tracking-[0.25em] text-white">
          {portfolioProfile.name.toUpperCase()}
        </Link>
        <Link
          href="/contact"
          className="font-mono text-sm tracking-[0.25em] text-white transition-opacity hover:opacity-60"
        >
          CONTACT
        </Link>
      </header>

      <main id="main" className="relative z-10 w-full">
        {children}
        <FooterV2 />
      </main>

      <DarkModeToggle />
      <CursorEffect />
    </>
  );
}
