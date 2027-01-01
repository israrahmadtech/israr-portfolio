"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2 — The journey, rebuilt reference-style (user mandate
 * 2026-12-31: apply whichever method gives good results, cut
 * content hard — too much text was blocking the experience).
 *
 * One hairline wire across a pinned stage. Four chapters travel
 * along it like cards on a track, each from a different direction
 * (right, left, bottom, top diagonals) while the camera itself
 * pans/scales/tilts per chapter — the screen keeps travelling in
 * different directions (user 2026-12-31). A large soft orb rides
 * the wire and indexes the chapter list at the left. Huge type,
 * almost no copy, no glass boxes, no nodes/arrows/glow trail.
 * Scroll up reverses everything. Pin is used ONLY here, for the
 * cards sequence (as on the reference); the rest of the page
 * keeps moving. Mobile/reduced-motion/no-JS: chapters stacked,
 * static and readable.
 */
const CHAPTERS = [
  { n: "01", title: "The Beginning", copy: "A 17-month course. Curiosity became craft." },
  { n: "02", title: "The Exploration", copy: "React, Next.js, GSAP — from learning to building." },
  { n: "03", title: "The Creations", copy: "Ideas became real products, live in production." },
  { n: "04", title: "What's Next", copy: "Still building. Still evolving." },
];

// The wire: shallow wave across the stage, and its deeper morph.
const WIRE_A = "M-60 300 C320 300 470 540 800 480 C1130 420 1290 210 1660 235";
const WIRE_B = "M-60 250 C320 360 470 590 800 520 C1130 450 1290 270 1660 300";

