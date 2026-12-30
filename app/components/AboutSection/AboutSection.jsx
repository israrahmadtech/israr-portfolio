"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2 — What I build. One statement, full width, revealed word by
 * word as scroll progresses; the last line starts dim and gains the
 * accent colour — it is the payoff, not the least legible line.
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
      gsap.fromTo(
        ".about-accent-word",
        { color: "rgba(237,233,247,0.28)" },
        {
          color: "var(--story-accent)",
          ease: "none",
          stagger: 0.6,
          scrollTrigger: { trigger: ".about-statement", start: "top 62%", end: "bottom 40%", scrub: 0.5 },
        }
      );
      gsap.fromTo(
        ".about-side",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top 65%", end: "top 25%", scrub: 0.5 },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about-section" className="relative w-full bg-gradient-to-b from-[#0a0812] via-[#120d1f] to-[#0a0812] px-[5vw] py-[15vh]">
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ede9f7]/50">
        <span className="text-[var(--story-accent)]">01</span> — What I build
      </p>

      <h2 className="about-statement mt-12 font-display font-extrabold uppercase leading-[0.98] tracking-[-0.01em] text-[#ede9f7]" style={{ fontSize: "clamp(2.6rem, 7.2vw, 7rem)" }}>
        {LINES.map((line, i) => (
          <span key={i} className={`block ${i === 1 ? "pl-[10vw]" : ""} ${i === 2 ? "pl-[4vw] font-serif font-normal normal-case italic tracking-normal" : ""}`}>
            {line.words.map((word, j) => (
              <span key={j} className={`about-word ${line.accent ? "about-accent-word" : ""}`}>
                {word}{" "}
              </span>
            ))}
          </span>
        ))}
      </h2>

      <div className="about-side mt-16 grid gap-10 border-t border-[#ede9f7]/12 pt-10 md:grid-cols-12">
        <p className="max-w-xl text-lg leading-relaxed text-[#ede9f7]/70 md:col-span-6 md:col-start-7">
          Senior Frontend Developer at Apptex Software Solutions. MERN +
          Next.js end to end — database to deployment, with GSAP motion
          that earns its place.
        </p>
        <dl className="grid grid-cols-3 gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ede9f7]/50 md:col-span-6 md:col-start-7 [&>div]:border-t [&>div]:border-[var(--story-accent)]/30 [&>div]:pt-4">
          <div>
            <dt>Base</dt>
            <dd className="mt-2 text-sm normal-case tracking-normal text-[#ede9f7]">Peshawar, PK</dd>
          </div>
          <div>
            <dt>Certified</dt>
            <dd className="mt-2 text-sm normal-case tracking-normal text-[#ede9f7]">SMIT Web Dev</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd className="mt-2 text-sm normal-case tracking-normal text-[#ede9f7]">SaaS + Ecommerce</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
