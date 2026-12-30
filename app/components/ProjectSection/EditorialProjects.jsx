"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 3 — Proof, as long scenes (no pin). The heading is a scene of
 * its own: PROOF letters spread and grow with scroll. Each project
 * then owns a runway (~90vh): media swings in rotated and
 * small, settles huge mid-viewport, recedes turned the other way;
 * the index numeral scales up behind it, text counter-travels.
 * Copy is one line per project — detail lives on /projects.
 * All scroll progress, both directions, transform/opacity only.
 */
const ACCENTS = ["#a678ff", "#c4b5fd", "#8e51ff", "#ddd6fe"];

function Meta({ items }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/70">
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
          { xPercent: (i) => (2 - i) * 13, yPercent: 34, rotate: (i) => (i - 2) * 3, opacity: 0.3 },
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, stagger: 0.04, duration: 0.45 }, 0)
        .to(".proj-head-letter",
          { xPercent: (i) => (i - 2) * 7, yPercent: -16, rotate: (i) => (2 - i) * 1.5, opacity: 1, stagger: 0.04, duration: 0.55 }, 0.45)
        .fromTo(".proj-head-sub",
          { x: "7vw", opacity: 0.3 },
          { x: "0vw", opacity: 1, duration: 0.45 }, 0)
        .to(".proj-head-sub", { x: "-4vw", opacity: 1, duration: 0.55 }, 0.45)
        .fromTo(".proj-head-eyebrow",
          { x: -32, opacity: 0 },
          { x: "0vw", opacity: 1, duration: 0.3 }, 0)
        .to(".proj-head-eyebrow", { x: "3vw", opacity: 1, duration: 0.7 }, 0.3);

      gsap.utils.toArray(".proj").forEach((el, i) => {
        const dir = i % 2 === 1 ? 1 : -1;
        const pass = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 };
        // Media scene: swings in small + rotated, settles full-size
        // mid-runway, recedes turned the opposite way. Never frozen.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-media"),
            { scale: 0.9, rotate: -1.6 * dir, x: `${-3 * dir}vw`, y: 56 },
            { scale: 1, rotate: 0, x: "0vw", y: 0, duration: 0.45 })
          .to(el.querySelector(".proj-media"),
            { scale: 0.97, rotate: 1 * dir, x: `${2 * dir}vw`, y: -44, duration: 0.55 });
        // Image inside parallaxes deep against the frame.
        gsap.fromTo(el.querySelector(".proj-img"),
          { yPercent: -4, scale: 1.1 },
          { yPercent: 4, scale: 1.1, ease: "none", scrollTrigger: pass });
        // Index numeral grows behind the media, travelling across.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-index"),
            { scale: 0.8, xPercent: -12 * dir, yPercent: 18, opacity: 0 },
            { scale: 1, xPercent: 0, yPercent: 0, opacity: 0.38, duration: 0.5 })
          .to(el.querySelector(".proj-index"),
            { scale: 1.08, xPercent: 12 * dir, yPercent: -18, opacity: 0.12, duration: 0.5 });
        // Accent glow breathes behind the scene.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-glow"),
            { scale: 0.65, opacity: 0.1 },
            { scale: 1.15, opacity: 0.85, duration: 0.5 })
          .to(el.querySelector(".proj-glow"),
            { scale: 1.4, opacity: 0.15, duration: 0.5 });
        // Text counter-travels; title grows slightly as it passes.
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
          .fromTo(el.querySelector(".proj-text"),
            { y: 72, opacity: 0.4 },
            { y: 0, opacity: 1, duration: 0.45 })
          .to(el.querySelector(".proj-text"), { y: -52, opacity: 1, duration: 0.55 });
        gsap.fromTo(el.querySelector(".proj-title"),
          { scale: 0.96, transformOrigin: "left bottom" },
          { scale: 1.02, ease: "none", scrollTrigger: pass });
        // Featured typographic panel: title scales inside the frame.
        const panelTitle = el.querySelector(".proj-panel-title");
        if (panelTitle) {
          gsap.fromTo(panelTitle,
            { yPercent: 7, scale: 0.98 },
            { yPercent: -7, scale: 1.02, ease: "none", scrollTrigger: pass });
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
          <p className="proj-head-eyebrow story-eyebrow text-[#ede9f7]/70">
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
        <h2 aria-label="Proof, not promises." className="mt-8 font-display font-black uppercase leading-[0.85] text-[#ede9f7]">
          <span aria-hidden="true" className="block whitespace-nowrap text-[17vw] md:text-[14vw]">
            {"Proof".split("").map((ch, i) => (
              <span key={i} className="proj-head-letter inline-block">{ch}</span>
            ))}
          </span>
          <span aria-hidden="true" className="proj-head-sub block pl-[18vw] font-serif text-[8vw] font-normal normal-case italic leading-[1] text-[var(--story-accent)] md:text-[6.5vw]">
            not promises.
          </span>
        </h2>
      </div>

      <div className="mt-[4svh] flex flex-col gap-[8svh] md:mt-[3vh] md:gap-[9vh]">
        {all.map((project, i) => {
          const accent = project.accent || ACCENTS[i % ACCENTS.length];
          const flip = i % 2 === 1;
          const href = project.preview || project.github;
          const rawOutcome = project.outcome || project.description || "";
          const outcome = rawOutcome.length > 118
            ? `${rawOutcome.slice(0, 118).replace(/\s+\S*$/, "")}…`
            : rawOutcome;
          return (
            <article key={project.id || project.title} className="proj relative flex min-h-[80svh] items-center md:min-h-[90vh]">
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
                className="proj-index text-outline pointer-events-none absolute -top-[0.05em] z-0 font-display text-[clamp(4.5rem,13vw,13rem)] font-black leading-none opacity-0"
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
                        sizes="(max-width: 768px) 92vw, 58vw"
                        className="proj-img object-contain grayscale-[15%] transition-[filter] duration-700 group-hover:grayscale-0 group-focus-visible:grayscale-0"
                      />
                    </div>
                  ) : (
                    <div
                      className="story-grid relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-[3.5vw]"
                      style={{ background: `linear-gradient(140deg, ${accent}30, #120d1f 62%)` }}
                    >
                      <span
                        aria-hidden="true"
                        className="text-outline pointer-events-none absolute -right-[2%] top-[4%] font-display text-[11vw] font-black uppercase leading-none opacity-35"
                      >
                        SN
                      </span>
                      <div className="relative flex items-start justify-between gap-6">
                        <Meta items={[project.role, project.year]} />
                        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/75">
                          <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: accent }} />
                          Live in production
                        </p>
                      </div>
                      <p className="proj-panel-title relative font-display text-[clamp(2.4rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#ede9f7]">
                        Shark
                        <br />
                        <span className="font-serif font-normal normal-case italic" style={{ color: accent }}>
                          Nutrition
                        </span>
                      </p>
                      <div className="relative">
                        <ul className="grid grid-cols-3 gap-4 border-t border-[#ede9f7]/15 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ede9f7]/75 md:text-[11px]">
                          <li>Storefront<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/55">Next.js, live orders</span></li>
                          <li>Admin<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/55">Its own Next.js server</span></li>
                          <li>Email<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/55">Brevo confirmations</span></li>
                        </ul>
                        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/70">
                          www.sharknutrition.pk
                        </p>
                      </div>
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
                  <Meta items={[project.role || (project.category !== "Top" ? project.category : null), project.year]} />
                  <h3 className="proj-title mt-4 font-display text-[clamp(2.1rem,4.2vw,4rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]">
                    {project.title}
                  </h3>
                  {outcome && (
                    <p className="mt-4 max-w-md leading-relaxed text-[#ede9f7]/80">{outcome}</p>
                  )}
                  {project.tech?.length > 0 && (
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ede9f7]/65">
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
