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

const FAN = TOOLS.map((_, i) => {
  const y = 70 + i * 78;
  const dip = i % 2 === 0 ? 46 : -38;
  return `M-40 300 C 320 ${300 + dip}, 620 ${y - dip}, 980 ${y} C 1240 ${y + dip / 2}, 1440 ${y + 10}, 1680 ${y - 16}`;
});
const CLOSED = TOOLS.map(
  () => "M-40 300 C 420 296, 900 304, 1680 298"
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
      strands.forEach((line, i) => {
        tl.fromTo(line, { attr: { d: CLOSED[i] } }, { attr: { d: FAN[i] }, duration: 0.42 }, 0)
          .to(line, { attr: { d: CLOSED[i] }, duration: 0.42 }, 0.58);
      });
      tl.fromTo(
        labels,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.035 },
        0.18
      ).to(labels, { opacity: 0, x: -40, duration: 0.3, stagger: 0.035 }, 0.62);
      if (curved) {
        tl.fromTo(
          curved,
          { attr: { startOffset: "2%" } },
          { attr: { startOffset: "34%" }, duration: 1 },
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
      aria-label="Tools I build with"
      className="relative w-full overflow-hidden py-[var(--story-section-y)]"
    >
      <svg
        viewBox="0 0 1640 620"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-[78svh] w-full"
      >
        <defs>
          <path
            id="strand-arc"
            d="M-40 300 C 320 346, 620 24, 980 70 C 1240 93, 1440 80, 1680 54"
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
            strokeOpacity={0.55 - i * 0.045}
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
          style={{ fontSize: 64, letterSpacing: "0.09em" }}
        >
          <textPath className="strand-curved-text" href="#strand-arc" startOffset="18%">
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
      {/* Label pitch matches the fan: strands sit 78 viewBox units
          apart over a 78svh stage (78/620 x 78svh = 9.81svh), so the
          gap is that pitch minus the 1.75rem line box — the old
          fixed 6.2vh gap drifted labels up to 27px off their strand
          on desktop (35px on tall tablets). The fan's nominal centre
          (y 304/620) also rests 0.76svh above the section centre, so
          the list shifts up by that much and every label centres on
          its strand's nominal line at any viewport height. */}
      <ul className="pointer-events-none absolute inset-0 flex -translate-y-[0.76svh] flex-col items-center justify-center gap-[max(0px,calc(9.81svh-1.75rem))]">
        {TOOLS.map((tool) => (
          <li
            key={tool}
            className="strand-label story-center-track font-display text-lg font-bold uppercase tracking-[0.3em] text-[#ede9f7]/85 [--story-tracking-current:0.3em] md:text-xl"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
