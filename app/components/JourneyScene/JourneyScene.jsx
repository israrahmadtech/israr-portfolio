"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2.5 — The journey (user reference, 2026-12-30): one glowing
 * violet infinity-wave path, drawn by scroll, crossing a center
 * spark, with four chapter cards alternating above/below the curve.
 * Original SVG code, never the reference PNG — the path IS the
 * animation. No pin: the scene builds as it crosses the viewport,
 * every card composing at full opacity mid-pass, and scroll up
 * undraws the whole journey in reverse. Reduced motion / no JS:
 * full path, all cards readable.
 *
 * Desktop stage is decorative (aria-hidden); the stacked list below
 * lg is the accessible copy and stays sr-only on desktop, so screen
 * readers get the chapters exactly once at every width.
 */
const CHAPTERS = [
  {
    n: "01",
    title: "The Beginning",
    copy: "A 17-month course. Curiosity became craft.",
    node: [430, 250],
    above: true,
    icon: (
      <>
        <polyline points="8 6 3 12 8 18" />
        <polyline points="16 6 21 12 16 18" />
        <line x1="13.5" y1="4" x2="10.5" y2="20" />
      </>
    ),
  },
  {
    n: "02",
    title: "The Exploration",
    copy: "React, Next.js, GSAP — from learning to building.",
    node: [1170, 250],
    above: true,
    icon: (
      <>
        <path d="M12 2.5c3 2.2 4.8 6 4.8 10.2L12 17.5l-4.8-4.8C7.2 8.5 9 4.7 12 2.5z" />
        <circle cx="12" cy="9" r="2" />
        <path d="M7.2 13.5 5 18.5l4-1.8M16.8 13.5l2.2 5-4-1.8" />
      </>
    ),
  },
  {
    n: "03",
    title: "The Creations",
    copy: "Ideas became real products, live in production.",
    node: [430, 650],
    above: false,
    icon: (
      <>
        <rect x="3" y="8" width="18" height="11" rx="2" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        <line x1="3" y1="13.5" x2="21" y2="13.5" />
      </>
    ),
  },
  {
    n: "04",
    title: "What's Next",
    copy: "Still building. Still evolving.",
    node: [1170, 650],
    above: false,
    icon: (
      <>
        <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
        <path d="M7 5.5H4.2a2.8 2.8 0 0 0 3 3.9M17 5.5h2.8a2.8 2.8 0 0 1-3 3.9" />
        <path d="M12 14v3.5M8.5 20.5h7M12 17.5v3" />
      </>
    ),
  },
];

// Infinity wave: left end -> 01 -> center spark -> 02 -> right end,
// then back along the bottom through 04 and 03 to the start, so the
// drawn stroke crosses itself at the spark like the reference.
const PATH_D =
  "M70 450 C220 450 280 250 430 250 C580 250 660 450 800 450 " +
  "C940 450 1020 250 1170 250 C1320 250 1400 450 1530 450 " +
  "C1400 450 1320 650 1170 650 C1020 650 940 450 800 450 " +
  "C660 450 580 650 430 650 C280 650 220 450 70 450";

function ChapterCard({ chapter, className = "" }) {
  return (
    <div
      // Phone cards are narrow: at 320px the thread gutter + p-4 +
      // 44px chip + gap-4 left the text column ~138px, wrapping the
      // title and stacking the copy 4-5 lines tall. Below sm the
      // chrome tightens (p-3.5, gap-3, 36px chip) so the words get
      // the width; sm+ (tablet list, desktop stage) is unchanged.
      className={`journey-card ${className} flex items-start gap-3 rounded-2xl border border-[var(--story-accent)]/25 bg-[#150f26]/90 p-3.5 shadow-[0_8px_24px_rgba(0,0,0,.35)] sm:gap-4 sm:p-4`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--story-accent-deep)]/25 text-[var(--story-accent)] sm:h-11 sm:w-11">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {chapter.icon}
        </svg>
      </span>
      <span>
        <span className="block font-display text-[15px] font-bold text-[#ede9f7]">
          <span className="text-[var(--story-accent)]">{chapter.n}.</span>{" "}
          {chapter.title}
        </span>
        <span className="mt-1 block text-[13px] leading-snug text-[#ede9f7]/65">
          {chapter.copy}
        </span>
      </span>
    </div>
  );
}