export default function JourneyScene() {
  const rootRef = useRef(null);

  useEffect(() => {
    // Reduced-motion lives in the matchMedia queries below, not a
    // one-time mount check: toggling the OS setting reverts the
    // pinned scene to the static stacked read live (and back),
    // same pattern RolesRail already uses.
    gsap.registerPlugin(ScrollTrigger);

    // mm is hoisted so unmount can revert it too: ctx.revert alone
    // kills the animations but leaves mm's media listeners alive,
    // and a later resize / reduced-motion toggle would rebuild
    // the scene into an unmounted root.
    let mm;
    const ctx = gsap.context(() => {
      mm = gsap.matchMedia();

      // Desktop: pinned cards-on-a-wire sequence.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stage = rootRef.current.querySelector(".journey-stage");
        const wire = rootRef.current.querySelector(".journey-wire");
        const orb = rootRef.current.querySelector(".journey-orb");
        const panels = gsap.utils.toArray(".journey-panel");
        const indexItems = gsap.utils.toArray(".journey-index-item");
        const len = wire.getTotalLength();

        gsap.set(stage, { height: "100svh" });
        // The orb belongs to the pinned scene only. It renders
        // hidden, so the reduced-motion / no-JS desktop fallback
        // is the clean stacked read — not a stray glowing orb
        // parked at the stage's top-left corner (left-0/top-0)
        // beside the first chapter. Same chrome pattern RolesRail
        // uses for its rail/orb; mm.revert removes the inline
        // display when the scene tears down live.
        gsap.set(orb, { display: "block" });
        // Same for the wire and the chapter index: they rendered
        // lg:block / xl:flex, so the reduced-motion / no-JS desktop
        // fallback stretched the wire over the whole stacked read
        // (visible in the panel gaps and margins) and rested the
        // index full-bright beside it, duplicating the chapter
        // titles with no active state. Both are pinned-scene
        // chrome; the fallback is the chapters alone. The index
        // keeps its xl-only seat (below 1280 it would sit under
        // the centred panel), re-checked on refresh so a resize
        // across the breakpoint cannot strand it either way.
        const wireSvg = rootRef.current.querySelector(".journey-wire-svg");
        const indexRail = rootRef.current.querySelector(".journey-index");
        const showIndex = () =>
          gsap.set(indexRail, {
            display: window.innerWidth >= 1280 ? "flex" : "none",
          });
        gsap.set(wireSvg, { display: "block" });
        showIndex();
        gsap.set(panels, {
          position: "absolute",
          left: "50%",
          top: "50%",
          xPercent: -50,
          yPercent: -50,
          opacity: 0,
        });
        // Inactive index at 0.5 (4.62:1, AA) not 0.32 (2.52:1): the
        // rail is aria-hidden, but sighted low-vision users still
        // index chapters by it; active at 1 stays clearly dominant.
        gsap.set(indexItems, { opacity: 0.5 });
        gsap.set(indexItems[0], { opacity: 1 });

        // Stage size cached: reading clientWidth/Height on every
        // scrub tick is a layout read after transform writes.
        // Re-measured on ScrollTrigger refresh (resize/font load).
        let stageW = stage.clientWidth;
        let stageH = stage.clientHeight;
        const placeOrb = (p, remeasure) => {
          if (remeasure) {
            stageW = stage.clientWidth;
            stageH = stage.clientHeight;
          }
          const pt = wire.getPointAtLength(len * p);
          gsap.set(orb, {
            x: (pt.x / 1600) * stageW,
            y: (pt.y / 900) * stageH,
            xPercent: -50,
            yPercent: -50,
          });
        };
        placeOrb(0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=1000",
            scrub: 0.45,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              placeOrb(tl.progress(), true);
              showIndex();
            },
          },
        });

        // The wire deepens its wave across the whole sequence and
        // the orb rides it from left edge to right.
        tl.to(wire, { attr: { d: WIRE_B }, duration: 0.5 }, 0)
          .to(
            { p: 0 },
            {
              p: 1,
              duration: 1,
              onUpdate() {
                placeOrb(this.targets()[0].p);
              },
            },
            0
          )
          .fromTo(
            orb,
            { scale: 0.75, opacity: 0.55 },
            { scale: 1.12, opacity: 1, duration: 0.5 },
            0
          )
          .to(orb, { scale: 0.8, opacity: 0.6, duration: 0.5 }, 0.5);

        // Each chapter rides the wire from a DIFFERENT direction:
        // 01 right-to-left, 02 left-to-right, 03 bottom-to-top,
        // 04 top-right to bottom-left. Title letters stagger in
        // as the chapter composes; copy depth-resolves at centre
        // (scale, not an animated blur filter — compositor only).
        // Round 128 repair: one calm direction for every chapter
        // (in from the right, out to the left, no tilt) with a
        // long composed dwell. The old alternating diagonals +
        // camera tilt meant several things moved at once and no
        // card ever rested readable. First chapter starts
        // composed (pin engages on a readable card, not an empty
        // stage) and the last stays composed (pin releases on a
        // readable card, not a blank screen before projects).
        const ROUTES = [
          { from: { x: 0, y: 0, rotate: 0 }, out: { x: "-18vw", y: 0, rotate: 0 } },
          { from: { x: "18vw", y: 0, rotate: 0 }, out: { x: "-18vw", y: 0, rotate: 0 } },
          { from: { x: "18vw", y: 0, rotate: 0 }, out: { x: "-18vw", y: 0, rotate: 0 } },
          { from: { x: "18vw", y: 0, rotate: 0 }, out: { x: 0, y: 0, rotate: 0 } },
        ];
        panels.forEach((panel, i) => {
          const at = i * 0.25;
          const route = ROUTES[i];
          const copy = panel.querySelector(".journey-panel-copy");
          const chars = panel.querySelectorAll(".journey-title-char");
          const first = i === 0;
          const last = i === panels.length - 1;
          tl.fromTo(
            panel,
            { ...route.from, scale: first ? 1 : 0.96, opacity: first ? 1 : 0 },
            { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.07 },
            at
          )
            .fromTo(
              chars,
              { yPercent: first ? 0 : 30, opacity: first ? 1 : 0 },
              { yPercent: 0, opacity: 1, duration: 0.05, stagger: 0.002 },
              at + 0.02
            )
            .fromTo(
              copy,
              { opacity: first ? 1 : 0, y: first ? 0 : 14 },
              { opacity: 1, y: 0, duration: 0.04 },
              at + 0.04
            );
          if (!last) {
            tl.to(panel, { ...route.out, scale: 0.96, opacity: 0, duration: 0.07 }, at + 0.18);
          }

          // Index: only the chapter at centre is bright, and the
          // rail itself drifts against the camera.
          tl.to(indexItems[i], { opacity: 1, duration: 0.05 }, at + (i === 0 ? 0 : 0.04));
          if (i < panels.length - 1) {
            tl.to(indexItems[i], { opacity: 0.5, duration: 0.05 }, at + 0.18);
          }
        });
      });

      // Mobile/tablet: chapters compose in reading order, no pin.
      // Each panel gets its own trigger: the old single section
      // timeline staggered all four across the whole section, so
      // the last card sat on screen as a blank gap (opacity 0)
      // long before its stagger slot arrived. Now a card starts
      // composing as it enters and is fully readable by the time
      // its top reaches 64% of the viewport, then holds composed
      // through the centre — dwell, not a half-faded rest.
      mm.add("(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".journey-panel").forEach((panel) => {
          gsap.fromTo(
            panel,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top 94%",
                end: "top 64%",
                scrub: 0.5,
              },
            }
          );
        });
      });
    }, rootRef);

    return () => {
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 w-full overflow-hidden px-[var(--story-gutter)] pb-[2svh] pt-[6svh] text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 52%, var(--story-accent-dim), transparent 70%)",
        }}
      />
      {/* No act numbers on eyebrows: the old 01 statement scene is
          not on the home page, so numbering started at 02 and the
          eyebrow numeral competed with the chapter numerals on the
          same screen. The label alone is the one idea. */}
      {/* Centred stack, truly centred: tracked mono type carries
          letter-spacing after its last glyph, so the eyebrow and
          proof rested ~1.8px / ~1.4px left of centre on desktop
          (half a tracking unit each) while the headline's
          story-optical left-indent — meant for left-aligned
          display type sitting on the gutter — pulled this centred
          headline another 2.3px left. story-center-track cancels
          the trailing unit on the two mono lines (same utility
          the strands caption/labels use); the headline drops the
          optical indent and rests on the section centre. */}
      <p className="story-eyebrow story-center-track relative text-[#ede9f7]/70">
        The journey
      </p>
      <h2
        id="journey-heading"
        className="journey-headline story-display story-center-serif-end story-head-gap relative font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-extrabold uppercase leading-[0.98] text-[#ede9f7]"
      >
        How I got{" "}
        <span className="story-serif story-serif-accent text-[var(--story-accent)]">
          here.
        </span>
      </h2>
      {/* Proof facts are nowrap units: the single tracked line is
          ~710px and wrapped mid-fact on phones after the rebuild
          dropped the .journey-proof guard. Desktop reads one line;
          phones wrap only between facts (separators hidden). */}
      <p className="journey-proof story-label story-center-track relative mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[#ede9f7]/75">
        <span className="whitespace-nowrap">micro1 certified</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">1 year at Apptex Software Solutions</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">SharkNutrition live</span>
      </p>

      {/* Pinned stage (desktop): wire, orb, index, travelling chapters.
          Without JS / reduced motion the chapters simply stack. */}
      <div className="journey-stage relative mt-[2svh]">
        <div className="relative h-full w-full">
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          className="journey-wire-svg pointer-events-none absolute inset-0 z-0 hidden h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="journey-wire-grad" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ede9f7" stopOpacity="0.4" />
              <stop offset="0.5" stopColor="#c4b5fd" stopOpacity="0.25" />
              <stop offset="1" stopColor="#ede9f7" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path
            className="journey-wire"
            d={WIRE_A}
            stroke="url(#journey-wire-grad)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
        </svg>

        {/* The orb riding the wire */}
        <div
          aria-hidden="true"
          className="journey-orb pointer-events-none absolute left-0 top-0 z-[5] hidden h-10 w-10 rounded-full"
          style={{
            // No box-shadow glow on top of the gradient: the
            // radial already fades to transparent at its edge,
            // so the shadow was a second glow system around the
            // one orb — and a 44px-blur shadow on an element
            // that scales/travels every scrub tick repaints a
            // ~150px box the gradient alone never touches.
            background:
              "radial-gradient(circle at 32% 32%, #ffffff 0%, #e9e2ff 26%, #b79aff 58%, rgba(142,81,255,0.25) 82%, transparent 100%)",
          }}
        />

        {/* Chapter index, left rail. text-left: the section is
            text-center for its headline stack, and the index
            inherited it — each item centred in the rail's width,
            so the shorter titles' numerals rested ~9px right of
            the longest one's and the numbers never formed a
            column. A left rail reads down one edge. */}
        <ol aria-hidden="true" className="journey-index absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-5 text-left">
          {CHAPTERS.map((chapter) => (
            <li key={chapter.n} className="journey-index-item story-label text-[#ede9f7]">
              <span className="text-[var(--story-accent)]">{chapter.n}</span>
              {"  "}
              {chapter.title.replace("The ", "")}
            </li>
          ))}
        </ol>

        {CHAPTERS.map((chapter) => (
          <article
            key={chapter.n}
            // No drop shadow: the panel travels/scales through
            // the pinned scene (and rises on phones), so an
            // 80px-blur shadow repainted a ~920px-wide box on
            // every scrub tick and laid a dimming band over the
            // gap/wire under the card. The solid #150f26 fill
            // plus accent border already separate it from the
            // stage — one separation system, like the header.
            className="journey-panel relative z-10 mx-auto mb-4 w-full max-w-[760px] rounded-3xl border border-[var(--story-accent)]/35 bg-[#150f26] px-5 py-8 text-center last:mb-0 sm:mb-5 sm:px-8 sm:py-12 lg:px-14 lg:py-16"
          >
            {/* No ghost numeral behind the title: the chapter number
                already lives in the index rail, and a third giant
                outlined copy crossed the title/copy on the same
                screen — one numbering system per scene. */}
            <h3
              aria-label={chapter.title}
              className="journey-panel-title story-display story-center-display relative whitespace-nowrap font-display text-[clamp(1.35rem,7.2vw,4rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]"
            >
              {chapter.title.split("").map((ch, ci) => (
                <span key={ci} aria-hidden="true" className="journey-title-char inline-block">
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h3>
            <p className="journey-panel-copy story-copy relative mx-auto mt-4 max-w-[46ch] text-[clamp(1rem,1.4vw,1.25rem)] text-[#ede9f7]/85">
              {chapter.copy}
            </p>
          </article>
        ))}
        </div>
      </div>
    </section>
  );
}
