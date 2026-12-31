"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The thread fans into strands (reference study 2026-12-31): one
 * hairline splits into seven, each strand carrying one tool, then
 * they converge again into the finale. Curved display text rides
 * the top strand's arc. No pin — the fan opens and closes purely
 * from scroll progress, both directions. Labels only; the detail
 * lives on the About page.
 */
const TOOLS = ["Next.js", "React", "GSAP", "TypeScript", "Node.js", "MongoDB", "Tailwind"];

// Fan rests inside the stage (y 80..512 of 620; the old 70..616
// put the last strand on the bottom edge) and converges at x=140,
// on-screen, instead of a point off the left edge.
const FAN = TOOLS.map((_, i) => {
  const y = 80 + i * 72;
  const dip = i % 2 === 0 ? 34 : -28;
  return `M140 296 C 420 ${296 + dip}, 700 ${y - dip}, 1020 ${y} C 1260 ${y + dip / 2}, 1460 ${y + 8}, 1680 ${y - 12}`;
});
const CLOSED = TOOLS.map(
  () => "M140 296 C 520 292, 980 300, 1680 294"
);

export default function Strands() {
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const strands = rootRef.current.querySelectorAll(".strand-line");
      const labels = rootRef.current.querySelectorAll(".strand-label");
      const curved = rootRef.current.querySelector(".strand-curved-text");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      // Timeline time equals scroll progress exactly (ends 1.00):
      // the old label exit (0.68 + 0.25 + 6 x 0.03 stagger) ran to
      // 1.11, stretching every other tween, so the fan plateau and
      // the all-labels-readable dwell shrank to ~11% of the pass
      // and the last label only finished entering as the fan was
      // already closing. Now the fan opens 0-0.40, holds its
      // plateau to 0.60 and closes by 1.00, while every label is
      // fully readable 0.38-0.70 — the whole centred stretch of
      // the pass — instead of fading while the strands are open.
      strands.forEach((line, i) => {
        tl.fromTo(line, { attr: { d: CLOSED[i] } }, { attr: { d: FAN[i] }, duration: 0.4 }, 0)
          .to(line, { attr: { d: CLOSED[i] }, duration: 0.4 }, 0.6);
      });
      tl.fromTo(
        labels,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.18, stagger: 0.02 },
        0.08
      ).to(labels, { opacity: 0, x: -40, duration: 0.18, stagger: 0.02 }, 0.7);
      if (curved) {
        tl.fromTo(
          curved,
          { attr: { startOffset: "4%" } },
          { attr: { startOffset: "16%" }, duration: 1 },
          0
        );
      }
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="strands"
      aria-labelledby="strands-heading"
      className="relative w-full overflow-hidden py-[var(--story-section-y)]"
    >
      {/* sr-only heading, same as RolesRail: a named landmark with
          no heading is skipped by heading navigation, and the fan
          labels are the visual — no visible title competing. */}
      <h2 id="strands-heading" className="sr-only">
        Tools I build with
      </h2>
      <svg
        viewBox="0 0 1640 620"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-[68svh] w-full"
      >
        <defs>
          <path
            id="strand-arc"
            d="M140 296 C 420 330, 700 52, 1020 80 C 1260 97, 1460 88, 1680 68"
            fill="none"
          />
        </defs>
        {FAN.map((d, i) => (
          <path
            key={i}
            className="strand-line"
            d={d}
            fill="none"
            stroke="#ede9f7"
            strokeOpacity={0.34 - i * 0.03}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* Curved text only where the non-uniform SVG scale stays near
            1:1 (wide desktop). Below that preserveAspectRatio="none"
            squashes glyphs horizontally — 4.5x on phones, 1.55x at
            1024px — so smaller screens get the HTML caption below
            instead of tall, unreadable letters. */}
        <text
          className="hidden fill-[#ede9f7] font-display font-extrabold uppercase min-[1440px]:block"
          style={{ fontSize: 44, letterSpacing: "0.09em" }}
        >
          <textPath className="strand-curved-text" href="#strand-arc" startOffset="10%">
            Still building — still evolving
          </textPath>
        </text>
      </svg>
      {/* Same line as the curved text, undistorted, for every width
          where the SVG scale would squash it. One centred line:
          clamp keeps it inside the 320px content edge. */}
      <p className="story-center-track pointer-events-none absolute inset-x-0 top-[4svh] text-center font-display text-[clamp(0.65rem,3.2vw,0.875rem)] font-extrabold uppercase tracking-[0.18em] text-[#ede9f7] [--story-tracking-current:0.18em] min-[1440px]:hidden">
        Still building — still evolving
      </p>
      {/* Label pitch matches the fan: strands sit 72 viewBox units
          apart over the 68svh stage (72/620 x 68svh = 7.90svh), so
          the gap is that pitch minus the 36px label pill (leading-6
          24px + py-1.5 12px, pinned explicitly below — text-lg's
          default 28px line made the pill 40px and drifted the outer
          labels ~12px off their strand centre). The fan's nominal
          centre also rests above the section centre, so the list
          shifts up and every label centres on its strand's nominal
          line at any viewport height. */}
      <ul className="pointer-events-none absolute inset-0 flex -translate-y-[0.66svh] flex-col items-center justify-center gap-[max(0px,calc(7.9svh-2.25rem))]">
        {TOOLS.map((tool) => (
          <li
            key={tool}
            className="strand-label story-center-track rounded-full bg-[#0a0812]/88 px-5 py-1.5 font-display text-lg font-bold uppercase leading-6 tracking-[0.3em] text-[#ede9f7] [--story-tracking-current:0.3em] md:text-xl"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
