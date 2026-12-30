"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 3 — Proof, editorial style. Featured project first and large,
 * then alternating offsets with huge index numerals. One quiet tech
 * line, one link, no badges, no pills, no duplicate Preview buttons.
 * Images clip-reveal and parallax as they pass — nothing pinned.
 */
const ACCENTS = ["#38bdf8", "#a678ff", "#ff7a45", "#c4b5fd"];

function Meta({ items }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/50">
      {items.filter(Boolean).join("  ·  ")}
    </p>
  );
}

export default function EditorialProjects({ featured, projects }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".proj").forEach((el) => {
        gsap.fromTo(
          el.querySelector(".proj-media"),
          { clipPath: "inset(12% 6% 12% 6%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 88%", end: "top 38%", scrub: 0.6 },
          }
        );
        gsap.fromTo(
          el.querySelector(".proj-img"),
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.14,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          }
        );
        gsap.fromTo(
          el.querySelector(".proj-index"),
          { yPercent: 24 },
          {
            yPercent: -24,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const all = [featured, ...projects];

  return (
    <div ref={rootRef} className="mt-[10vh] flex flex-col gap-[14vh]">
      {all.map((project, i) => {
        const accent = project.accent || ACCENTS[i % ACCENTS.length];
        const flip = i % 2 === 1;
        const href = project.preview || project.github;
        return (
          <article key={project.id || project.title} className="proj relative">
            <span
              aria-hidden="true"
              className="proj-index text-outline pointer-events-none absolute -top-[0.55em] z-0 font-display text-[clamp(6rem,15vw,15rem)] font-black leading-none opacity-40"
              style={flip ? { right: "-1vw" } : { left: "-1vw" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className={`relative z-10 grid items-end gap-8 md:grid-cols-12 ${i === 0 ? "" : ""}`}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`proj-media group relative block overflow-hidden ring-1 ring-white/10 transition-[box-shadow] duration-500 hover:ring-[var(--story-accent)]/45 ${i === 0 ? "md:col-span-9" : "md:col-span-7"} ${flip ? "md:order-2 md:col-start-6" : ""}`}
                aria-label={`Visit ${project.title}`}
              >
                {project.image ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171126]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 70vw"
                      className="proj-img object-cover grayscale-[30%] transition-[filter] duration-700 group-hover:grayscale-0"
                    />
                  </div>
                ) : (
                  <div
                    className="relative flex aspect-[16/10] w-full flex-col justify-between p-[4vw]"
                    style={{ background: `linear-gradient(140deg, ${accent}26, #120d1f 62%)` }}
                  >
                    <Meta items={[project.role, project.year]} />
                    <p className="font-display text-[clamp(2.4rem,6vw,5.5rem)] font-black uppercase leading-[0.9] text-[#ede9f7]">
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
                  className="absolute bottom-4 right-4 flex h-12 w-12 scale-75 items-center justify-center rounded-full text-lg text-[#0a0812] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100"
                  style={{ background: accent }}
                >
                  ↗
                </span>
              </a>

              <div className={`${i === 0 ? "md:col-span-3" : "md:col-span-4"} ${flip ? "md:order-1 md:col-start-1" : i === 0 ? "" : "md:col-start-9"}`}>
                <Meta items={[project.role || project.category, project.year]} />
                <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-[#ede9f7]/65">
                  {project.outcome || (project.description || "").slice(0, 150)}
                </p>
                {project.tech?.length > 0 && (
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ede9f7]/45">
                    {project.tech.slice(0, 4).join(" · ")}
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
                    <span className="mt-2 block h-px w-full origin-left transition-transform duration-500 group-hover:scale-x-50" style={{ background: accent }} />
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
