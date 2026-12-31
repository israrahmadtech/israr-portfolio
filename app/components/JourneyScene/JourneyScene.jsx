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
 * along it like cards on a track: enter tilted and small from the
 * right, enlarge and straighten at centre while their one line of
 * copy resolves, exit tilted to the left. A large soft orb rides
 * the wire and indexes the chapter list at the left. Huge type,
 * almost no copy, no glass boxes, no nodes/arrows/glow trail.
 * Scroll up reverses everything. Pin is used ONLY here, for the
 * cards sequence (as on the reference); the rest of the page
 * keeps moving. Mobile/reduced-motion/no-JS: chapters stacked,
 * static and readable.
 */
const CHAPTERS = [
  { n: "01", title: "The Beginning", copy: "A 17-month course. Curiosity became craft." },
  { n: "02", title: "The Exploration", copy: "React, Next.js, GSAP — learning to building." },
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

        const placeOrb = (p) => {
          const pt = wire.getPointAtLength(len * p);
          const w = stage.clientWidth;
          const h = stage.clientHeight;
          gsap.set(orb, {
            x: (pt.x / 1600) * w,
            y: (pt.y / 900) * h,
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
            end: "+=2800",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => placeOrb(tl.progress()),
          },
        });

        // The wire deepens its wave across the whole sequence and
        // the orb rides it from left edge to right.
        tl.to(wire, { attr: { d: WIRE_B }, duration: 1 }, 0)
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

        // Each chapter rides the wire: in from the right tilted,
        // composed at centre, out to the left tilted the other way.
        panels.forEach((panel, i) => {
          const at = i * 0.25;
          const copy = panel.querySelector(".journey-panel-copy");
          tl.fromTo(
            panel,
            { x: "58vw", rotate: -13, scale: 0.8, opacity: 0 },
            { x: "26vw", rotate: -8, scale: 0.9, opacity: 0.85, duration: 0.06 },
            at
          )
            .to(panel, { x: 0, rotate: -2, scale: 1, opacity: 1, duration: 0.07 }, at + 0.06)
            .fromTo(copy, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.04 }, at + 0.1)
            .to(copy, { opacity: 0, y: -12, duration: 0.04 }, at + 0.17)
            .to(panel, { x: "-26vw", rotate: 5, scale: 0.9, opacity: 0.85, duration: 0.06 }, at + 0.15)
            .to(panel, { x: "-58vw", rotate: 12, scale: 0.8, opacity: 0, duration: 0.04 }, at + 0.21);

          // Index: only the chapter at centre is bright.
          tl.to(indexItems[i], { opacity: 1, duration: 0.05 }, at + 0.08).to(
            indexItems[i],
            { opacity: 0.32, duration: 0.05 },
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
      <p className="story-eyebrow relative text-[#ede9f7]/70">
        <span className="text-[var(--story-accent)]">02</span> — The journey
      </p>
      <h2
        id="journey-heading"
        className="story-display story-optical story-head-gap relative font-display text-[clamp(2.2rem,5.5vw,4.8rem)] font-extrabold uppercase leading-[0.98] text-[#ede9f7]"
      >
        How I got{" "}
        <span className="story-serif story-serif-accent text-[var(--story-accent)]">
          here.
        </span>
      </h2>
      <p className="story-label relative mt-4 text-[#ede9f7]/50">
        micro1 certified · 1 year at Apptex Software Solutions · SharkNutrition live
      </p>

      {/* Pinned stage (desktop): wire, orb, index, travelling chapters.
          Without JS / reduced motion the chapters simply stack. */}
      <div className="journey-stage relative mt-[2vh]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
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
          className="journey-orb pointer-events-none absolute left-0 top-0 hidden h-28 w-28 rounded-full lg:block"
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
            className="journey-panel relative mx-auto w-full max-w-[760px] py-14 text-center lg:py-0"
          >
            <p
              aria-hidden="true"
              className="text-outline pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(9rem,22vw,19rem)] font-extrabold leading-none opacity-25"
            >
              {chapter.n}
            </p>
            <h3 className="relative font-display text-[clamp(2.6rem,6.5vw,6rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]">
              {chapter.title}
            </h3>
            <p className="journey-panel-copy relative mx-auto mt-5 max-w-[46ch] text-[clamp(1rem,1.4vw,1.25rem)] leading-relaxed text-[#ede9f7]/70">
              {chapter.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