export default function JourneyScene() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading voice matches the other acts: eyebrow arrives then
      // keeps travelling; headline drifts against the stage; proof
      // row composes before it reaches mid-viewport.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 88%",
            end: "bottom top",
            scrub: 0.5,
          },
        })
        .fromTo(".journey-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.14 }, 0)
        .to(".journey-eyebrow", { x: "3vw", duration: 0.86 }, 0.14)
        .fromTo(".journey-headline", { x: "-2vw" }, { x: "1.5vw", duration: 1 }, 0)
        .fromTo(".journey-proof", { opacity: 0.25, y: 18 }, { opacity: 1, y: 0, duration: 0.3 }, 0.45);

      const mm = gsap.matchMedia();

      // Desktop: the build is triggered by the STAGE crossing the
      // viewport (top 88% -> bottom 40%), with a lead-in before the
      // draw starts, so every chapter composes while it is actually
      // on screen — audited at 1920x959: 01 lands with its node at
      // ~77% viewport height, spark ignites ~87%, 02 ~51%, 04 ~70%,
      // 03 ~44%, then the finished scene holds composed (.86 -> 1)
      // as it exits. Triggering off the whole section instead built
      // the scene below the fold.
      mm.add("(min-width: 1024px)", () => {
        const main = rootRef.current.querySelector(".journey-path-main");
        const glow = rootRef.current.querySelector(".journey-path-glow");
        const comet = rootRef.current.querySelector(".journey-comet");
        const len = main.getTotalLength();
        gsap.set([main, glow], { strokeDasharray: len, strokeDashoffset: len });
        gsap.set(comet, { x: 70, y: 450, opacity: 0 });

        // Path-reach times from arc-length maths on PATH_D (draw
        // runs .18 -> .86): 01 .264, spark crossing .35, 02 .436,
        // right end .52, 04 .604, spark again .69, 03 .776. Chapter
        // number order is NOT path order on the bottom row (04
        // before 03), so DOM-order stagger would compose 03 long
        // before the line arrives.
        const REACH = [0.264, 0.436, 0.776, 0.604]; // per CHAPTERS index

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".journey-stage",
            start: "top 88%",
            end: "bottom 40%",
            scrub: 0.6,
          },
        });
        tl.fromTo(".journey-stage", { scale: 0.965 }, { scale: 1.015, duration: 1 }, 0)
          .to([glow, main], {
            strokeDashoffset: 0,
            duration: 0.68,
            // Comet head rides the draw tip: the visitor travels
            // the path with the line, both directions.
            onUpdate() {
              const p = this.progress();
              const pt = main.getPointAtLength(len * p);
              gsap.set(comet, {
                x: pt.x,
                y: pt.y,
                opacity: p < 0.02 ? p * 50 : p > 0.97 ? (1 - p) * 33 : 1,
              });
            },
          }, 0.18)
          .fromTo(
            ".journey-orbit",
            { rotate: 0, svgOrigin: "800 450" },
            { rotate: 38, svgOrigin: "800 450", duration: 1 },
            0
          )
          // Spark ignites as the line first crosses center (.35),
          // settles, then pulses again on the return crossing (.69),
          // turning 45deg so the second pass visibly differs.
          .fromTo(
            ".journey-spark",
            { scale: 0.45, opacity: 0.25, rotate: -35, svgOrigin: "800 450" },
            { scale: 1.18, opacity: 1, rotate: 0, svgOrigin: "800 450", duration: 0.13 },
            0.29
          )
          .to(".journey-spark", { scale: 1, svgOrigin: "800 450", duration: 0.13 }, 0.42)
          .to(
            ".journey-spark",
            { scale: 1.14, rotate: 45, svgOrigin: "800 450", duration: 0.11 },
            0.64
          )
          .to(".journey-spark", { scale: 1, svgOrigin: "800 450", duration: 0.13 }, 0.75);

        // Chevrons light as the line passes their stretch of curve.
        [0.22, 0.48, 0.56].forEach((at, i) => {
          tl.fromTo(
            `.journey-chevron-${i}`,
            { opacity: 0.1 },
            { opacity: 0.9, duration: 0.09 },
            at
          );
        });

        // End dots flare when the line arrives: right end mid-draw,
        // left end as the loop closes.
        [
          [".journey-end-1", "1530 450", 0.5],
          [".journey-end-0", "70 450", 0.82],
        ].forEach(([sel, origin, at]) => {
          tl.fromTo(
            sel,
            { scale: 0.6, opacity: 0.4, svgOrigin: origin },
            { scale: 1.5, opacity: 1, svgOrigin: origin, duration: 0.08 },
            at
          ).to(sel, { scale: 1, svgOrigin: origin, duration: 0.11 }, at + 0.08);
        });

        // Cards compose as the line reaches their node, rising out
        // of the node side (above cards from below, below cards
        // from above) and landing at full opacity.
        const desktopCards = rootRef.current.querySelectorAll(".journey-card-d");
        CHAPTERS.forEach((chapter, i) => {
          tl.fromTo(
            desktopCards[i],
            { opacity: 0, y: chapter.above ? 26 : -26, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.16 },
            REACH[i] - 0.05
          );
          const [cx, cy] = chapter.node;
          tl.fromTo(
            `.journey-node-${i}`,
            { scale: 0.4, opacity: 0.35, svgOrigin: `${cx} ${cy}` },
            { scale: 1.85, opacity: 1, svgOrigin: `${cx} ${cy}`, duration: 0.09 },
            REACH[i] - 0.02
          ).to(
            `.journey-node-${i}`,
            { scale: 1, svgOrigin: `${cx} ${cy}`, duration: 0.11 },
            REACH[i] + 0.07
          );
        });
      });

      // Mobile/tablet: stacked chapters compose in reading order as
      // the list crosses the viewport, each landing full-opacity
      // before it reaches mid-screen.
      mm.add("(max-width: 1023.98px)", () => {
        gsap.fromTo(
          ".journey-card-m",
          { opacity: 0, y: 34, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.18,
            stagger: 0.17,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 72%",
              end: "bottom 62%",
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
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#0a0812] via-[#100b1e] to-[#0a0812] px-[var(--story-gutter)] py-[var(--story-section-y)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 52%, var(--story-accent-dim), transparent 70%)",
        }}
      />
      <p className="journey-eyebrow story-eyebrow relative text-[#ede9f7]/70">
        <span className="text-[var(--story-accent)]">02</span> — The journey
      </p>
      <div className="relative flex flex-wrap items-end justify-between gap-4">
        <h2 id="journey-heading" className="journey-headline story-display story-optical story-head-gap font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-extrabold uppercase leading-[0.98] text-[#ede9f7]">
          How I got{" "}
          <span className="story-serif story-serif-accent text-[var(--story-accent)]">
            here.
          </span>
        </h2>
        <p aria-hidden="true" className="story-label story-code story-flush-end pb-2 text-[#ede9f7]/45">
          {"// scene_02 — path.draw({ scrub: true })"}
        </p>
      </div>

      {/* Desktop stage: SVG infinity wave + cards on the curve */}
      <div aria-hidden="true" className="journey-stage relative mt-[4vh] hidden aspect-[1600/900] w-full lg:block">
        <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" fill="none">
          <defs>
            <linearGradient id="journey-grad" x1="70" y1="450" x2="1530" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#8e51ff" />
              <stop offset="0.35" stopColor="#a678ff" />
              <stop offset="0.55" stopColor="#c4b5fd" />
              <stop offset="0.8" stopColor="#a678ff" />
              <stop offset="1" stopColor="#8e51ff" />
            </linearGradient>
          </defs>
          {/* Dashed orbit behind the spark */}
          <circle className="journey-orbit" cx="800" cy="450" r="305" stroke="rgba(196,181,253,.28)" strokeWidth="1.5" strokeDasharray="3 10" />
          {/* Track (full faint route) + glow + main drawn stroke.
              Glow is a layered stroke, never a repainting filter. */}
          <path d={PATH_D} stroke="rgba(237,233,247,.09)" strokeWidth="2" strokeLinecap="round" />
          <path className="journey-path-glow" d={PATH_D} stroke="rgba(142,81,255,.30)" strokeWidth="15" strokeLinecap="round" />
          <path className="journey-path-main" d={PATH_D} stroke="url(#journey-grad)" strokeWidth="5" strokeLinecap="round" />
          {/* Chevron marks beside the curve (offset from the actual
              path points 212,385 / 1388,378 / 1388,522) */}
          {[
            [190, 337],
            [1366, 330],
            [1366, 570],
          ].map(([x, y], i) => (
            <g key={i} className={`journey-chevron-${i}`} stroke="#a678ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
              {[0, 16, 32].map((dx) => (
                <polyline key={dx} points={`${x + dx},${y - 11} ${x + dx + 12},${y} ${x + dx},${y + 11}`} />
              ))}
            </g>
          ))}
          {/* End dots */}
          {[70, 1530].map((cx, i) => (
            <g key={cx} className={`journey-end-${i}`}>
              <circle cx={cx} cy="450" r="26" fill="rgba(142,81,255,.18)" />
              <circle cx={cx} cy="450" r="12" fill="#150f26" stroke="#a678ff" strokeWidth="3" />
              <circle cx={cx} cy="450" r="4.5" fill="#ede9f7" />
            </g>
          ))}
          {/* Chapter nodes */}
          {CHAPTERS.map((chapter, i) => (
            <g key={chapter.n} className={`journey-node-${i}`}>
              <circle cx={chapter.node[0]} cy={chapter.node[1]} r="20" fill="rgba(142,81,255,.20)" />
              <circle cx={chapter.node[0]} cy={chapter.node[1]} r="11" fill="#150f26" stroke="#a678ff" strokeWidth="3" />
              <circle cx={chapter.node[0]} cy={chapter.node[1]} r="4.5" fill="#ede9f7" />
            </g>
          ))}
          {/* Comet head riding the draw tip (positioned by GSAP;
              hidden in the static/reduced-motion state) */}
          <g className="journey-comet" opacity="0">
            <circle r="17" fill="rgba(166,120,255,.28)" />
            <circle r="7" fill="#ede9f7" />
            <circle r="3" fill="#ffffff" />
          </g>
          {/* Center spark: rings + four-point star at the crossing */}
          <g className="journey-spark">
            <circle cx="800" cy="450" r="52" fill="rgba(142,81,255,.14)" />
            <circle cx="800" cy="450" r="38" stroke="rgba(196,181,253,.65)" strokeWidth="1.5" />
            <circle cx="800" cy="450" r="30" fill="#150f26" stroke="#a678ff" strokeWidth="2" />
            <path
              d="M800 424 C803.5 440 810 446.5 826 450 C810 453.5 803.5 460 800 476 C796.5 460 790 453.5 774 450 C790 446.5 796.5 440 800 424 Z"
              fill="#ede9f7"
            />
          </g>
        </svg>

        {CHAPTERS.map((chapter) => (
          <div
            key={chapter.n}
            className="absolute w-[300px] xl:w-[340px]"
            style={{
              left: `${(chapter.node[0] / 1600) * 100}%`,
              top: `${(chapter.node[1] / 900) * 100}%`,
              transform: chapter.above
                ? "translate(-50%, -100%)"
                : "translate(-50%, 0)",
            }}
          >
            <div className={chapter.above ? "pb-7" : "pt-7"}>
              <span
                aria-hidden="true"
                className={`absolute left-1/2 h-7 w-px -translate-x-1/2 bg-gradient-to-b ${
                  chapter.above
                    ? "bottom-0 from-transparent to-[var(--story-accent)]"
                    : "top-0 from-[var(--story-accent)] to-transparent"
                }`}
              />
              <ChapterCard chapter={chapter} className="journey-card-d" />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile / tablet: same chapters on a vertical thread.
          Also the accessible copy on desktop (sr-only there). */}
      {/* pl-7 on phones (node -left-7) keeps the node centred on the
          thread at left 7px while giving cards 8px more width. */}
      <ol className="relative mt-[5vh] flex flex-col gap-5 pl-7 sm:pl-9 lg:sr-only">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-gradient-to-b from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-deep)] opacity-60"
        />
        {CHAPTERS.map((chapter) => (
          <li key={chapter.n} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-7 top-6 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-[var(--story-accent)] bg-[#150f26] sm:-left-9"
            >
              <span className="h-1 w-1 rounded-full bg-[#ede9f7]" />
            </span>
            <ChapterCard chapter={chapter} className="journey-card-m" />
          </li>
        ))}
      </ol>

      {/* Proof facts compose as units: one centred line on desktop,
          wrapping only between facts on tablet, stacked on phones —
          never a mid-phrase break with a dangling separator. */}
      <p className="journey-proof story-label story-center-track relative mt-[5vh] flex flex-col items-center gap-1 text-center leading-loose text-[#ede9f7]/60 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-0">
        <span className="whitespace-nowrap">micro1 certified</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">1 year at Apptex Software Solutions</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">SharkNutrition live in production</span>
      </p>
    </section>
  );
}
