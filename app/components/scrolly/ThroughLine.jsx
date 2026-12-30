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

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const path = pathRef.current;
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const draw = gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          const point = path.getPointAtLength(length * self.progress);
          dotRef.current?.setAttribute(
            "transform",
            `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`
          );
        },
      },
    });

    // Presence follows the story arc, scrubbed both directions.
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
      .to(svgRef.current, { opacity: 0.6 })
      .to(svgRef.current, { opacity: 0.38 });

    return () => {
      draw.scrollTrigger?.kill();
      draw.kill();
      presence.scrollTrigger?.kill();
      presence.kill();
    };
  }, []);

  return (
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
  );
}
