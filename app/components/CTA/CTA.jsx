"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socialLinks } from "../../data/portfolio";

/**
 * Act 4 — Finale, a closing scene (no pin, ~112vh).
 * The headline lines swing in from opposite sides and hold
 * composed; the email —
 * the call to action itself — travels in and its underline draws
 * with scroll. Labels only, no prose. All scroll progress, both
 * directions; scrolling up un-builds the finale.
 */
const formatPktTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Karachi",
  }).format(new Date());

export default function CallToAction() {
  const rootRef = useRef(null);
  // Initialised at render, not filled in by an effect: the old
  // empty-string start made the meta row grow by " — HH:MM PKT"
  // after mount, shifting the row (layout shift in the finale).
  // The explicit Asia/Karachi zone makes the server-rendered value
  // correct wherever it renders; a static build's stale minute is
  // corrected on mount at the same 5-glyph tabular width, so the
  // row never moves. suppressHydrationWarning covers the minute
  // rolling over between server render and hydration.
  const [time, setTime] = useState(formatPktTime);

  useEffect(() => {
    const tick = () =>
      setTime((prev) => {
        const next = formatPktTime();
        return next === prev ? prev : next;
      });
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // One scrub clock for the whole finale (round 88): this
      // scene previously ran eleven separate ScrollTriggers on
      // the same pass, so separate scrub smoothing could let
      // headline, email, underline and
      // meta drift a frame apart and their shared compose
      // moments were only approximately shared. Every tween
      // now lives on one timeline with explicit 0-1 positions;
      // timings below are unchanged from the separate clocks.
      // invalidateOnRefresh on the master keeps positions
      // exact after resize.
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Round 145: the giant outlined HELLO backdrop is removed.
      // On desktop its 13vw line box (top 7% of a ~100svh section)
      // crossed the eyebrow and headline line A — outline strokes
      // through the very text the screen exists to read, the same
      // ghost-word competition removed from hero/journey/projects.
      // Headline + email are the finale's one idea; no backdrop.
      // Headline builds over the runway: lines swing in rotated
      // from opposite sides, settle, then separate and grow.
      tl.fromTo(".cta-line-a",
          { x: "-3vw", yPercent: 10, opacity: 0 },
          { x: "0vw", yPercent: 0, opacity: 1, duration: 0.45 }, 0)
        .fromTo(".cta-line-b",
          { x: "3vw", yPercent: -8, opacity: 0 },
          { x: "0vw", yPercent: 0, opacity: 1, duration: 0.45 }, 0)
        // Round 137: no separation after compose. The lines used
        // to drift apart from 0.58, so on the final screen (max
        // pass progress ~0.70 desktop / ~0.66 mobile) the headline
        // rested shifted off its authored alignment while email
        // and meta held still — motion on top of a composed
        // screen. Lines now arrive by 0.45 and hold; the underline/meta arrivals carry the rest of
        // the pass, reversing exactly on scroll up.
        // Round 129: headline scale settles AT 1 by the 0.45
        // compose moment and holds — it used to grow 0.96 -> 1.02
        // across the whole pass, so the type never rested at its
        // authored size. Same for "idea" and the eyebrow, which
        // used to keep drifting 3vw after arriving and ended
        // misaligned with the headline's left edge.
        .fromTo(".cta-headline",
          { scale: 0.97, transformOrigin: "left center" },
          { scale: 1, duration: 0.45 }, 0);
      tl.fromTo(".cta-idea",
        { scale: 0.94, rotate: -2, transformOrigin: "left bottom" },
        { scale: 1, rotate: 0, duration: 0.45 }, 0);
      tl.fromTo(".cta-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.2 }, 0);

      // Email arrives by 0.5 and HOLDS composed to max scroll
      // (round 129): the old exit travel (x 2vw, y -26) meant the
      // call to action itself rested shifted off its authored
      // position on the final screen.
      tl.fromTo(".cta-email",
          { x: "-4vw", y: 44, scale: 0.97, opacity: 0.35 },
          { x: "0vw", y: 0, scale: 1, opacity: 1, duration: 0.5 }, 0);
      // Underline draws 0.38 -> 0.62, full while the email is
      // mid-viewport on both widths. Scrolling up rewinds it.
      tl.fromTo(".cta-underline", { scaleX: 0 }, { scaleX: 1, duration: 0.24 }, 0.38);

      // Round 137: the violet glow behind the email is removed —
      // headline, email and meta are already on this screen; a
      // swelling radial was a competing backdrop (subtract).

      // Meta lines compose in reading order, keyed
      // 0.40 -> 0.64, landing full-opacity mid-viewport and
      // holding to max scroll; scrolling up un-composes them
      // line by line in reverse. autoAlpha, not opacity: the
      // WhatsApp link must leave the keyboard tab order while
      // it is still invisible, not rest focusable off-screen.
      tl.fromTo(".cta-meta-item",
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.12, stagger: 0.06 }, 0.4);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const email = socialLinks.email.replace("mailto:", "");

  return (
    <section ref={rootRef} id="finale" aria-labelledby="finale-heading" className="relative z-10 flex min-h-[92svh] w-full flex-col justify-center overflow-hidden px-[var(--story-gutter)] py-[var(--story-section-y)] md:min-h-[100svh]">
      <p className="cta-eyebrow story-eyebrow relative text-[#ede9f7]/70">
        Contact
      </p>

      {/* Floor is 1.9rem, not 2.3rem: the old floor overrode the
          10vw size below 368px, so line B ("idea in mind?" plus its
          12vw indent, ~6.5em of type) pressed against the content
          edge on 320px phones. Now the vw term scales it down
          there; 390px and above render byte-identical. */}
      {/* Lines are nowrap: letter spans are inline-block, so
          without it a narrow viewport could break a line
          between letters. Widths audited — line B (12vw indent
          + ~6.5em of type) fits the content box at 320px
          (~246px in 282px), 390px (~301px in 343px), 768px
          (~591px in 691px) and 1920px (~1218px in 1728px). */}
      <h2 id="finale-heading" aria-label="Have an idea in mind?" className="cta-headline story-display story-optical story-head-gap relative font-display font-black uppercase leading-[0.88] text-[#ede9f7]" style={{ fontSize: "clamp(1.9rem, 10vw, 9.5rem)" }}>
        <span aria-hidden="true" className="cta-line-a block whitespace-nowrap">Have an</span>
        <span aria-hidden="true" className="cta-line-b block whitespace-nowrap pl-[12vw]">
          <span className="cta-idea story-serif story-serif-accent inline-block text-[var(--story-accent)]">idea</span> in mind?
        </span>
      </h2>

      {/* py-2 with margins pulled back by the same 0.5rem:
          the tap target grows 16px (mobile email was ~39px
          tall) while the composed layout does not move. */}
      <a
        href={socialLinks.email}
        aria-label={`Email ${email}`}
        className="cta-email story-display group relative block w-fit py-2 max-w-full break-all font-display font-extrabold leading-none text-[#ede9f7] transition-colors hover:text-[var(--story-accent)] focus-visible:text-[var(--story-accent)]"
        style={{ marginTop: "calc(8svh - 0.5rem)", marginBottom: "-0.5rem" }}
      >
        <span aria-hidden="true">{email}</span>
        <span className="cta-underline mt-3 block h-[3px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)]" />
      </a>

      <div className="cta-meta story-label relative mt-[6svh] flex flex-wrap items-baseline gap-x-14 gap-y-4 text-[#ede9f7]/75">
        <p className="cta-meta-item">
          <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
          Open to work
        </p>
        <p className="cta-meta-item" suppressHydrationWarning>Peshawar — {time} PKT</p>
        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)" className="cta-meta-item -my-2 py-2 text-[#ede9f7] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
