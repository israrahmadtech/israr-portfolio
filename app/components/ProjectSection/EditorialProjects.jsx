"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 3 — Proof, as long scenes (no pin). The heading is a scene of
 * its own: PROOF letters spread and grow with scroll. Each project
 * then owns a full runway (~135vh): media swings in rotated and
 * small, settles huge mid-viewport, recedes turned the other way;
 * the index numeral scales up behind it, text counter-travels.
 * Copy is one line per project — detail lives on /projects.
 * All scroll progress, both directions, transform/opacity only.
 */
const ACCENTS = ["#a678ff", "#c4b5fd", "#8e51ff", "#ddd6fe"];

function Meta({ items }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/50">
      {items.filter(Boolean).join("  ·  ")}
    </p>
  );
}

export default function EditorialProjects({ featured, projects, count }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Heading scene: PROOF letters spread apart and grow as the
      // heading crosses, "not promises." travels against them.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".proj-head", start: "top bottom", end: "bottom top", scrub: 0.7 },
      })
        .fromTo(".proj-head-letter",
          { xPercent: (i) => (2 - i) * 26, yPercent: 46, rotate: (i) => (i - 2) * 5, opacity: 0.25 },
          { xPercent: (i) => (i - 2) * 10, yPercent: -30, rotate: (i) => (2 - i) * 2, opacity: 1, stagger: 0.05, duration: 1 }, 0)
        .fromTo(".proj-head-sub",
          { x: "10vw", opacity: 0.2 },
          { x: "-6vw", opacity: 1, duration: 1 }, 0)
        .fromTo(".proj-head-eyebrow",
          { x: -32, opacity: 0 },
          { x: "5vw", opacity: 1, duration: 1 }, 0);

      gsap.utils.toArray(".proj").forEach((el, i) => {
        const dir = i % 2 === 1 ? 1 : -1;
        const pass = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 };
        // Media scene: swings in small + rotated, settles full-size
        // mid-runway, recedes turned the opposite way. Never frozen.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-media"),
            { scale: 0.82, rotate: -2.6 * dir, x: `${-5 * dir}vw`, y: 90 },
            { scale: 1, rotate: 0, x: "0vw", y: 0, duration: 0.45 })
          .to(el.querySelector(".proj-media"),
            { scale: 0.92, rotate: 1.8 * dir, x: `${4 * dir}vw`, y: -70, duration: 0.55 });
        // Image inside parallaxes deep against the frame.
        gsap.fromTo(el.querySelector(".proj-img"),
          { yPercent: -11, scale: 1.3 },
          { yPercent: 11, scale: 1.3, ease: "none", scrollTrigger: pass });
        // Index numeral grows behind the media, travelling across.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-index"),
            { scale: 0.6, xPercent: -22 * dir, yPercent: 30, opacity: 0.08 },
            { scale: 1.05, xPercent: 0, yPercent: 0, opacity: 0.5, duration: 0.5 })
          .to(el.querySelector(".proj-index"),
            { scale: 1.3, xPercent: 22 * dir, yPercent: -30, opacity: 0.1, duration: 0.5 });
        // Accent glow breathes behind the scene.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-glow"),
            { scale: 0.65, opacity: 0.1 },
            { scale: 1.15, opacity: 0.85, duration: 0.5 })
          .to(el.querySelector(".proj-glow"),
            { scale: 1.4, opacity: 0.15, duration: 0.5 });
        // Text counter-travels; title grows slightly as it passes.
        gsap.fromTo(el.querySelector(".proj-text"),
          { y: 110, opacity: 0.35 },
          { y: -110, opacity: 1, ease: "none", scrollTrigger: pass });
        gsap.fromTo(el.querySelector(".proj-title"),
          { scale: 0.92, transformOrigin: "left bottom" },
          { scale: 1.05, ease: "none", scrollTrigger: pass });
        // Featured typographic panel: title scales inside the frame.
        const panelTitle = el.querySelector(".proj-panel-title");
        if (panelTitle) {
          gsap.fromTo(panelTitle,
            { yPercent: 14, scale: 0.92 },
            { yPercent: -14, scale: 1.08, ease: "none", scrollTrigger: pass });
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const all = [featured, ...projects];

  return (
    <div ref={rootRef}>
      {/* Heading scene */}
      <div className="proj-head relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="proj-head-eyebrow story-eyebrow text-[#ede9f7]/50">
            <span className="text-[var(--story-accent)]">02</span> — Selected work
          </p>
          <Link
            href="/projects"
            className="group py-2 font-mono text-xs uppercase tracking-[0.3em] text-[#ede9f7]"
          >
            All projects ({count}) →
            <span className="mt-2 block h-[2px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] to-[var(--story-accent-soft)] transition-transform duration-500 group-hover:scale-x-50 group-focus-visible:scale-x-50" />
          </Link>
        </div>
        <h2 aria-label="Proof, not promises." className="mt-10 font-display font-black uppercase leading-[0.85] text-[#ede9f7]">
          <span aria-hidden="true" className="block text-[19vw] md:text-[16.5vw]">
            {"Proof".split("").map((ch, i) => (
              <span key={i} className="proj-head-letter inline-block">{ch}</span>
            ))}
          </span>
          <span aria-hidden="true" className="proj-head-sub block pl-[22vw] font-serif text-[9vw] font-normal normal-case italic leading-[1] text-[var(--story-accent)] md:text-[7.5vw]">
            not promises.
          </span>
        </h2>
      </div>

      <div className="mt-[6svh] flex flex-col gap-[14svh] md:mt-[4vh] md:gap-[20vh]">
        {all.map((project, i) => {
          const accent = project.accent || ACCENTS[i % ACCENTS.length];
          const flip = i % 2 === 1;
          const href = project.preview || project.github;
          const outcome = project.outcome || (project.description || "").slice(0, 110);
          return (
            <article key={project.id || project.title} className="proj relative flex min-h-[92svh] items-center md:min-h-[132vh]">
              <div
                aria-hidden="true"
                className="proj-glow pointer-events-none absolute top-[calc(50%-30vw)] h-[60vw] w-[60vw] rounded-full opacity-10"
                style={{
                  [flip ? "right" : "left"]: "-18vw",
                  background: `radial-gradient(circle, ${accent}30 0%, transparent 65%)`,
                }}
              />
              <span
                aria-hidden="true"
                className="proj-index text-outline pointer-events-none absolute -top-[0.1em] z-0 font-display text-[clamp(5rem,17vw,17rem)] font-black leading-none opacity-40"
                style={flip ? { right: "-1vw" } : { left: "-1vw" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative z-10 grid w-full items-end gap-8 md:grid-cols-12">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`proj-media group relative block overflow-hidden ring-1 ring-white/10 transition-[box-shadow] duration-500 hover:ring-[var(--story-accent)]/45 focus-visible:ring-[var(--story-accent)]/70 ${i === 0 ? "md:col-span-9" : "md:col-span-7"} ${flip ? "md:order-2 md:col-start-6" : ""}`}
                  aria-label={`Visit ${project.title}`}
                >
                  {project.image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171126]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 70vw"
                        className="proj-img object-cover grayscale-[30%] transition-[filter] duration-700 group-hover:grayscale-0 group-focus-visible:grayscale-0"
                      />
                    </div>
                  ) : (
                    <div
                      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-[4vw]"
                      style={{ background: `linear-gradient(140deg, ${accent}26, #120d1f 62%)` }}
                    >
                      <Meta items={[project.role, project.year]} />
                      <p className="proj-panel-title font-display text-[clamp(2.4rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#ede9f7]">
                        Shark
                        <br />
                        <span className="font-serif font-normal normal-case italic" style={{ color: accent }}>
                          Nutrition
                        </span>
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/60">
                        www.sharknutrition.pk
                      </p>
                    </div>
                  )}
                  <span
                    className="absolute bottom-4 right-4 flex h-12 w-12 scale-75 items-center justify-center rounded-full text-lg text-[#0a0812] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 max-md:scale-100 max-md:opacity-100"
                    style={{ background: accent }}
                  >
                    ↗
                  </span>
                </a>

                <div className={`proj-text ${i === 0 ? "md:col-span-3" : "md:col-span-4"} ${flip ? "md:order-1 md:col-start-1" : i === 0 ? "" : "md:col-start-9"}`}>
                  <Meta items={[project.role || project.category, project.year]} />
                  <h3 className="proj-title mt-4 font-display text-[clamp(2.1rem,4.2vw,4rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]">
                    {project.title}
                  </h3>
                  {outcome && (
                    <p className="mt-4 max-w-md leading-relaxed text-[#ede9f7]/65">{outcome}</p>
                  )}
                  {project.tech?.length > 0 && (
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ede9f7]/45">
                      {project.tech.slice(0, 3).join(" · ")}
                    </p>
                  )}
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-6 inline-block py-2 font-mono text-xs uppercase tracking-[0.3em] text-[#ede9f7]"
                    >
                      Visit site ↗
                      <span className="mt-2 block h-px w-full origin-left transition-transform duration-500 group-hover:scale-x-50 group-focus-visible:scale-x-50" style={{ background: accent }} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
