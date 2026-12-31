"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 1 — Who I am, an opening scene (no pin, first viewport + ~72svh runway).
 * First viewport: monumental name + portrait. As scroll develops the
 * scene, the name letters scatter apart, the portrait travels down
 * into the runway, a giant outlined DEVELOPER crosses behind, three
 * one-word beats — FAST / CLEAN / ALIVE — travel through, and a
 * violet journey thread draws itself through the beats, node by
 * node, exiting into the marquee (Act 2's journey starts here).
 * Every motion is scroll progress, both directions; scroll up
 * reassembles the hero exactly. Text is labels and beats only.
 */
const BEATS = [
  { word: "Fast.", className: "left-[var(--story-gutter)] top-[10%]", serif: false },
  { word: "clean,", className: "right-[8vw] top-[42%] story-serif text-[var(--story-accent)]", serif: true },
  { word: "alive.", className: "left-[14vw] top-[72%]", serif: false },
];

// Thread nodes sit at each beat's composed centre (desktop/mobile
// compromise in the 1600x720 runway space) so the drawn line reaches
// a word exactly as that word peaks mid-viewport.
const THREAD_NODES = [
  { cx: 400, cy: 135 },
  { cx: 1200, cy: 360 },
  { cx: 592, cy: 576 },
];
const THREAD_PATH =
  "M60 70 C220 30 320 90 400 135 C620 260 900 250 1200 360 C980 470 760 500 592 576 C820 660 1220 640 1540 680";

function Letters({ text, className }) {
  return text.split("").map((ch, i) => (
    <span key={i} aria-hidden="true" className={`${className} inline-block`}>
      {ch}
    </span>
  ));
}

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Comet head for the portrait arch (below): a proxy fraction
      // follows the arch draw exactly, positioned from the live
      // path and mapped through the portrait box. HTML, like the
      // thread nodes, so the non-uniform SVG scale cannot squash
      // it on mobile. Defined before the exit timeline so a
      // ScrollTrigger refresh (resize/font load) can re-place it
      // at the current fraction instead of leaving it stale.
      const archPath = rootRef.current.querySelector(".hero-portrait-arch-core");
      const portraitWrap = rootRef.current.querySelector(".hero-portrait-wrap");
      const archHead = { f: 0 };
      // Cached measurements: the arch path never morphs and the
      // portrait box only changes on resize, so reading
      // getTotalLength/offsetWidth on every scrub tick was a layout
      // read after GSAP's transform writes (forced reflow risk).
      // Re-measured on ScrollTrigger refresh via placeArchHead(true).
      const archLen = archPath.getTotalLength();
      let portraitW = portraitWrap.offsetWidth;
      let portraitH = portraitWrap.offsetHeight;
      const placeArchHead = (remeasure) => {
        if (remeasure === true) {
          portraitW = portraitWrap.offsetWidth;
          portraitH = portraitWrap.offsetHeight;
        }
        const pt = archPath.getPointAtLength(archHead.f * archLen);
        gsap.set(".hero-arch-head", {
          x: (pt.x / 100) * portraitW,
          y: (pt.y / 125) * portraitH,
        });
      };
      placeArchHead();

      // Scene 1: the first viewport comes apart as it leaves.
      // Letters scatter on their own vectors, the portrait lags and
      // travels down into the runway, meta dissolves early.
      const exit = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".hero-first", start: "top top", end: "bottom top", scrub: 0.6,
          // The scrubber head's travel is the track's measured width,
          // so it must re-measure when the viewport changes size.
          invalidateOnRefresh: true,
          onRefresh: () => placeArchHead(true),
        },
      });
      // Letter scatter durations include their stagger (0.84 +
      // 4 x 0.04 = 1.00): at duration 1 the stagger stretched the
      // whole exit timeline to 1.16, so every keyed moment landed
      // early against scroll progress — the arch/colour completed
      // at 24% instead of the scrubber tick's 28%, and the scrubber
      // fill/head finished at 86% of the exit pass, then sat still
      // while the scene kept leaving. Now timeline time equals
      // scroll progress exactly, both directions.
      exit
        .to(".hero-letter-1", {
          xPercent: (i) => (i - 2) * 16,
          yPercent: (i) => -18 - i * 9,
          rotate: (i) => (i - 2) * 4,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        .to(".hero-letter-2", {
          xPercent: (i) => (2 - i) * 13,
          yPercent: (i) => 14 + i * 7,
          rotate: (i) => (2 - i) * 3,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        // AHMAD fills violet letter by letter as it scatters: solid
        // copies sit exactly over the outline glyphs and ride the
        // identical scatter tween (same vectors/stagger), so they
        // stay registered while opacity fills in. Fill completes at
        // 44% of the exit pass, while the line is still fully on
        // screen at desktop and mobile sizes (audited); scroll up
        // drains it back to the resting outline. Reduced-motion/
        // no-JS: fill invisible, outline name exactly as before.
        .to(".hero-letter-2-fill", {
          xPercent: (i) => (2 - i) * 13,
          yPercent: (i) => 14 + i * 7,
          rotate: (i) => (2 - i) * 3,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        .to(".hero-letter-2-fill", { opacity: 0.95, stagger: 0.035, duration: 0.26 }, 0.04)
        // ISRAR resolves with it: solid violet copies over the white
        // glyphs ride the identical scatter tween, so the whole name
        // turns violet letter by letter as it comes apart instead of
        // only the outlined half changing. Peak 0.55 over white reads
        // light violet, still fully legible; scroll up drains both
        // lines back to the resting white/outline name.
        .to(".hero-letter-1-fill", {
          xPercent: (i) => (i - 2) * 16,
          yPercent: (i) => -18 - i * 9,
          rotate: (i) => (i - 2) * 4,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        .to(".hero-letter-1-fill", { opacity: 0.55, stagger: 0.035, duration: 0.26 }, 0.04)
        .to(".hero-name", { scale: 1.07, transformOrigin: "left bottom", duration: 1 }, 0)
        // autoAlpha, not opacity: once these have dissolved the
        // "See the work" link inside .hero-bottom must leave the
        // keyboard tab order too, not rest invisible-but-focusable
        // for anyone tabbing from mid-page. Scroll up restores
        // visibility with the fade, exactly in reverse.
        .to(".hero-hello", { autoAlpha: 0, x: -40, duration: 0.35 }, 0)
        .to(".hero-bottom", { autoAlpha: 0, y: 40, duration: 0.35 }, 0)
        .to(".scroll-cue-arrow", { y: 14, opacity: 0, duration: 0.25 }, 0)
        // A violet arch traces the portrait frame as the scene comes
        // apart — the frame draws itself while the name scatters, then
        // travels with the portrait into the runway. Completes by
        // 28% of the exit pass: later than that the portrait has
        // already left the top of the screen on mobile (audited
        // 1920x959 + 390x844); scroll up undraws it exactly.
        .to(".hero-portrait-arch", { opacity: 1, duration: 0.1 }, 0)
        .to(".hero-portrait-arch-path", { strokeDashoffset: 0, duration: 0.28 }, 0)
        // The orb rides the arch draw tip — the same travelling
        // head the thread carries through the beats and the whole
        // page — so Act 1's frame is drawn by the story's orb, not
        // by an invisible hand. The proxy runs the identical
        // 0 -> 0.28 linear beat as the dashoffset, so the head is
        // on the tip at every scroll position; it lands at the
        // arch's bottom-right corner as the frame completes, then
        // fades while the portrait is still on screen (audited
        // 1920x959 + 390x844), and rewinds on scroll up.
        // Reduced-motion/no-JS: hidden, portrait unchanged.
        .to(archHead, { f: 1, duration: 0.28, onUpdate: placeArchHead }, 0)
        .fromTo(".hero-arch-head",
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 0.06 }, 0)
        .to(".hero-arch-head", { opacity: 0, scale: 0.7, duration: 0.08 }, 0.28)
        // The portrait comes alive in colour on the same beat: a
        // colour copy (same file, cached) fades in over the
        // grayscale base by 28% of the exit — opacity only, no
        // filter animation — and scroll up drains it back to grey.
        .to(".hero-portrait-colour", { opacity: 1, duration: 0.28 }, 0)
        // Timeline scrubber along the bottom edge: the exit pass
        // itself drawn as a GSAP timeline — fill scaleX and a
        // travelling head, keyframe tick at 28% where the arch and
        // colour complete. It is the one progress cue mobile gets
        // (the readout chip is desktop-only) and it reverses exactly
        // on scroll up. Reduced-motion/no-JS: empty track, head home.
        .to(".hero-scrub-fill", { scaleX: 1, duration: 1 }, 0)
        .to(".hero-scrub-head", {
          x: () => rootRef.current.querySelector(".hero-scrub-track").offsetWidth,
          duration: 1,
        }, 0);
      // The clean pass hides the corner meta row (display:none), so
      // its dissolve tween would scrub an invisible element every
      // frame. Only build it when the row is actually shown;
      // unhiding it re-enables the motion automatically (same guard
      // as the marquee below and the statement act).
      if (rootRef.current.querySelector(".hero-meta")?.checkVisibility()) {
        exit.to(".hero-meta", { autoAlpha: 0, y: -36, duration: 0.3 }, 0);
      }

      // The portrait is the through-element of Act 1: it leaves the
      // first viewport slowly, travelling deep into the runway while
      // shrinking and turning, then dissolves before the marquee.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
      })
        .to(".hero-portrait-wrap", { yPercent: 58, xPercent: -10, rotate: 2, scale: 0.94, duration: 0.55 }, 0)
        .to(".hero-portrait-img", { scale: 1.16, duration: 0.55 }, 0)
        .to(".hero-portrait-glow", { opacity: 0, scale: 1.35, duration: 0.45 }, 0)
        .to(".hero-portrait-wrap", { opacity: 0, duration: 0.18 }, 0.58);

      // Giant outlined DEVELOPER crosses the runway behind the beats.
      // It was the last giant word still crossing as a flat block:
      // its letters now ride a staggered wave into the composed word
      // at mid-pass and ripple out inverted on exit, filling violet
      // as each letter lands (the outline-to-solid resolve HELLO and
      // the statement rows already carry), then draining to a tint.
      // Tween sizes include the stagger: 0.32 + 0.18 composes at
      // 0.50, 0.50 + 0.32 + 0.18 ends the exit exactly at 1. The
      // fill rides inside the word's own 0.3 opacity (peak effective
      // ~0.26), a backdrop, never a solid block. Scroll up reverses
      // it exactly; reduced-motion/no-JS: outline word static.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".hero-beats", start: "top bottom", end: "bottom top", scrub: 0.7 },
      })
        .fromTo(".hero-bg-word",
          { xPercent: 3, opacity: 0.3 },
          { xPercent: -30, opacity: 0.3, duration: 1 }, 0)
        .fromTo(".hero-bg-letter",
          {
            yPercent: (i) => (i % 2 === 0 ? -12 : 12),
            rotate: (i) => (i % 2 === 0 ? -3 : 3),
          },
          { yPercent: 0, rotate: 0, duration: 0.32, stagger: { amount: 0.18 } }, 0)
        .to(".hero-bg-letter", {
          yPercent: (i) => (i % 2 === 0 ? 12 : -12),
          rotate: (i) => (i % 2 === 0 ? 3 : -3),
          duration: 0.32,
          stagger: { amount: 0.18 },
        }, 0.5)
        .fromTo(".hero-bg-letter-fill",
          { opacity: 0 },
          { opacity: 0.85, duration: 0.32, stagger: { amount: 0.18 } }, 0)
        .to(".hero-bg-letter-fill",
          { opacity: 0.3, duration: 0.32, stagger: { amount: 0.18 } }, 0.5);

      // One-word beats travel through the runway, each peaking as it
      // crosses the middle of the viewport, reversing on scroll up.
      // Letters ride a staggered wave into the composed word at the
      // peak, then ripple out inverted on exit — the word assembles
      // letter by letter instead of sliding as a flat block. Letter
      // tweens (0.34 + 5 x 0.025 stagger = 0.465) finish inside each
      // half of the pass, so the peak timing is unchanged.
      gsap.utils.toArray(".hero-beat").forEach((beat, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const letters = beat.querySelectorAll(".hero-beat-letter");
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: beat, start: "top bottom", end: "bottom top", scrub: 0.6 },
        })
          .fromTo(beat,
            { x: `${-8 * dir}vw`, yPercent: 34, rotate: -2 * dir, opacity: 0.15, scale: 0.94 },
            { x: "0vw", yPercent: 0, rotate: 0, opacity: 1, scale: 1, duration: 0.5 }, 0)
          .fromTo(letters,
            { yPercent: (j) => (j % 2 ? 14 : -14), rotate: (j) => (j % 2 ? 3 : -3) },
            { yPercent: 0, rotate: 0, duration: 0.34, stagger: 0.025 }, 0)
          .to(beat, { x: `${6 * dir}vw`, yPercent: -34, rotate: 1.5 * dir, opacity: 0.2, scale: 1.03, duration: 0.5 }, 0.5)
          .to(letters, {
            yPercent: (j) => (j % 2 ? -14 : 14),
            rotate: (j) => (j % 2 ? -3 : 3),
            duration: 0.34, stagger: 0.025,
          }, 0.5);
      });

      // The journey thread is born here: a violet line draws itself
      // through the beats runway, foreshadowing Act 2's journey scene.
      // Segment timing is keyed to each beat's peak (Fast ~.45,
      // clean ~.61, alive ~.76 of this trigger on desktop and mobile
      // alike), so a node flares as its word composes mid-viewport;
      // the line then exits bottom-right into the marquee. Scrubbed,
      // so scroll up undraws it exactly. Reduced-motion/no-JS keeps
      // the full thread static (no dash set outside this block).
      gsap.set(".hero-thread-draw", { strokeDasharray: 100, strokeDashoffset: 100 });
      const beatsEl = rootRef.current.querySelector(".hero-beats");
      const corePath = rootRef.current.querySelector(".hero-thread-core");
      const head = { f: 0 };
      // Same caching as the arch head: static path, box changes
      // only on resize — re-measured on the thread trigger's
      // refresh, never read per scrub tick.
      const coreLen = corePath.getTotalLength();
      let beatsW = beatsEl.offsetWidth;
      let beatsH = beatsEl.offsetHeight;
      const placeHead = (remeasure) => {
        if (remeasure === true) {
          beatsW = beatsEl.offsetWidth;
          beatsH = beatsEl.offsetHeight;
        }
        const pt = corePath.getPointAtLength(head.f * coreLen);
        gsap.set(".hero-thread-head", {
          x: (pt.x / 1600) * beatsW,
          y: (pt.y / 720) * beatsH,
        });
      };
      placeHead();
      const thread = gsap.timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: {
          trigger: ".hero-beats", start: "top bottom", end: "bottom 30%", scrub: 0.6,
          // The typing caret's travel is the annotation's measured
          // width, so it must re-measure when the viewport changes.
          invalidateOnRefresh: true,
          onRefresh: () => placeHead(true),
        },
      });
      // The code annotation types itself as the runway enters: chars
      // land left to right in a scrubbed stagger (0.05 + 43 x 0.007
      // = 0.35) with a violet caret riding the typing point, so the
      // line reads like code being written into the scene. It
      // completes at 35% of the thread pass, when the annotation is
      // mid-viewport on desktop and mobile alike (audited); the
      // caret then fades and the finished line holds. Scroll up
      // un-types it exactly. Reduced-motion/no-JS: full line static,
      // caret hidden.
      // The clean pass hides the code annotation too (display:none),
      // so its 44 char tweens + caret were scrubbing invisibly on
      // the thread clock (and the caret's measured travel read 0).
      // Only build the typing when the line is actually shown;
      // unhiding it re-enables it with timings unchanged. The
      // thread draw below carries the timeline to 1 either way.
      if (rootRef.current.querySelector(".hero-code")?.checkVisibility()) {
        thread
          .fromTo(".hero-code-char", { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: 0.007, ease: "none" }, 0)
          .fromTo(".hero-code-caret", { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none" }, 0)
          .fromTo(".hero-code-caret",
            { x: 0 },
            {
              duration: 0.35, ease: "none",
              x: () => rootRef.current.querySelector(".hero-code").offsetWidth,
            }, 0)
          .to(".hero-code-caret", { opacity: 0, duration: 0.05, ease: "none" }, 0.35);
      }
      thread
        .to(".hero-thread-draw", { strokeDashoffset: 87, duration: 0.45 }, 0)
        .to(".hero-thread-draw", { strokeDashoffset: 57, duration: 0.16 }, 0.45)
        .to(".hero-thread-draw", { strokeDashoffset: 34, duration: 0.15 }, 0.61)
        .to(".hero-thread-draw", { strokeDashoffset: 0, duration: 0.24 }, 0.76);
      gsap.utils.toArray(".hero-thread-node").forEach((node, i) => {
        const at = [0.45, 0.61, 0.76][i];
        thread
          .fromTo(node, { opacity: 0.25, scale: 0.7 }, { opacity: 1, scale: 1.35, duration: 0.05 }, at - 0.025)
          .to(node, { opacity: 0.9, scale: 1, duration: 0.08 }, at + 0.025);
      });
      gsap.utils.toArray(".hero-thread-halo").forEach((halo, i) => {
        const at = [0.45, 0.61, 0.76][i];
        thread
          .fromTo(halo, { opacity: 0, scale: 0.5 }, { opacity: 0.35, scale: 1.25, duration: 0.05 }, at - 0.025)
          .to(halo, { opacity: 0.14, scale: 1, duration: 0.08 }, at + 0.025);
      });

      // Comet head rides the draw tip: a proxy fraction follows the
      // exact same segments/easing as the dashoffset tweens above
      // (offset 87/57/34/0 = fraction .13/.43/.66/1 drawn), so the
      // head is always on the tip, flaring through each node as its
      // beat peaks and exiting into the marquee. Position comes from
      // getPointAtLength on the live path, mapped through the runway
      // box; the head is HTML (like the nodes) so the non-uniform
      // SVG scale cannot squash it into an ellipse on mobile.
      // Scroll up rewinds it exactly; reduced-motion/no-JS: hidden.
      thread
        .to(head, { f: 0.13, duration: 0.45, onUpdate: placeHead }, 0)
        .to(head, { f: 0.43, duration: 0.16, onUpdate: placeHead }, 0.45)
        .to(head, { f: 0.66, duration: 0.15, onUpdate: placeHead }, 0.61)
        .to(head, { f: 1, duration: 0.24, onUpdate: placeHead }, 0.76)
        .fromTo(".hero-thread-head", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.08 }, 0)
        .to(".hero-thread-head", { opacity: 0, scale: 0.7, duration: 0.1 }, 0.9);

      // The clean pass hides the marquee (display:none) so the
      // thread carries Act 1 into Act 2 alone, but its timeline
      // was still scrubbing 24 words + 24 stars every frame
      // against a zero-height trigger. Only build it when the
      // strip is actually shown; unhiding it re-enables the
      // motion automatically (same guard as the statement act).
      if (rootRef.current.querySelector(".hero-marquee")?.checkVisibility()) {
        // Marquee: scrubbed one full copy, stars turn a full circle.
        // Velocity-reactive skew (desktop only): fast scroll leans the
        // strip, rest settles it — motion still comes only from scroll.
        const skewTo = window.matchMedia("(min-width: 769px)").matches
          ? gsap.quickTo(".marquee-track", "skewX", { duration: 0.35, ease: "power3" })
          : null;
        const marqueeTrigger = {
          trigger: ".hero-marquee", start: "top bottom", end: "bottom top", scrub: 0.6,
          onUpdate: (self) => {
            if (skewTo) skewTo(gsap.utils.clamp(-7, 7, self.getVelocity() / -320));
          },
          // Velocity skew must settle flat at rest: onUpdate stops firing
          // when scrolling stops, so without this the strip could rest
          // leaned at its last velocity value. Scrub-complete (and
          // leaving the trigger either way) eases it back to 0.
          onScrubComplete: () => { if (skewTo) skewTo(0); },
          onLeave: () => { if (skewTo) skewTo(0); },
          onLeaveBack: () => { if (skewTo) skewTo(0); },
        };
        // One scrub clock for the whole strip: track travel, star spin,
        // word wave and the GSAP spotlight previously ran as four
        // separate ScrollTriggers on the same pass, so their scrub
        // smoothing could drift a frame apart (spotlight peaking off
        // the wave's mid-crossing). All tweens now share one timeline
        // with explicit 0-1 positions; timings are unchanged — the
        // wave's old standalone duration+stagger (0.5 + 23 x 0.035 =
        // 1.305, normalised to the pass) is re-expressed as duration
        // 0.383 + stagger 0.0268 so it still ends exactly at 1.00.
        const marquee = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: marqueeTrigger,
        });
        marquee
          .to(".marquee-track", { xPercent: -33.333, duration: 1 }, 0)
          .to(".marquee-star", { rotate: 360, duration: 1 }, 0)
          // Words ride a wave as the strip crosses: alternate words
          // rise and sink with a stagger, so the marquee undulates
          // instead of sliding flat. Scroll up runs it backwards.
          .fromTo(".marquee-word",
            { yPercent: (i) => (i % 2 ? 18 : -18), rotate: (i) => (i % 2 ? 2 : -2) },
            {
              yPercent: (i) => (i % 2 ? -18 : 18),
              rotate: (i) => (i % 2 ? -2 : 2),
              duration: 0.383,
              stagger: { each: 0.0268, from: "start" },
            }, 0)
          // Signature spotlight: GSAP is the craft this page proves,
          // so its marquee word (and star) swells to full violet as
          // the strip crosses mid-viewport, then settles back into
          // the row on exit. Scale/opacity only, layered over the
          // wave tween's yPercent/rotate on the same element.
        marquee
          .fromTo(".marquee-gsap",
            { scale: 0.92, opacity: 0.65 },
            { scale: 1.18, opacity: 1, duration: 0.5 }, 0)
          .to(".marquee-gsap", { scale: 0.92, opacity: 0.65, duration: 0.5 }, 0.5)
          .fromTo(".marquee-gsap-star",
            { scale: 1 },
            { scale: 1.5, duration: 0.5 }, 0)
          .to(".marquee-gsap-star", { scale: 1, duration: 0.5 }, 0.5);
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="hero" aria-labelledby="hero-heading" className="relative z-10 w-full overflow-hidden">
      <div className="hero-first relative flex min-h-svh flex-col px-[var(--story-gutter)] pt-20">
        {/* Corner metadata — labels only */}
        <div className="story-eyebrow hidden items-start justify-between text-[#ede9f7]/75">
          <p className="hero-meta">
            MERN + Next.js
            <br />
            Developer
          </p>
          <p className="hero-meta story-flush-end text-right">
            Peshawar, PK
            <br />
            <span className="text-[#ede9f7]">
              <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
              Open to work
            </span>
          </p>
        </div>

        {/* Portrait fills the upper field, name overlaps it */}
        <div className="hero-portrait-wrap pointer-events-none absolute right-[4vw] top-[11svh] z-0 w-[min(25vw,370px)] max-md:right-[6vw] max-md:top-[13svh] max-md:w-[38vw]">
          <div
            aria-hidden="true"
            className="hero-portrait-glow absolute -inset-[20%] rounded-full"
            style={{ background: "radial-gradient(circle, var(--story-accent-dim) 0%, transparent 65%)" }}
          />
          <div className="hero-portrait relative overflow-hidden rounded-t-[999px] ring-1 ring-[var(--story-accent)]/35">
            <Image
              src="/israr7.png"
              alt="Portrait of Israr Ahmad"
              width={1000}
              height={1000}
              sizes="(max-width: 768px) 38vw, (max-width: 1480px) 25vw, 370px"
              priority
              className="hero-portrait-img aspect-[4/5] w-full object-cover object-top grayscale contrast-[1.05]"
            />
            {/* Colour copy revealed by scroll (see exit timeline).
                Same src/sizes as the base so the browser reuses the
                cached file; shares .hero-portrait-img so the travel
                scale stays registered with the grayscale layer.
                Hidden without JS / under reduced-motion. */}
            <Image
              src="/israr7.png"
              alt=""
              aria-hidden="true"
              width={1000}
              height={1000}
              sizes="(max-width: 768px) 38vw, (max-width: 1480px) 25vw, 370px"
              loading="eager"
              fetchPriority="low"
              className="hero-portrait-img hero-portrait-colour absolute inset-0 aspect-[4/5] h-full w-full object-cover object-top opacity-0 contrast-[1.05]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#2a1650]/55 via-transparent to-[#8e51ff]/15 mix-blend-multiply" />
          </div>
          {/* Arch frame drawn by scroll (see exit timeline). Inset
              2 units in a 100x125 box matching the 4/5 portrait, so
              it clears the ring edge at every width; invisible
              without JS / under reduced-motion, portrait unchanged. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 125"
            preserveAspectRatio="none"
            className="hero-portrait-arch pointer-events-none absolute inset-0 h-full w-full opacity-0"
          >
            <path
              className="hero-portrait-arch-path"
              d="M2 123 L2 50 A48 48 0 0 1 98 50 L98 123"
              pathLength={100}
              fill="none"
              stroke="var(--story-accent)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={100}
              strokeDashoffset={100}
              opacity="0.18"
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="hero-portrait-arch-path hero-portrait-arch-core"
              d="M2 123 L2 50 A48 48 0 0 1 98 50 L98 123"
              pathLength={100}
              fill="none"
              stroke="var(--story-accent-soft)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={100}
              strokeDashoffset={100}
              opacity="0.9"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* Orb head on the arch draw tip (positioned by GSAP
              transform; hidden without JS / under reduced-motion). */}
          <span aria-hidden="true" className="hero-arch-head pointer-events-none absolute left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full opacity-0" style={{ background: "radial-gradient(circle, var(--story-accent) 0%, transparent 70%)" }}>
            <span className="absolute left-1/2 top-1/2 -ml-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full bg-[var(--story-accent-soft)]" />
          </span>
        </div>

        <div className="relative z-10 mt-auto">
          <p className="hero-hello story-serif story-serif-line mb-3 text-[clamp(1.4rem,3vw,2.4rem)] text-[var(--story-accent)]">
            hello, I&apos;m
          </p>
          <h1 id="hero-heading" aria-label="Israr Ahmad" className="hero-name font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-[#ede9f7]">
            <span className="story-optical relative block whitespace-nowrap text-[15vw] max-md:text-[16.5vw]">
              <Letters text="Israr" className="hero-letter-1" />
              {/* Solid violet copies over the white glyphs, filled by
                  scroll with the AHMAD line (see exit timeline);
                  hidden without JS / under reduced-motion. */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 whitespace-nowrap text-[var(--story-accent)]">
                <Letters text="Israr" className="hero-letter-1-fill opacity-0" />
              </span>
            </span>
            <span className="story-optical text-outline relative block whitespace-nowrap pl-[9vw] text-[15vw] max-md:pl-[6vw] max-md:text-[16.5vw]">
              <Letters text="Ahmad" className="hero-letter-2" />
              {/* Solid violet copies over the outline glyphs, filled
                  by scroll (see exit timeline). Same indent/size so
                  registration cannot drift; hidden without JS /
                  under reduced-motion. */}
              <span aria-hidden="true" style={{ WebkitTextStroke: "0px" }} className="pointer-events-none absolute inset-0 whitespace-nowrap pl-[9vw] text-[var(--story-accent-soft)] max-md:pl-[6vw]">
                <Letters text="Ahmad" className="hero-letter-2-fill opacity-0" />
              </span>
            </span>
          </h1>

          <div className="hero-bottom mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-[#ede9f7]/15 pb-6 pt-5">
            <p className="story-serif story-serif-line text-xl text-[#ede9f7]/75 sm:text-2xl">
              Production web apps, alive with motion.
            </p>
            <div className="flex items-center gap-10">
              <Link
                href="/projects"
                className="story-action group py-3 text-[#ede9f7]"
              >
                See the work{" "}
                <span aria-hidden="true" className="inline-block text-[var(--story-accent)] transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">→</span>
                <span className="story-action-rule" />
              </Link>
              <p className="story-label story-flush-end text-[#ede9f7]/60">
                Scroll{" "}
                <span aria-hidden="true" className="scroll-cue-arrow inline-block text-[var(--story-accent)]">↓</span>
              </p>
            </div>
          </div>
        </div>

        {/* Exit timeline scrubber (see exit timeline): fill + head
            scrubbed with the first viewport leaving, keyframe tick
            at 28% where the portrait arch/colour complete. */}
        <div
          aria-hidden="true"
          className="hero-scrub-track pointer-events-none absolute bottom-3 left-[var(--story-gutter)] right-[var(--story-gutter)] h-[2px] bg-[#ede9f7]/10"
        >
          <span className="hero-scrub-fill block h-full origin-left scale-x-0 bg-gradient-to-r from-[var(--story-accent-deep)] to-[var(--story-accent-soft)]" />
          <span className="absolute left-[28%] top-1/2 h-2 w-px -translate-y-1/2 bg-[var(--story-accent)]/70" />
          <span className="hero-scrub-head absolute left-0 top-1/2 -ml-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full bg-[var(--story-accent-soft)]" />
        </div>
      </div>

      {/* Runway: the scene develops — beats travel, portrait passes,
          giant outlined word crosses behind. Length is animation. */}
      <div className="hero-beats story-grid relative h-[62svh] md:h-[72svh]">
        <p aria-hidden="true" className="hero-code story-code absolute left-[var(--story-gutter)] top-[2%] hidden font-mono text-[10px] uppercase tracking-[0.3em] text-[#ede9f7]/40">
          {"// scene_01 — gsap.timeline({ scrub: true })".split("").map((ch, i) => (
            <span key={i} className="hero-code-char">{ch}</span>
          ))}
          {/* Typing caret (see thread timeline); hidden without JS /
              under reduced-motion, full line static then. */}
          <span className="hero-code-caret pointer-events-none absolute left-0 top-1/2 -mt-[6px] h-3 w-[6px] bg-[var(--story-accent)] opacity-0" />
        </p>
        <p
          aria-hidden="true"
          className="hero-bg-word story-display text-outline pointer-events-none absolute left-0 top-[2%] whitespace-nowrap font-display text-[13vw] font-black uppercase leading-none opacity-30"
        >
          {"Developer".split("").map((letter, i) => (
            <span key={i} className="hero-bg-letter relative inline-block">
              {letter}
              <span
                aria-hidden="true"
                className="hero-bg-letter-fill absolute left-0 top-0 opacity-0"
                style={{ color: "var(--story-accent-soft)", WebkitTextStrokeWidth: 0 }}
              >
                {letter}
              </span>
            </span>
          ))}
        </p>
        {/* Journey thread: faint route + glowing draw + beat nodes,
            behind the words so nothing collides with readable text. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 720"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="hero-thread-grad" x1="60" y1="0" x2="1540" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" style={{ stopColor: "var(--story-accent-deep)" }} />
              <stop offset="0.55" style={{ stopColor: "var(--story-accent)" }} />
              <stop offset="1" style={{ stopColor: "var(--story-accent-soft)" }} />
            </linearGradient>
          </defs>
          <path d={THREAD_PATH} fill="none" stroke="var(--story-accent)" strokeWidth="1" opacity="0.1" vectorEffect="non-scaling-stroke" />
          <path className="hero-thread-draw" d={THREAD_PATH} pathLength={100} fill="none" stroke="var(--story-accent)" strokeWidth="7" strokeLinecap="round" opacity="0.16" vectorEffect="non-scaling-stroke" />
          <path className="hero-thread-draw hero-thread-core" d={THREAD_PATH} pathLength={100} fill="none" stroke="url(#hero-thread-grad)" strokeWidth="2" strokeLinecap="round" opacity="0.85" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* Nodes are HTML dots, not SVG circles: the thread SVG scales
            non-uniformly, which would squash circles into ellipses on
            mobile. Percentages mirror the path's node coordinates. */}
        {THREAD_NODES.map((node) => (
          <span key={`${node.cx}-${node.cy}`} aria-hidden="true">
            <span
              className="hero-thread-halo pointer-events-none absolute -ml-4 -mt-4 h-8 w-8 rounded-full opacity-0"
              style={{
                left: `${node.cx / 16}%`,
                top: `${node.cy / 7.2}%`,
                background: "radial-gradient(circle, var(--story-accent) 0%, transparent 70%)",
              }}
            />
            <span
              className="hero-thread-node pointer-events-none absolute -ml-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full bg-[var(--story-accent-soft)] opacity-25"
              style={{ left: `${node.cx / 16}%`, top: `${node.cy / 7.2}%` }}
            />
          </span>
        ))}
        {/* Comet head on the draw tip (positioned by GSAP transform;
            hidden without JS / under reduced-motion). */}
        <span aria-hidden="true" className="hero-thread-head pointer-events-none absolute left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full opacity-0" style={{ background: "radial-gradient(circle, var(--story-accent) 0%, transparent 70%)" }}>
          <span className="absolute left-1/2 top-1/2 -ml-[5px] -mt-[5px] h-2.5 w-2.5 rounded-full bg-[var(--story-accent-soft)]" />
        </span>
        {BEATS.map((beat) => (
          <p
            key={beat.word}
            className={`hero-beat ${beat.serif ? "" : "story-display "}absolute font-display text-[13vw] font-black uppercase leading-[0.9] text-[#ede9f7] md:text-[10vw] ${beat.className}`}
          >
            <span className="sr-only">{beat.word}</span>
            <span aria-hidden="true">
              <Letters text={beat.word} className="hero-beat-letter" />
            </span>
          </p>
        ))}
      </div>

      {/* Marquee: the signature strip into Act 2, bigger and tilted */}
      <div aria-hidden="true" className="hero-marquee hidden -rotate-[1.2deg] scale-[1.03] overflow-hidden border-y border-[#ede9f7]/12 py-5">
        <div className="marquee-track flex w-max whitespace-nowrap font-display text-lg font-bold uppercase tracking-[0.2em] text-[#ede9f7]/55 md:text-2xl">
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="flex">
              {["Next.js", "React", "Node.js", "MongoDB", "GSAP", "TypeScript", "Tailwind", "Supabase"].map((skill) => (
                <span key={skill} className="mx-6 flex items-center gap-12">
                  <span className={`marquee-word inline-block${skill === "GSAP" ? " marquee-gsap text-[var(--story-accent-soft)]" : ""}`}>{skill}</span>
                  <span className={`marquee-star inline-block text-[var(--story-accent)]${skill === "GSAP" ? " marquee-gsap-star" : ""}`}>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
