"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The through-line: one vertical thread that draws itself as the story
 * scrolls, travelling the whole page and joining every act. Progress is
 * tied to scroll position (scrub), nothing is pinned, and scrolling up
 * rewinds it. The travelling dot is a transform-only group (halo + ring
 * + core, no drop-shadow filter repainting on every scroll tick), and
 * the whole thread breathes in opacity with page progress — quieter
 * over the hero/finale type, present through the middle acts. The
 * viewBox is inset top/bottom so the dot is never clipped by the
 * viewport edge at the very start or end of the story.
 */
export default function ThroughLine() {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);
  const readoutRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(readoutRef.current, { opacity: 1 });

    const path = pathRef.current;
    const length = path.getTotalLength();
    const echo = svgRef.current.querySelector(".story-line-echo");
    gsap.set([path, echo], { strokeDasharray: length, strokeDashoffset: length });

    const draw = gsap.to([path, echo], {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          // Developer readout: exact scroll progress + current act,
          // updated only when the rounded percent changes.
          const pct = Math.round(self.progress * 100);
          if (readoutRef.current && readoutRef.current.dataset.pct !== String(pct)) {
            readoutRef.current.dataset.pct = String(pct);
            const act =
              self.progress < 0.2 ? "act_01 // who" :
              self.progress < 0.44 ? "act_02 // build" :
              self.progress < 0.82 ? "act_03 // proof" : "act_04 // next";
            readoutRef.current.textContent =
              `scroll: ${String(pct).padStart(3, "0")}%  ·  ${act}`;
          }
          const point = path.getPointAtLength(length * self.progress);
          // Dot swells through the middle acts, settles at the ends.
          const s = 1 + 0.9 * Math.sin(self.progress * Math.PI);
          dotRef.current?.setAttribute(
            "transform",
            `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) scale(${s.toFixed(3)})`
          );
        },
      },
    });

    // The thread morphs with the story arc: it thickens (scaleX,
    // transform only), drifts right and gains presence through the
    // middle acts, then thins back for the finale. Both directions.
    const presence = gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      })
      .to(svgRef.current, { opacity: 0.75, scaleX: 2.4, x: 10, transformOrigin: "left center" }, 0)
      .to(svgRef.current, { opacity: 0.42, scaleX: 1, x: 0 }, 1)
      .to(readoutRef.current, { opacity: 0.35 }, 1);

    return () => {
      draw.scrollTrigger?.kill();
      draw.kill();
      presence.scrollTrigger?.kill();
      presence.kill();
    };
  }, []);

  return (
    <>
    <p
      ref={readoutRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 left-[var(--story-gutter)] z-40 hidden font-mono text-[10px] uppercase tracking-[0.25em] text-[#ede9f7]/45 opacity-0 md:block"
    >
      scroll: 000% · act_01 // who
    </p>
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-[1.4vw] top-0 z-0 hidden h-full w-6 opacity-45 md:block"
      viewBox="0 -24 24 1048"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="story-line-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--story-accent-deep)" }} />
          <stop offset="55%" style={{ stopColor: "var(--story-accent)" }} />
          <stop offset="100%" style={{ stopColor: "var(--story-accent-soft)" }} />
        </linearGradient>
      </defs>
      <path
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        stroke="var(--story-line-track)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        className="story-line-echo"
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        transform="translate(5 0)"
        stroke="var(--story-accent)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        ref={pathRef}
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        stroke="url(#story-line-gradient)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g ref={dotRef} transform="translate(12 0)">
        <circle r="7" fill="var(--story-accent)" opacity="0.16" />
        <circle r="4.5" fill="none" stroke="var(--story-accent)" strokeWidth="1" opacity="0.55" />
        <circle r="2.6" fill="var(--story-accent-soft)" />
      </g>
    </svg>
    </>
  );
}
