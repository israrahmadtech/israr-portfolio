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
    const echo = svgRef.current.querySelector(".story-line-echo");
    const track = svgRef.current.querySelector(".story-line-track");
    const ticks = svgRef.current.querySelectorAll(".story-line-tick");
    const bar = readoutRef.current?.querySelector(".story-readout-bar");
    let progress = 0;

    // The thread morphs: a calm S over the hero, a wide swing through
    // the middle acts, straightening for the finale. Same command
    // structure in both shapes, so GSAP interpolates the curve itself.
    const CALM = "M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000";
    const WIDE = "M12 0 C 34 180, -10 340, 12 520 C 34 700, -10 860, 12 1000";

    const placeDot = () => {
      const length = path.getTotalLength();
      gsap.set([path, echo], {
        strokeDasharray: length,
        strokeDashoffset: length * (1 - progress),
      });
      const point = path.getPointAtLength(length * progress);
      // Dot swells through the middle acts, settles at the ends.
      const s = 1 + 0.9 * Math.sin(progress * Math.PI);
      dotRef.current?.setAttribute(
        "transform",
        `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) scale(${s.toFixed(3)})`
      );
      // Act ticks flare as the dot passes their boundary, then dim —
      // progress-tied, so scrolling up rewinds the flare too.
      ticks.forEach((tick) => {
        const at = Number(tick.dataset.at);
        const near = Math.max(0, 1 - Math.abs(progress - at) / 0.05);
        tick.setAttribute("opacity", (0.25 + 0.75 * near).toFixed(3));
        tick.setAttribute("r", (2 + 2.2 * near).toFixed(2));
      });
      if (bar) bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };
    placeDot();

    const morph = gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: placeDot,
        },
      })
      .to([path, echo, track], { attr: { d: WIDE }, duration: 0.55 }, 0)
      .to([path, echo, track], { attr: { d: CALM }, duration: 0.45 }, 0.55);

    const draw = gsap.to(
      {},
      {
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          progress = self.progress;
          // Developer readout: exact scroll progress + current act,
          // updated only when the rounded percent changes.
          const pct = Math.round(self.progress * 100);
          if (readoutRef.current && readoutRef.current.dataset.pct !== String(pct)) {
            readoutRef.current.dataset.pct = String(pct);
            const act =
              self.progress < 0.21 ? "act_01 // who" :
              self.progress < 0.39 ? "act_02 // build" :
              self.progress < 0.79 ? "act_03 // proof" : "act_04 // next";
            const label = readoutRef.current.querySelector(".story-readout-text");
            if (label) {
              label.textContent =
                `scroll: ${String(pct).padStart(3, "0")}%  ·  ${act}`;
            }
          }
          placeDot();
        },
      },
      }
    );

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
      .to(svgRef.current, { opacity: 0.7, scaleX: 1.6, x: 6, transformOrigin: "left center", duration: 0.5 }, 0)
      .to(svgRef.current, { opacity: 0.5, scaleX: 1, x: 0, duration: 0.5 }, 0.5)
      .to(readoutRef.current, { opacity: 0.85, duration: 0.5 }, 0.5);

    return () => {
      morph.scrollTrigger?.kill();
      morph.kill();
      draw.scrollTrigger?.kill();
      draw.kill();
      presence.scrollTrigger?.kill();
      presence.kill();
    };
  }, []);

  return (
    <>
    <div
      ref={readoutRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 right-[var(--story-gutter)] z-40 hidden rounded-sm bg-[#0a0812]/75 px-3 py-2 text-right font-mono text-[10px] uppercase tracking-[0.25em] text-[#ede9f7]/70 opacity-0 md:block"
    >
      <p className="story-readout-text">scroll: 000% · act_01 // who</p>
      <span className="ml-auto mt-2 block h-px w-44 bg-[#ede9f7]/20">
        <span className="story-readout-bar block h-full origin-left scale-x-0 bg-gradient-to-r from-[var(--story-accent-deep)] to-[var(--story-accent-soft)]" />
      </span>
    </div>
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-[1.4vw] top-0 z-0 hidden h-full w-6 overflow-visible opacity-45 md:block"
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
        className="story-line-track"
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
      {/* Act-boundary ticks: flare as the travelling dot passes */}
      <circle className="story-line-tick" data-at="0.21" cx="15" cy="210" r="2" fill="var(--story-accent)" opacity="0.25" />
      <circle className="story-line-tick" data-at="0.39" cx="9" cy="390" r="2" fill="var(--story-accent)" opacity="0.25" />
      <circle className="story-line-tick" data-at="0.79" cx="9" cy="790" r="2" fill="var(--story-accent)" opacity="0.25" />
      <g ref={dotRef} transform="translate(12 0)">
        <circle r="7" fill="var(--story-accent)" opacity="0.16" />
        <circle r="4.5" fill="none" stroke="var(--story-accent)" strokeWidth="1" opacity="0.55" />
        <circle r="2.6" fill="var(--story-accent-soft)" />
      </g>
    </svg>
    </>
  );
}
