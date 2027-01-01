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
    // Round 265: the lg condition rides along so crossing the
    // breakpoint rebuilds the scene — the links stagger below is
    // keyed to the visual row order, which flips at lg (see the
    // orderedLinks note). Reduced-motion still gates the build.
    mm.add(
      {
        isLg: "(min-width: 1024px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions.motion) return;
      const ctx = gsap.context(() => {
        // One scrub clock for the whole footer (round 96): the
        // name, links, letter fill and closing rule previously ran
        // four separate ScrollTriggers on the identical pass, so
        // separate scrub smoothing could let them drift a frame
        // apart and the fill/rule shared completion at 0.97 was
        // only approximately shared. Every tween now lives on one
        // timeline with explicit 0-1 positions; timings below are
        // unchanged from the separate clocks. invalidateOnRefresh
        // keeps positions exact after resize. Round 273:
        // scrub 0.5, the through-line's clock (was 0.8), so
        // the name fill/rule complete with the orb at max
        // scroll instead of trailing it half-composed.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5,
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
        // Round 265: stagger in VISUAL reading order, not DOM
        // order. Below lg the row reorders (copyright + Back to
        // top on the first row, social nav under them), but the
        // DOM keeps Back to top last — so it composed last
        // (0.30 -> 0.48) while the row beneath it filled in
        // first, leaving the top-right corner empty on a
        // half-finished screen. Below lg Back to top takes its
        // visual second slot; at lg the DOM order already is
        // the visual order and nothing changes. Same 7 items,
        // same 0.05 stagger, last item still lands at 0.48.
        const linkItems = gsap.utils.toArray(
          ".footer-link-item",
          rootRef.current
        );
        const orderedLinks = context.conditions.isLg
          ? linkItems
          : [linkItems[0], linkItems[linkItems.length - 1], ...linkItems.slice(1, -1)];
        tl.fromTo(
          orderedLinks,
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.18, stagger: 0.05 },
          0
        );
        // The outlined name fills with violet letter by letter as
        // the page reaches its end — the story's last resolve.
        // Solid copies sit exactly over the outline glyphs, so
        // each letter lands registered on its outline. Fill runs
        // 0.60 -> 0.88 of the pass (10 glyphs, 0.02 stagger +
        // 0.10 duration) and holds composed to max scroll.
        // Round 305: it used to start at 0.50, but on phones the
        // name's top only crosses the fold at ~0.59 of the pass
        // (footer ~216px, name top 128px into it, 390x844), so
        // the first letters filled below the fold unseen and the
        // resolve read as already half-done when the name
        // arrived. Starting at 0.60 the first letter fills as
        // the name enters on mobile and with ~91px of glyph
        // showing on desktop; ending at 0.88 the whole name is
        // inside the viewport on both (desktop name bottom
        // crosses the fold at ~0.81, mobile ~0.74).
        // Round 297: the space between the names is not a fill
        // target — it used to take a stagger slot, so the fill
        // paused invisibly mid-name and "Ahmad" started a beat
        // late for no visible reason.
        // scrolling up drains it letter by letter in reverse.
        tl.fromTo(
          ".footer-name-fill",
          { opacity: 0 },
          { opacity: 0.95, stagger: 0.02, duration: 0.1 },
          0.6
        );
        // The story's closing line: a violet gradient rule draws
        // itself over the footer's top border as the page ends.
        // Round 185: it completes WITH the name fill (0.88 since
        // round 305),
        // as its comment always claimed — keyed 0.10 -> 0.97 it
        // kept drawing for a fifth of the pass after the name had
        // already resolved, so the final screen never rested
        // composed until max scroll. Keyed 0.10 -> 0.88 (pass
        // distance = footer height, so at 0.10 the border is
        // already ~42px desktop / ~29px mobile above the
        // viewport's bottom edge and the draw is watched, not
        // missed below the fold; at 0.88 the border rests
        // ~696px desktop / ~654px mobile, fully on screen).
        // Rule and fill land together, then hold composed to max
        // scroll. Scrolling up undraws it exactly.
        tl.fromTo(".footer-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.78 }, 0.1);
        // Round 169: pad to a full 1.0 (same fix as the finale) so
        // timeline time equals pass progress exactly instead of
        // stretching the timeline over the whole pass. The pad is
        // the composed dwell after rule + fill land at 0.88.
        tl.to({}, { duration: 0.12 }, 0.88);
      }, rootRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative w-full overflow-hidden border-t border-[#ede9f7]/12 px-[var(--story-gutter)] pb-[calc(3.5rem_+_env(safe-area-inset-bottom))] pt-10">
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
      {/* Round 281: column gap is 12px below lg, not 24px. The
          first row (copyright 18 glyphs + Back to top 13 glyphs
          at the label voice's 8.58px advance, flush-end cancel
          applied) needs ~264px of type; with a 24px gap that is
          ~288px, wider than the 282px content box on a 320px
          phone, so Back to top wrapped onto its own row and the
          footer grew a row taller on the final screen. At 12px
          the row is ~276px and fits with slack for fallback
          ©/↑ glyphs. justify-between distributes any extra
          space, so wider phones render identically; the 24px
          row gap and the lg authored row are unchanged.
          Round 308: below ~340px even that row outgrows the
          content box (276px of type+gap vs 246px at 280px fold
          width, 264px at 300px), so Back to top still wrapped
          and the footer grew a row on exactly the narrowest
          screens; .footer-meta tightens in global.css there. */}
      <div className="footer-meta story-label flex flex-wrap items-center justify-between gap-x-3 gap-y-6 text-[#ede9f7]/75 lg:gap-x-6">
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
            {/* Round 297: no fill copy for the space — nothing
                to fill, and it must not take a stagger slot
                (see the timeline note above). */}
            {letter !== " " && (
              <span className="footer-name-fill absolute left-0 top-0 text-[var(--story-accent-soft)] opacity-0">
                {letter}
              </span>
            )}
          </span>
        ))}
      </p>
    </footer>
  );
}
