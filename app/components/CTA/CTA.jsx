"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socialLinks } from "../../data/portfolio";

/**
 * Act 4 — Finale, a closing scene (no pin, ~112vh).
 * A giant outlined HELLO crosses behind while the headline lines
 * swing in from opposite sides, grow, and separate; the email —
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

// Headline letters, split so the finale type can ride the same
// staggered wave as HELLO behind it (round 104). The heading
// carries an aria-label with the full sentence, so screen
// readers hear words, not spelled-out letters.
const HeadLetters = ({ text }) =>
  text.split("").map((letter, index) => (
    <span key={index} className="cta-head-letter inline-block">
      {letter === " " ? "\u00A0" : letter}
    </span>
  ));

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
      // HELLO, headline, email letters, underline comet and
      // meta drift a frame apart and their shared compose
      // moments were only approximately shared. Every tween
      // now lives on one timeline with explicit 0-1 positions;
      // timings below are unchanged from the separate clocks.
      // invalidateOnRefresh on the master keeps the underline
      // comet travel exact after resize.
      const underline = rootRef.current.querySelector(".cta-underline");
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

      // Giant outlined HELLO crosses the whole finale behind type.
      tl.fromTo(".cta-bg-word",
        { xPercent: 2, opacity: 0.32 },
        { xPercent: -24, opacity: 0.32, duration: 1 }, 0);
      // Its letters ride a staggered wave into the composed word
      // at mid-pass, then ripple out inverted on exit. Tween
      // sizes include the stagger: 0.27 + 0.18 composes at 0.45,
      // 0.45 + 0.37 + 0.18 ends the exit exactly at 1.
      tl.fromTo(".cta-bg-letter",
          {
            yPercent: (index) => (index % 2 === 0 ? -12 : 12),
            rotate: (index) => (index % 2 === 0 ? -3 : 3),
          },
          { yPercent: 0, rotate: 0, duration: 0.27, stagger: { amount: 0.18 } }, 0)
        .to(".cta-bg-letter",
          {
            yPercent: (index) => (index % 2 === 0 ? 12 : -12),
            rotate: (index) => (index % 2 === 0 ? 3 : -3),
            duration: 0.37,
            stagger: { amount: 0.18 },
          }, 0.45);
      // HELLO resolves outline-to-solid on the exact wave timing:
      // each letter fills as it lands composed at 0.45, then
      // drains to a tint as the word ripples out. The fill rides
      // inside the word's own 0.32 opacity (peak effective
      // ~0.27), a glowing backdrop, never a solid block.
      tl.fromTo(".cta-bg-letter-fill",
          { opacity: 0 },
          { opacity: 0.85, duration: 0.27, stagger: { amount: 0.18 } }, 0)
        .to(".cta-bg-letter-fill",
          { opacity: 0.3, duration: 0.37, stagger: { amount: 0.18 } }, 0.45);

      // Headline builds over the runway: lines swing in rotated
      // from opposite sides, settle, then separate and grow.
      tl.fromTo(".cta-line-a",
          { x: "-5vw", yPercent: 16, rotate: -2, opacity: 0.3 },
          { x: "0vw", yPercent: 0, rotate: 0, opacity: 1, duration: 0.45 }, 0)
        .fromTo(".cta-line-b",
          { x: "6vw", yPercent: -12, rotate: 1.5, opacity: 0.3 },
          { x: "0vw", yPercent: 0, rotate: 0, opacity: 1, duration: 0.45 }, 0)
        .to(".cta-line-a", { x: "2vw", yPercent: -8, rotate: 0.5, opacity: 1, duration: 0.55 }, 0.45)
        .to(".cta-line-b", { x: "-2.5vw", yPercent: 9, rotate: -0.5, opacity: 1, duration: 0.55 }, 0.45)
        .fromTo(".cta-headline",
          { scale: 0.96, transformOrigin: "left center" },
          { scale: 1.02, duration: 1 }, 0);
      // "idea" grows out of the line as the scene resolves.
      tl.fromTo(".cta-idea",
        { scale: 0.92, rotate: -2, transformOrigin: "left bottom" },
        { scale: 1.06, rotate: 0, duration: 1 }, 0);
      // The headline letters ride a staggered wave into the
      // composed lines at 0.45 (0.27 + 0.18 stagger, same
      // sizing as HELLO), then ripple out gentler on exit
      // (0.37 + 0.18 ends at 1) — gentler because max scroll
      // only reaches ~0.73 of this pass, so at the page bottom
      // the letters rest within ~3% of composed, fully
      // readable, never mid-scatter. Scrolling up reverses.
      tl.fromTo(".cta-head-letter",
          {
            yPercent: (index) => (index % 2 === 0 ? -10 : 10),
            rotate: (index) => (index % 2 === 0 ? -2.5 : 2.5),
          },
          { yPercent: 0, rotate: 0, duration: 0.27, stagger: { amount: 0.18 } }, 0)
        .to(".cta-head-letter",
          {
            yPercent: (index) => (index % 2 === 0 ? 6 : -6),
            rotate: (index) => (index % 2 === 0 ? 1.5 : -1.5),
            duration: 0.37,
            stagger: { amount: 0.18 },
          }, 0.45);

      // Eyebrow arrives, then keeps travelling.
      tl.fromTo(".cta-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.2 }, 0)
        .to(".cta-eyebrow", { x: "3vw", duration: 0.8 }, 0.2);

      // Email travels in and keeps moving.
      tl.fromTo(".cta-email",
          { x: "-4vw", y: 44, scale: 0.97, opacity: 0.35 },
          { x: "0vw", y: 0, scale: 1, opacity: 1, duration: 0.5 }, 0)
        .to(".cta-email", { x: "2vw", y: -26, scale: 1.01, opacity: 1, duration: 0.5 }, 0.5);
      // The address assembles letter by letter, keyed
      // 0.18 -> 0.52: it enters at pass ~0.32 desktop / ~0.26
      // mobile and centres at ~0.55 / ~0.52, landing
      // full-opacity as it centres and holding to max scroll
      // (~0.73 / ~0.67). Scrolling up un-types it in reverse.
      tl.fromTo(".cta-email-letter",
        {
          yPercent: (index) => (index % 2 === 0 ? 34 : -34),
          rotate: (index) => (index % 2 === 0 ? 5 : -5),
          opacity: 0,
        },
        { yPercent: 0, rotate: 0, opacity: 1, duration: 0.2, stagger: { amount: 0.14 } },
        0.18);
      // Underline draws 0.38 -> 0.62, full while the email is
      // mid-viewport on both widths; a comet head rides its
      // draw tip, travel = underline width so it lands exactly
      // on the tip and fades there. Scrolling up rewinds it.
      tl.fromTo(".cta-underline", { scaleX: 0 }, { scaleX: 1, duration: 0.24 }, 0.38)
        .fromTo(".cta-underline-comet",
          { x: 0, opacity: 0 },
          { opacity: 1, duration: 0.04 }, 0.38)
        .to(".cta-underline-comet",
          { x: () => underline.offsetWidth, duration: 0.24 }, 0.38)
        .to(".cta-underline-comet", { opacity: 0, duration: 0.04 }, 0.58);

      // Glow peaks behind the email, dissolves into the footer.
      tl.fromTo(".cta-glow", { opacity: 0.08, scale: 0.7 }, { opacity: 0.6, scale: 1.15, duration: 0.5 }, 0)
        .to(".cta-glow", { opacity: 0.2, scale: 1.4, duration: 0.5 }, 0.5);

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
    <section ref={rootRef} id="finale" aria-labelledby="finale-heading" className="relative z-10 flex min-h-[98svh] w-full flex-col justify-center overflow-hidden px-[var(--story-gutter)] py-[var(--story-section-y)] md:min-h-[112vh]">
      <p
        aria-hidden="true"
        className="cta-bg-word story-display text-outline pointer-events-none absolute left-0 top-[4%] whitespace-nowrap font-display text-[19vw] font-black uppercase leading-none opacity-30"
      >
        {"Hello".split("").map((letter, index) => (
          <span key={index} className="cta-bg-letter relative inline-block">
            {letter}
            <span
              aria-hidden="true"
              className="cta-bg-letter-fill absolute left-0 top-0 opacity-0"
              style={{ color: "var(--story-accent-soft)", WebkitTextStrokeWidth: 0 }}
            >
              {letter}
            </span>
          </span>
        ))}
      </p>
      <div
        aria-hidden="true"
        className="cta-glow pointer-events-none absolute -right-[15vw] top-1/3 h-[55vw] w-[55vw] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, var(--story-accent-dim) 0%, transparent 65%)" }}
      />
      <p className="cta-eyebrow story-eyebrow relative text-[#ede9f7]/70">
        <span className="text-[var(--story-accent)]">04</span> — Next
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
        <span aria-hidden="true" className="cta-line-a block whitespace-nowrap"><HeadLetters text="Have an" /></span>
        <span aria-hidden="true" className="cta-line-b block whitespace-nowrap pl-[12vw]">
          <span className="cta-idea story-serif story-serif-accent inline-block text-[var(--story-accent)]">idea</span><HeadLetters text=" in mind?" />
        </span>
      </h2>

      {/* py-2 with margins pulled back by the same 0.5rem:
          the tap target grows 16px (mobile email was ~39px
          tall) while the composed layout does not move; the
          underline comet bottom is re-registered for the
          padding box (5.5px = underline centre). */}
      <a
        href={socialLinks.email}
        aria-label={`Email ${email}`}
        className="cta-email story-display group relative block w-fit py-2 max-w-full break-all font-display font-extrabold leading-none text-[#ede9f7] transition-colors hover:text-[var(--story-accent)] focus-visible:text-[var(--story-accent)]"
        style={{ marginTop: "calc(8svh - 0.5rem)", marginBottom: "-0.5rem" }}
      >
        <span aria-hidden="true">
          {email.split("").map((letter, index) => (
            <span key={index} className="cta-email-letter inline-block">
              {letter}
            </span>
          ))}
        </span>
        <span className="cta-underline mt-3 block h-[3px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)]" />
        <span aria-hidden="true" className="cta-underline-comet pointer-events-none absolute bottom-[5.5px] left-0 -ml-1 h-2 w-2 opacity-0">
          <span className="absolute -inset-[6px] rounded-full bg-[var(--story-accent-dim)]" />
          <span className="absolute inset-0 rounded-full bg-[var(--story-accent)]" />
        </span>
      </a>

      <div className="cta-meta story-label relative mt-[6svh] flex flex-wrap gap-x-14 gap-y-4 text-[#ede9f7]/75">
        <p className="cta-meta-item">
          <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
          Open to work
        </p>
        <p className="cta-meta-item" suppressHydrationWarning>Peshawar — {time} PKT</p>
        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)" className="cta-meta-item -my-3 py-3 text-[#ede9f7] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
