"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2 — What I build. One statement, full width, revealed word by
 * word as scroll progresses; the last line carries the accent colour
 * and reveals last — it is the payoff, not the least legible line.
 * Lines drift against each other and a violet glow swells as the
 * section crosses the viewport. Nothing settles after entry: each
 * line also parallaxes vertically at its own rate (accent line
 * nearest, moves most), the glow peaks mid-pass and dissolves on
 * exit, and eyebrow/side copy keep drifting after they arrive.
 * Transform/opacity only, scrubbed both directions, no pin.
 */
const LINES = [
  { words: ["Production", "web", "apps."], accent: false },
  { words: ["Admin", "dashboards."], accent: false },
  { words: ["Interfaces", "that", "move."], accent: true },
];

export default function AboutSection() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-word",
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.6,
          scrollTrigger: { trigger: ".about-statement", start: "top 78%", end: "bottom 42%", scrub: 0.5 },
        }
      );
      // Lines drift in opposite directions across the whole pass, so
      // the statement keeps moving with scroll instead of settling
      // once revealed. xPercent of the full-width line ≈ vw drift.
      // Each line also parallaxes vertically at its own rate —
      // yPercent of the line's own height, so the gap change scales
      // with the type and never overlaps on mobile. The accent line
      // is the nearest layer and moves most.
      gsap.utils.toArray(".about-line").forEach((line, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const depth = 6 * (i + 1);
        gsap.fromTo(
          line,
          { xPercent: -1.6 * dir, yPercent: depth },
          {
            xPercent: 1.6 * dir,
            yPercent: -depth,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
          }
        );
      });
      // Glow swells to a mid-pass peak, then dissolves as the act
      // leaves instead of staying at full strength into the exit.
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
        })
        .fromTo(".about-glow", { opacity: 0.15, scale: 0.92 }, { opacity: 1, scale: 1.06, ease: "none", duration: 0.5 }, 0)
        .to(".about-glow", { opacity: 0.35, scale: 1.12, ease: "none", duration: 0.5 }, 0.5);
      // Eyebrow arrives early, then keeps drifting right across the
      // rest of the pass rather than freezing once visible.
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 85%", end: "bottom top", scrub: 0.5 },
        })
        .fromTo(".about-eyebrow", { x: -24, opacity: 0 }, { x: 0, opacity: 1, ease: "none", duration: 0.18 }, 0)
        .to(".about-eyebrow", { x: 14, ease: "none", duration: 0.82 }, 0.18);
      // Side copy rises in, then parallaxes upward against the
      // statement on the way out — a nearer layer, still readable.
      gsap
        .timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "bottom top", scrub: 0.5 },
        })
        .fromTo(".about-side", { y: 60, opacity: 0 }, { y: 0, opacity: 1, ease: "none", duration: 0.25 }, 0)
        .to(".about-side", { y: -28, ease: "none", duration: 0.75 }, 0.25);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about-section" className="relative w-full bg-gradient-to-b from-[#0a0812] via-[#120d1f] to-[#0a0812] px-[var(--story-gutter)] py-[var(--story-section-y)]">
      <div
        aria-hidden="true"
        className="about-glow pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 70% 40%, var(--story-accent-dim), transparent 70%)" }}
      />
      <p className="about-eyebrow story-eyebrow relative text-[#ede9f7]/50">
        <span className="text-[var(--story-accent)]">01</span> — What I build
      </p>

      <h2 className="about-statement relative mt-12 font-display font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-[#ede9f7]" style={{ fontSize: "clamp(1.6rem, 7.2vw, 7rem)" }}>
        {LINES.map((line, i) => (
          <span key={i} className={`about-line block ${i === 1 ? "pl-[10vw]" : ""} ${i === 2 ? "pl-[4vw] font-serif font-normal normal-case italic tracking-normal" : ""} ${line.accent ? "text-[var(--story-accent)]" : ""}`}>
            {line.words.map((word, j) => (
              <span key={j} className="about-word">
                {word}{" "}
              </span>
            ))}
          </span>
        ))}
      </h2>

      <div className="about-side relative mt-16 grid gap-10 border-t border-[#ede9f7]/12 pt-10 md:grid-cols-12">
        <p className="max-w-xl text-lg leading-relaxed text-[#ede9f7]/70 md:col-span-6 md:col-start-7">
          Senior Frontend Developer at Apptex Software Solutions. MERN +
          Next.js end to end — database to deployment, with GSAP motion
          that earns its place.
        </p>
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ede9f7]/50 md:col-span-6 md:col-start-7 [&>div]:border-t [&>div]:border-[var(--story-accent)]/30 [&>div]:pt-4">
          <div>
            <dt>Base</dt>
            <dd className="mt-2 text-sm normal-case tracking-normal text-[#ede9f7]">Peshawar, PK</dd>
          </div>
          <div>
            <dt>Certified</dt>
            <dd className="mt-2 text-sm normal-case tracking-normal text-[#ede9f7]">SMIT Web Dev</dd>
          </div>
          <div className="max-sm:col-span-2">
            <dt>Focus</dt>
            <dd className="mt-2 text-sm normal-case tracking-normal text-[#ede9f7]">SaaS + Ecommerce</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
