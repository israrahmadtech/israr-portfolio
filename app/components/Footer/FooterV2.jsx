"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProfile, socialLinks } from "../../data/portfolio";

/**
 * Typographic footer: links row, then the name at monumental scale,
 * fully in view at max scroll. No columns, no description paragraph.
 * The name itself rests at its authored position (round 153); the
 * letter fill below is its one motion.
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
    // Live reduced-motion response, not a one-time mount check:
    // gsap.matchMedia reverts the whole scene (ScrollTriggers +
    // inline styles) the moment the OS setting turns on, and
    // rebuilds it if it turns off — same pattern RolesRail and
    // Strands already use. Static authored layout either way.
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // One scrub clock for the whole footer (round 96): the
        // name, links, letter fill and closing rule previously ran
        // four separate ScrollTriggers on the identical pass, so
        // separate scrub smoothing could let them drift a frame
        // apart and the fill/rule shared completion at 0.97 was
        // only approximately shared. Every tween now lives on one
        // timeline with explicit 0-1 positions; timings below are
        // unchanged from the separate clocks. invalidateOnRefresh
        // keeps positions exact after resize.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        // Round 153: no whole-name rise. The container used to
        // travel yPercent 22 -> 0 while fading 0.24 -> 1 across
        // the whole pass, on top of the letter fill settling
        // yPercent -22 -> 0 — two opposing vertical motions on
        // the same glyphs, and the outline rested half-faded
        // (0.24 x 0.50) through most of the entry. The name now
        // rests authored and readable as it scrolls in; the
        // fill is the one motion, reversing on scroll up.
        // Links compose item by item in reading order instead of
        // the whole row fading as one block: copyright, socials,
        // resume, back-to-top each rise into place scrubbed, all
        // landing full-opacity by mid-pass (0.48) while the row is
        // on screen, then holding to max scroll. Scrolling up
        // un-composes them in reverse. autoAlpha, not opacity:
        // six of the seven items are links, and invisible links
        // must not rest in the keyboard tab order.
        tl.fromTo(
          ".footer-link-item",
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.18, stagger: 0.05 },
          0
        );
        // The outlined name fills with violet letter by letter as
        // the page reaches its end — the story's last resolve.
        // Solid copies sit exactly over the outline glyphs, so
        // each letter lands registered on its outline. Fill runs
        // 0.50 -> 0.78 of the pass (11 letters, 0.02 stagger +
        // 0.08 duration) and holds composed to max scroll;
        // scrolling up drains it letter by letter in reverse.
        tl.fromTo(
          ".footer-name-fill",
          { opacity: 0 },
          { opacity: 0.95, stagger: 0.02, duration: 0.08 },
          0.5
        );
        // The story's closing line: a violet gradient rule draws
        // itself over the footer's top border as the page ends.
        // Round 185: it now completes WITH the name fill at 0.78,
        // as its comment always claimed — keyed 0.10 -> 0.97 it
        // kept drawing for a fifth of the pass after the name had
        // already resolved, so the final screen never rested
        // composed until max scroll. Keyed 0.10 -> 0.78 (pass
        // distance = footer height, so at 0.10 the border is
        // already ~42px desktop / ~29px mobile above the
        // viewport's bottom edge and the draw is watched, not
        // missed below the fold; at 0.78 the border rests
        // ~729px desktop / ~665px mobile, fully on screen).
        // Rule and fill land together, then hold composed to max
        // scroll. Scrolling up undraws it exactly.
        tl.fromTo(".footer-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.68 }, 0.1);
        // Round 169: pad to a full 1.0 (same fix as the finale) so
        // timeline time equals pass progress exactly instead of
        // stretching the timeline over the whole pass. The pad is
        // the composed dwell after rule + fill land at 0.78.
        tl.to({}, { duration: 0.22 }, 0.78);
      }, rootRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative w-full overflow-hidden border-t border-[#ede9f7]/12 px-[var(--story-gutter)] pb-[calc(2rem_+_env(safe-area-inset-bottom))] pt-10">
      {/* Closing rule over the top border. Static full line
          under reduced-motion/no-JS; with motion it draws with
          scroll (see timeline above). */}
      <span aria-hidden="true" className="footer-rule pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)] opacity-80" />
      {/* Round 209: footer links py-[14px] with -my-[6px] —
          hit area ~44px instead of ~36px, margin box (and so
          row height, text position, footer height) unchanged;
          extra 4px each side borrows from the row gaps. */}
      {/* Below lg the row cannot hold copyright + socials + back-to-top
          on one line (825px of labels at 844px wide, 447px of nav alone
          at 390px), so plain wrapping stranded Back to top alone on a
          left-aligned third row and stacked three rows on phones.
          Order it instead: copyright and Back to top share the first
          row (flush left/right), the social nav takes its own full
          row under them. Same labels, one row shorter on phones, and
          the final screen gains that height back. lg restores the
          single authored row exactly. */}
      <div className="story-label flex flex-wrap items-center justify-between gap-6 text-[#ede9f7]/75">
        <p className="footer-link-item">© {new Date().getFullYear()} {portfolioProfile.name}</p>
        <nav aria-label="Social and resume" className="order-3 flex w-full flex-wrap gap-x-7 gap-y-1 lg:order-none lg:w-auto">
          {socials.map((social) => {
            const isMail = social.href.startsWith("mailto:");
            return (
              <a
                key={social.label}
                href={social.href}
                {...(isMail ? {} : { target: "_blank", rel: "noreferrer" })}
                aria-label={isMail ? social.label : `${social.label} (opens in a new tab)`}
                className="footer-link-item -my-[6px] py-[14px] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]"
              >
                {/* Round 193: the ↗ marks "opens elsewhere" and
                    only the external socials earn it. Email is a
                    mailto (same tab, no new window — its
                    aria-label already says so), yet it carried
                    the arrow like GitHub/LinkedIn/WhatsApp,
                    promising a new tab that never opens. Resume
                    (internal) already rests arrow-free. */}
                {social.label}
                {!isMail && (
                  <>
                    {" "}
                    <span aria-hidden="true">↗</span>
                  </>
                )}
              </a>
            );
          })}
          <Link href="/resume" className="footer-link-item -my-[6px] py-[14px] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
            Resume
          </Link>
        </nav>
        <a href="#main" className="footer-link-item story-flush-end order-2 -my-[6px] ml-auto py-[14px] lg:order-none lg:ml-0 transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>

      {/* Round 233: the monumental name reads portfolioProfile.name,
          the same source as the copyright line above — it was a
          hard-coded copy, so a profile rename would have left the
          giant name stale while the copyright updated. */}
      <p
        aria-hidden="true"
        className="footer-name story-display story-center-display pointer-events-none mt-8 whitespace-nowrap text-center font-display font-black uppercase leading-[0.85]"
        style={{ fontSize: "9.5vw" }}
      >
        {portfolioProfile.name.split("").map((letter, index) => (
          <span key={index} className="relative inline-block">
            <span className="text-outline opacity-40">{letter === " " ? "\u00A0" : letter}</span>
            <span className="footer-name-fill absolute left-0 top-0 text-[var(--story-accent-soft)] opacity-0">
              {letter === " " ? "\u00A0" : letter}
            </span>
          </span>
        ))}
      </p>
    </footer>
  );
}
