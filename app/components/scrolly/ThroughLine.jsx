"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The through-line: one vertical thread that draws itself as the story
 * scrolls, travelling the whole page and joining every act. Progress is
 * tied to scroll position (scrub), nothing is pinned, and scrolling up
 * rewinds it. Transform/opacity/stroke only.
 */
export default function ThroughLine() {
  const pathRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const path = pathRef.current;
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          const point = path.getPointAtLength(length * self.progress);
          gsap.set(dotRef.current, { attr: { cx: point.x, cy: point.y } });
        },
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed left-[1.4vw] top-0 z-0 hidden h-full w-6 opacity-45 md:block"
      viewBox="0 0 24 1000"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        stroke="var(--story-line-track)"
        strokeWidth="1"
      />
      <path
        ref={pathRef}
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        stroke="var(--story-accent)"
        strokeWidth="1.5"
      />
      <circle ref={dotRef} cx="12" cy="0" r="3.5" fill="var(--story-accent)" style={{ filter: "drop-shadow(0 0 6px rgba(166,120,255,.9))" }} />
    </svg>
  );
}
