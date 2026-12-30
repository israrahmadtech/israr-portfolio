"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProfile, socialLinks } from "../../data/portfolio";

/**
 * Typographic footer: links row, then the name at monumental scale,
 * fully in view at max scroll. No columns, no description paragraph.
 * The name rises into its resting place as the page reaches
 * the bottom — scrubbed, so scrolling back up sinks it again.
 */
export default function FooterV2() {
  const rootRef = useRef(null);
  const socials = [
    { label: "GitHub", href: socialLinks.github },
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "WhatsApp", href: socialLinks.whatsapp },
    { label: "Email", href: socialLinks.email },
  ];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const pass = () => ({ trigger: rootRef.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 });
      // The name rises, travels sideways against the scroll, and
      // settles from a slight overscale — the text is wider than its
      // box on every viewport, so the sideways travel only changes
      // which side crops more; no edge is ever exposed.
      gsap.fromTo(
        ".footer-name",
        { yPercent: 34, xPercent: 2, scale: 1.06, rotate: 0.8, opacity: 0.12, transformOrigin: "50% 100%" },
        { yPercent: 0, xPercent: -2, scale: 1, rotate: 0, opacity: 0.5, ease: "none", scrollTrigger: pass() }
      );
      gsap.fromTo(
        ".footer-links",
        { y: 32, opacity: 0.4 },
        { y: 0, opacity: 1, ease: "none", scrollTrigger: pass() }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative w-full overflow-hidden border-t border-[#ede9f7]/12 px-[var(--story-gutter)] pb-10 pt-14">
      <div className="footer-links flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/75">
        <p>© {new Date().getFullYear()} {portfolioProfile.name}</p>
        <nav className="flex flex-wrap gap-x-7 gap-y-1">
          {socials.map((social) => {
            const isMail = social.href.startsWith("mailto:");
            return (
              <a
                key={social.label}
                href={social.href}
                {...(isMail ? {} : { target: "_blank", rel: "noreferrer" })}
                className="py-2 transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]"
              >
                {social.label} ↗
              </a>
            );
          })}
          <Link href="/resume" className="py-2 transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
            Resume
          </Link>
        </nav>
        <a href="#hero" className="py-2 transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          Back to top ↑
        </a>
      </div>

      <p
        aria-hidden="true"
        className="footer-name text-outline pointer-events-none mt-10 whitespace-nowrap text-center font-display font-black uppercase leading-[0.85] opacity-50"
        style={{ fontSize: "13.5vw" }}
      >
        Israr Ahmad
      </p>
    </footer>
  );
}
