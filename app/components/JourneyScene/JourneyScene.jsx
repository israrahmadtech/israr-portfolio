"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2.5 — The journey (user reference, 2026-12-30; long-SVG
 * direction, user 2026-12-31): one LONG vertical glowing violet
 * path the natural scroll follows — no pin, no sticky camera (user:
 * pinning does not look good, a long SVG is right). The path is
 * thin, drawn by scroll with a comet head at the tip, chapters met
 * in travel order 01 -> 02 -> centre spark -> 03 -> 04, cards
 * alternating sides of the curve and composing at full opacity as
 * the line reaches their node. Scroll up undraws in reverse.
 * Original SVG code, never the reference PNG. Reduced motion /
 * no JS: full path, all cards readable.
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
    node: [720, 430],
    side: "left",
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
    node: [280, 900],
    side: "right",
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
    node: [720, 1700],
    side: "left",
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
    node: [280, 2150],
    side: "right",
    icon: (
      <>
        <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
        <path d="M7 5.5H4.2a2.8 2.8 0 0 0 3 3.9M17 5.5h2.8a2.8 2.8 0 0 1-3 3.9" />
        <path d="M12 14v3.5M8.5 20.5h7M12 17.5v3" />
      </>
    ),
  },
];

// Long vertical S-curve (viewBox 1000x2600): start top-left ->
// 01 right -> 02 left -> centre spark loop -> 03 right -> 04 left
// -> end bottom-centre. Arc fractions: 01 .172, 02 .345, spark
// .536, 03 .720, 04 .888 (arc-length maths on this path).
const PATH_D =
  "M180 90 C270 147 703 295 720 430 C737 565 290 780 280 900 " +
  "C270 1020 623 1080 660 1150 C697 1220 553 1263 500 1320 " +
  "C447 1377 303 1427 340 1490 C377 1553 730 1590 720 1700 " +
  "C710 1810 313 2020 280 2150 C247 2280 480 2425 520 2480";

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

      // Desktop: the LONG stage scrolls naturally (no pin) and
      // the draw is tied to the stage crossing the viewport centre
      // line (top 72% -> bottom 72%), so the comet tip and the
      // chapter being composed stay near mid-screen while the
      // visitor follows the path down. Scroll up undraws exactly.
      mm.add("(min-width: 1024px)", () => {
        const main = rootRef.current.querySelector(".journey-path-main");
        const glow = rootRef.current.querySelector(".journey-path-glow");
        const comet = rootRef.current.querySelector(".journey-comet");
        const len = main.getTotalLength();
        gsap.set([main, glow], { strokeDasharray: len, strokeDashoffset: len });
        gsap.set(comet, { x: 180, y: 90, opacity: 0 });

        // Path-reach fractions (arc-length maths, see PATH_D):
        // chapters are met in number order along the travel.
        const REACH = [0.172, 0.345, 0.72, 0.888]; // per CHAPTERS index

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".journey-stage",
            start: "top 72%",
            end: "bottom 72%",
            scrub: 0.6,
          },
        });
        tl.to([glow, main], {
            strokeDashoffset: 0,
            duration: 1,
            // Comet head rides the draw tip: the visitor travels
            // the path with the line, both directions.
            onUpdate() {
              const p = this.progress();
              const pt = main.getPointAtLength(len * p);
              gsap.set(comet, {
                x: pt.x,
                y: pt.y,
                opacity: p < 0.015 ? p * 66 : p > 0.985 ? (1 - p) * 66 : 1,
              });
            },
          }, 0)
          .fromTo(
            ".journey-orbit",
            { rotate: 0, svgOrigin: "500 1320" },
            { rotate: 38, svgOrigin: "500 1320", duration: 1 },
            0
          )
          // Spark ignites as the line reaches the centre loop
          // (.536), overshoots, then settles turned 45deg.
          .fromTo(
            ".journey-spark",
            { scale: 0.45, opacity: 0.25, rotate: -35, svgOrigin: "500 1320" },
            { scale: 1.18, opacity: 1, rotate: 0, svgOrigin: "500 1320", duration: 0.07 },
            0.47
          )
          .to(".journey-spark", { scale: 1, rotate: 45, svgOrigin: "500 1320", duration: 0.07 }, 0.54);

        // Chevrons light as the line passes their stretch of curve.
        [0.07, 0.27, 0.8].forEach((at, i) => {
          tl.fromTo(
            `.journey-chevron-${i}`,
            { opacity: 0.1 },
            { opacity: 0.9, duration: 0.05 },
            at
          );
        });

        // End dots flare when the line arrives: start dot as the
        // draw begins, end dot as the journey closes.
        [
          [".journey-end-0", "180 90", 0],
          [".journey-end-1", "520 2480", 0.95],
        ].forEach(([sel, origin, at]) => {
          tl.fromTo(
            sel,
            { scale: 0.6, opacity: 0.4, svgOrigin: origin },
            { scale: 1.5, opacity: 1, svgOrigin: origin, duration: 0.04 },
            at
          ).to(sel, { scale: 1, svgOrigin: origin, duration: 0.05 }, at + 0.04);
        });

        // Cards compose as the line reaches their node, sliding
        // out from the node side and landing at full opacity.
        const desktopCards = rootRef.current.querySelectorAll(".journey-card-d");
        CHAPTERS.forEach((chapter, i) => {
          tl.fromTo(
            desktopCards[i],
            { opacity: 0, x: chapter.side === "left" ? 30 : -30, scale: 0.96 },
            { opacity: 1, x: 0, scale: 1, duration: 0.07 },
            REACH[i] - 0.03
          );
          const [cx, cy] = chapter.node;
          tl.fromTo(
            `.journey-node-${i}`,
            { scale: 0.4, opacity: 0.35, svgOrigin: `${cx} ${cy}` },
            { scale: 1.85, opacity: 1, svgOrigin: `${cx} ${cy}`, duration: 0.04 },
            REACH[i] - 0.01
          ).to(
            `.journey-node-${i}`,
            { scale: 1, svgOrigin: `${cx} ${cy}`, duration: 0.05 },
            REACH[i] + 0.03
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

      {/* Desktop stage: LONG vertical SVG the natural scroll
          follows (user 2026-12-31) — no pin, thin path, chapters
          in travel order. Stage is ~2.7 screens tall at desktop
          width, so each stretch of curve fills the viewport like
          the user's zoomed reference crops. */}
      <div aria-hidden="true" className="journey-stage relative mx-auto mt-[4vh] hidden aspect-[1000/2600] w-full max-w-[1050px] lg:block">
        <svg viewBox="0 0 1000 2600" className="absolute inset-0 h-full w-full" fill="none">
          <defs>
            <linearGradient id="journey-grad" x1="180" y1="90" x2="520" y2="2480" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#8e51ff" />
              <stop offset="0.35" stopColor="#a678ff" />
              <stop offset="0.55" stopColor="#c4b5fd" />
              <stop offset="0.8" stopColor="#a678ff" />
              <stop offset="1" stopColor="#8e51ff" />
            </linearGradient>
          </defs>
          {/* Dashed orbit behind the centre spark */}
          <circle className="journey-orbit" cx="500" cy="1320" r="235" stroke="rgba(196,181,253,.28)" strokeWidth="1.5" strokeDasharray="3 10" />
          {/* Track (full faint route) + glow + main drawn stroke.
              Thin path (user: "pathla hona chahye"): main 3, glow
              9 — glow is a layered stroke, never a filter. */}
          <path d={PATH_D} stroke="rgba(237,233,247,.09)" strokeWidth="1.5" strokeLinecap="round" />
          <path className="journey-path-glow" d={PATH_D} stroke="rgba(142,81,255,.30)" strokeWidth="9" strokeLinecap="round" />
          <path className="journey-path-main" d={PATH_D} stroke="url(#journey-grad)" strokeWidth="3" strokeLinecap="round" />
          {/* Chevron marks beside the curve, pointing along the
              direction of travel on their stretch. */}
          {[
            [455, 215, 32],
            [455, 700, 138],
            [455, 1985, 138],
          ].map(([x, y, angle], i) => (
            <g key={i} className={`journey-chevron-${i}`} transform={`rotate(${angle} ${x} ${y})`} stroke="#a678ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
              {[0, 16, 32].map((dx) => (
                <polyline key={dx} points={`${x + dx},${y - 11} ${x + dx + 12},${y} ${x + dx},${y + 11}`} />
              ))}
            </g>
          ))}
          {/* Start / end dots */}
          {[[180, 90], [520, 2480]].map(([cx, cy], i) => (
            <g key={cx} className={`journey-end-${i}`}>
              <circle cx={cx} cy={cy} r="24" fill="rgba(142,81,255,.18)" />
              <circle cx={cx} cy={cy} r="11" fill="#150f26" stroke="#a678ff" strokeWidth="3" />
              <circle cx={cx} cy={cy} r="4.5" fill="#ede9f7" />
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
            <circle r="16" fill="rgba(166,120,255,.28)" />
            <circle r="6.5" fill="#ede9f7" />
            <circle r="3" fill="#ffffff" />
          </g>
          {/* Centre spark: rings + four-point star on the loop */}
          <g className="journey-spark">
            <circle cx="500" cy="1320" r="52" fill="rgba(142,81,255,.14)" />
            <circle cx="500" cy="1320" r="38" stroke="rgba(196,181,253,.65)" strokeWidth="1.5" />
            <circle cx="500" cy="1320" r="30" fill="#150f26" stroke="#a678ff" strokeWidth="2" />
            <path
              d="M500 1294 C503.5 1310 510 1316.5 526 1320 C510 1323.5 503.5 1330 500 1346 C496.5 1330 490 1323.5 474 1320 C490 1316.5 496.5 1310 500 1294 Z"
              fill="#ede9f7"
            />
          </g>
        </svg>

        {CHAPTERS.map((chapter) => (
          <div
            key={chapter.n}
            className="absolute w-[320px] xl:w-[350px]"
            style={{
              left: `${(chapter.node[0] / 1000) * 100}%`,
              top: `${(chapter.node[1] / 2600) * 100}%`,
              transform:
                chapter.side === "left"
                  ? "translate(calc(-100% - 40px), -50%)"
                  : "translate(40px, -50%)",
            }}
          >
            <span
              aria-hidden="true"
              className={`absolute top-1/2 h-px w-10 -translate-y-1/2 ${
                chapter.side === "left"
                  ? "-right-10 bg-gradient-to-r from-[var(--story-accent)] to-transparent"
                  : "-left-10 bg-gradient-to-l from-[var(--story-accent)] to-transparent"
              }`}
            />
            <ChapterCard chapter={chapter} className="journey-card-d" />
          </div>
        ))}
      </div>

      {/* Mobile / tablet: same chapters on a vertical thread.
          Also the accessible copy on desktop (sr-only there). */}
      {/* pl-7 on phones (node -left-7) keeps the node centred on the
          thread at left 7px while giving cards 8px more width.
          Tablet (md-lg) gets a 2-column grid instead of the stack:
          full-width stacked cards stretched to 640-885px glass slabs
          with one line of copy, while desktop stage cards are
          300-340px. Grid cards are 328px at 768px and 450px at
          1023px, so the chapters keep their composed size and the
          scene halves in height; thread/nodes are phone-only then. */}
      <ol className="relative mt-[5vh] flex flex-col gap-5 pl-7 sm:pl-9 md:grid md:grid-cols-2 md:pl-0 lg:sr-only">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-gradient-to-b from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-deep)] opacity-60 md:hidden"
        />
        {CHAPTERS.map((chapter) => (
          <li key={chapter.n} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-7 top-6 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-[var(--story-accent)] bg-[#150f26] sm:-left-9 md:hidden"
            >
              <span className="h-1 w-1 rounded-full bg-[#ede9f7]" />
            </span>
            <ChapterCard chapter={chapter} className="journey-card-m h-full" />
          </li>
        ))}
      </ol>

      {/* Proof facts compose as units: one centred line on desktop,
          wrapping only between facts on tablet, stacked on phones —
          never a mid-phrase break with a dangling separator. */}
      <p className="journey-proof story-label story-center-track relative mt-[5vh] flex flex-col items-center gap-1 text-center text-[#ede9f7]/60 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-0">
        <span className="whitespace-nowrap">micro1 certified</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">1 year at Apptex Software Solutions</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <span className="whitespace-nowrap">SharkNutrition live in production</span>
      </p>
    </section>
  );
}
