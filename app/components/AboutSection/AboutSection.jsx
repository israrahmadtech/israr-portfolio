"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2 — What I build, a long statement scene (no pin).
 * Biography/detail lives on the About page; here the statement IS
 * the content. Words rise and un-rotate one by one with scroll,
 * lines travel across the viewport against each other, the accent
 * line grows toward the viewer, then three giant outlined rows —
 * STOREFRONTS / DASHBOARDS / MOTION — cross in opposite directions
 * over the runway. All scroll progress, both directions.
 */
const LINES = [
  { words: ["Production", "web", "apps."], accent: false },
  { words: ["Admin", "dashboards."], accent: false },
  { words: ["Interfaces", "that", "move."], accent: true },
];

const ROWS = [
  { word: "Storefronts", outline: true },
  { word: "Dashboards", outline: false },
  { word: "Motion", outline: true },
];

export default function AboutSection() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Words build the statement: each rises, un-rotates and gains
      // full opacity in sequence as scroll progresses — and sinks
      // back in reverse order on scroll up.
      gsap.fromTo(
        ".about-word",
        { opacity: 0.08, yPercent: 70, rotate: 5, scale: 0.9 },
        {
          opacity: 1, yPercent: 0, rotate: 0, scale: 1,
          ease: "none", stagger: 0.55,
          scrollTrigger: { trigger: ".about-statement", start: "top 88%", end: "bottom 30%", scrub: 0.6 },
        }
      );
      // Lines travel boldly against each other across the whole
      // pass; the accent line also grows — nearest layer.
      gsap.utils.toArray(".about-line").forEach((line, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(line,
          { x: `${-5 * dir}vw`, yPercent: 10 * (i + 1), ...(i === 2 ? { scale: 0.96, transformOrigin: "left center" } : {}) },
          {
            x: `${5 * dir}vw`, yPercent: -10 * (i + 1),
            ...(i === 2 ? { scale: 1.1 } : {}),
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
      });
      // Violet mood swells mid-act, dissolves on exit.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      })
        .fromTo(".about-glow", { opacity: 0.1, scale: 0.85 }, { opacity: 1, scale: 1.15, duration: 0.5 }, 0)
        .to(".about-glow", { opacity: 0.25, scale: 1.3, duration: 0.5 }, 0.5);
      // Eyebrow arrives, then keeps travelling right.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top 85%", end: "bottom top", scrub: 0.5 },
      })
        .fromTo(".about-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.15 }, 0)
        .to(".about-eyebrow", { x: "6vw", duration: 0.85 }, 0.15);
      // The one-line beat + rule draw themselves with scroll.
      gsap.fromTo(".about-beat",
        { x: "-6vw", opacity: 0.15 },
        {
          x: "4vw", opacity: 1, ease: "none",
          scrollTrigger: { trigger: ".about-beat", start: "top bottom", end: "bottom 35%", scrub: 0.6 },
        });
      gsap.fromTo(".about-rule",
        { scaleX: 0 },
        {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: ".about-rule", start: "top bottom", end: "top 40%", scrub: 0.6 },
        });
      // Giant rows cross the runway in opposite directions, each
      // peaking in opacity mid-viewport.
      gsap.utils.toArray(".about-row").forEach((row, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.7 },
        })
          .fromTo(row,
            { x: `${16 * dir}vw`, opacity: 0.15, rotate: 1.5 * dir },
            { x: "0vw", opacity: 0.95, rotate: 0, duration: 0.5 })
          .to(row, { x: `${-16 * dir}vw`, opacity: 0.15, rotate: -1.5 * dir, duration: 0.5 });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about-section" className="relative w-full overflow-hidden bg-gradient-to-b from-[#0a0812] via-[#120d1f] to-[#0a0812] px-[var(--story-gutter)] py-[var(--story-section-y)]">
      <div
        aria-hidden="true"
        className="about-glow pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 70% 40%, var(--story-accent-dim), transparent 70%)" }}
      />
      <p className="about-eyebrow story-eyebrow relative text-[#ede9f7]/50">
        <span className="text-[var(--story-accent)]">01</span> — What I build
      </p>

      <h2 className="about-statement relative mt-14 font-display font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-[#ede9f7]" style={{ fontSize: "clamp(1.7rem, 7.6vw, 7.5rem)" }}>
        {LINES.map((line, i) => (
          <span key={i} className={`about-line block ${i === 1 ? "pl-[6vw]" : ""} ${i === 2 ? "pl-[3vw] font-serif font-normal normal-case italic tracking-normal" : ""} ${line.accent ? "text-[var(--story-accent)]" : ""}`}>
            {line.words.map((word, j) => (
              <span key={j} className="about-word inline-block">
                {word}
                {j < line.words.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </span>
        ))}
      </h2>

      <p className="about-beat relative mt-[10vh] font-serif text-[clamp(1.5rem,3.4vw,2.8rem)] italic text-[#ede9f7]/80">
        Database to <span className="text-[var(--story-accent)]">deployment.</span>
      </p>
      <div aria-hidden="true" className="about-rule relative mt-8 h-[2px] origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-transparent" />

      {/* Runway rows: what he builds, as travelling type, not prose */}
      <div aria-hidden="true" className="story-grid relative mt-[16vh] flex flex-col gap-[7vh] py-[6vh] md:gap-[10vh]">
        {ROWS.map((row) => (
          <p
            key={row.word}
            className={`about-row whitespace-nowrap text-center font-display text-[13.5vw] font-black uppercase leading-[0.9] md:text-[11.5vw] ${row.outline ? "text-outline" : "text-[#ede9f7]"}`}
          >
            {row.word}
          </p>
        ))}
      </div>
    </section>
  );
}
