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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: pinned cards-on-a-wire sequence.
      mm.add("(min-width: 1024px)", () => {
        const stage = rootRef.current.querySelector(".journey-stage");
        const wire = rootRef.current.querySelector(".journey-wire");
        const orb = rootRef.current.querySelector(".journey-orb");
        const panels = gsap.utils.toArray(".journey-panel");
        const indexItems = gsap.utils.toArray(".journey-index-item");
        const len = wire.getTotalLength();

        gsap.set(stage, { height: "100svh" });
        gsap.set(panels, {
          position: "absolute",
          left: "50%",
          top: "50%",
          xPercent: -50,
          yPercent: -50,
          opacity: 0,
        });
        gsap.set(indexItems, { opacity: 0.32 });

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
            end: "+=1700",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => placeOrb(tl.progress(), true),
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

        // The screen itself travels: camera pans, scales and
        // tilts in a different direction for every chapter, the
        // glow counter-moves, and the wire keeps morphing — the
        // composition never sits still inside the pin.
        const camera = rootRef.current.querySelector(".journey-camera");
        const glowEl = rootRef.current.querySelector(".journey-glow");
        gsap.set(glowEl, { xPercent: -50, yPercent: -50 });
        const CAMERA = [
          { x: "-3vw", y: "2vh", scale: 1.05, rotate: -1 },
          { x: "3vw", y: "-2vh", scale: 1.08, rotate: 1 },
          { x: "-2vw", y: "-3vh", scale: 1.04, rotate: -0.6 },
          { x: "0vw", y: "0vh", scale: 1, rotate: 0 },
        ];
        CAMERA.forEach((cam, i) => {
          tl.to(camera, { ...cam, duration: 0.25 }, i * 0.25);
          tl.to(
            glowEl,
            { x: i % 2 === 0 ? "14vw" : "-14vw", y: i < 2 ? "-8vh" : "8vh", duration: 0.25 },
            i * 0.25
          );
        });
        tl.to(wire, { attr: { d: WIRE_A }, duration: 0.5 }, 0.5);

        // Each chapter rides the wire from a DIFFERENT direction:
        // 01 right-to-left, 02 left-to-right, 03 bottom-to-top,
        // 04 top-right to bottom-left. Title letters stagger in
        // as the chapter composes; copy depth-resolves at centre
        // (scale, not an animated blur filter — compositor only).
        const ROUTES = [
          { from: { x: "58vw", y: "10vh", rotate: -13 }, mid: { x: "26vw", y: "4vh", rotate: -8 }, out: { x: "-26vw", y: "-5vh", rotate: 5 }, end: { x: "-58vw", y: "-12vh", rotate: 12 } },
          { from: { x: "-58vw", y: "16vh", rotate: 12 }, mid: { x: "-26vw", y: "6vh", rotate: 7 }, out: { x: "26vw", y: "-6vh", rotate: -6 }, end: { x: "58vw", y: "-16vh", rotate: -12 } },
          { from: { x: "20vw", y: "58vh", rotate: 8 }, mid: { x: "9vw", y: "26vh", rotate: 4 }, out: { x: "-9vw", y: "-26vh", rotate: -4 }, end: { x: "-20vw", y: "-58vh", rotate: -9 } },
          { from: { x: "58vw", y: "-20vh", rotate: -11 }, mid: { x: "26vw", y: "-8vh", rotate: -6 }, out: { x: "-26vw", y: "8vh", rotate: 6 }, end: { x: "-58vw", y: "20vh", rotate: 11 } },
        ];
        panels.forEach((panel, i) => {
          const at = i * 0.25;
          const route = ROUTES[i];
          const copy = panel.querySelector(".journey-panel-copy");
          const chars = panel.querySelectorAll(".journey-title-char");
          tl.fromTo(
            panel,
            { ...route.from, scale: 0.8, opacity: 0 },
            { ...route.mid, scale: 0.92, opacity: 0.9, duration: 0.05 },
            at
          )
            .to(panel, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.04 }, at + 0.05)
            .fromTo(
              chars,
              { yPercent: 45, rotate: 6, opacity: 0.25 },
              { yPercent: 0, rotate: 0, opacity: 1, duration: 0.05, stagger: 0.0025 },
              at + 0.06
            )
            .fromTo(
              copy,
              { opacity: 0, y: 16, scale: 0.97 },
              { opacity: 1, y: 0, scale: 1, duration: 0.04 },
              at + 0.08
            )
            .to(copy, { opacity: 0, y: -12, scale: 0.985, duration: 0.03 }, at + 0.19)
            .to(panel, { ...route.out, scale: 0.92, opacity: 0.9, duration: 0.04 }, at + 0.18)
            .to(panel, { ...route.end, scale: 0.8, opacity: 0, duration: 0.03 }, at + 0.22);

          // Index: only the chapter at centre is bright, and the
          // rail itself drifts against the camera.
          tl.to(indexItems[i], { opacity: 1, x: 10, duration: 0.05 }, at + 0.08).to(
            indexItems[i],
            { opacity: 0.32, x: 0, duration: 0.05 },
            at + 0.18
          );
        });
      });

      // Mobile/tablet: chapters compose in reading order, no pin.
      mm.add("(max-width: 1023.98px)", () => {
        gsap.fromTo(
          ".journey-panel",
          { opacity: 0.15, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            stagger: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 w-full overflow-hidden px-[var(--story-gutter)] py-[var(--story-section-y)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 52%, var(--story-accent-dim), transparent 70%)",
        }}
      />
      <p className="story-eyebrow relative text-[#ede9f7]/70">
        <span className="text-[var(--story-accent)]">02</span> — The journey
      </p>
      <h2
        id="journey-heading"
        className="journey-headline story-display story-optical story-head-gap relative font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-extrabold uppercase leading-[0.98] text-[#ede9f7]"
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
      <p className="journey-proof story-label relative mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[#ede9f7]/65">
        <span className="whitespace-nowrap">micro1 certified</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">1 year at Apptex Software Solutions</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">SharkNutrition live</span>
      </p>

      {/* Pinned stage (desktop): wire, orb, index, travelling chapters.
          Without JS / reduced motion the chapters simply stack. */}
      <div className="journey-stage relative mt-[2svh]">
        <div className="journey-camera relative h-full w-full">
        <div
          aria-hidden="true"
          className="journey-glow pointer-events-none absolute left-1/2 top-1/2 hidden h-[70vmin] w-[70vmin] rounded-full lg:block"
          style={{
            background:
              "radial-gradient(circle, rgba(142,81,255,0.20) 0%, rgba(142,81,255,0.07) 45%, transparent 70%)",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
          fill="none"
        >
          <defs>
            <linearGradient id="journey-wire-grad" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ede9f7" stopOpacity="0.75" />
              <stop offset="0.5" stopColor="#c4b5fd" stopOpacity="0.4" />
              <stop offset="1" stopColor="#ede9f7" stopOpacity="0.75" />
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
          className="journey-orb pointer-events-none absolute left-0 top-0 z-[5] hidden h-14 w-14 rounded-full lg:block"
          style={{
            background:
              "radial-gradient(circle at 32% 32%, #ffffff 0%, #e9e2ff 26%, #b79aff 58%, rgba(142,81,255,0.25) 82%, transparent 100%)",
            boxShadow: "0 0 70px 18px rgba(166,120,255,0.35)",
          }}
        />

        {/* Chapter index, left rail */}
        <ol aria-hidden="true" className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-5 lg:flex">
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
            className="journey-panel relative z-10 mx-auto mb-5 w-full max-w-[640px] rounded-3xl border border-[var(--story-accent)]/25 bg-[#150f26]/92 px-5 py-9 text-center shadow-[0_30px_80px_rgba(0,0,0,0.45)] last:mb-0 sm:px-8 sm:py-12 lg:px-12"
          >
            <p
              aria-hidden="true"
              className="story-display text-outline pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(7rem,16vw,13rem)] font-extrabold leading-none opacity-15"
            >
              {chapter.n}
            </p>
            <h3
              aria-label={chapter.title}
              className="journey-panel-title story-display relative font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]"
            >
              {chapter.title.split("").map((ch, ci) => (
                <span key={ci} aria-hidden="true" className="journey-title-char inline-block">
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h3>
            <p className="journey-panel-copy story-copy relative mx-auto mt-5 max-w-[46ch] text-[clamp(1rem,1.4vw,1.25rem)] text-[#ede9f7]/70">
              {chapter.copy}
            </p>
          </article>
        ))}
        </div>
      </div>
    </section>
  );
}
