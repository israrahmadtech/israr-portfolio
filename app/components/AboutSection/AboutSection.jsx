import React from "react";

/**
 * Act 2 — What I build. Three big lines, nothing else. The old version
 * stacked a paragraph over a six-card feature grid; the grid and its
 * copy still live in features-section-demo-1.jsx if ever needed again.
 */
function AboutSection() {
  return (
    <section id="about-section" className="w-full px-[8vw] py-[18vh]">
      <p className="font-mono text-xs tracking-[0.35em] text-[var(--story-accent)]">
        WHAT I BUILD
      </p>
      <h2
        className="mt-10 font-bold leading-[1.05] tracking-tight"
        style={{ fontSize: "clamp(2.2rem, 5.5vw, 5rem)" }}
      >
        Production web apps.
        <br />
        Admin dashboards.
        <br />
        <span className="text-zinc-400 dark:text-zinc-500">
          Interfaces that move.
        </span>
      </h2>
      <p className="mt-10 max-w-xl text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">
        Senior Frontend Developer at Apptex Software Solutions. MERN +
        Next.js, end to end — database to deployment.
      </p>
    </section>
  );
}

export default AboutSection;
