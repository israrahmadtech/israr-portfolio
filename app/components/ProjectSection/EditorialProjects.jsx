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
 * text counter-travels against it.
 * Copy is one line per project — detail lives on /projects.
 * All scroll progress, both directions, transform/opacity only.
 */
const ACCENTS = ["#a678ff", "#c4b5fd", "#8e51ff", "#ddd6fe"];

function Meta({ items }) {
  return (
    <p className="story-label text-[#ede9f7]/70">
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
      // Letter tweens are sized around their stagger (4 x 0.04):
      // 0.26 + 0.16 lands every letter composed at 0.42, the word
      // then DWELLS composed until 0.54, and 0.54 + 0.16 + 0.30
      // ends the exit exactly at 1. Entry used to end at 0.45 with
      // exit starting in the same instant, so PROOF never rested
      // composed — the same defect the project scenes fixed with
      // their 0.46-0.54 plateau. A violet copy of each glyph fills
      // in as its letter lands (opacity only, overlay registered on
      // the glyph), peaking through the dwell, then settling to a
      // tint on exit; white heading without JS / reduced motion.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".proj-head", start: "top bottom", end: "bottom top", scrub: 0.7 },
      })
        .fromTo(".proj-head-letter",
          { xPercent: (i) => (2 - i) * 13, yPercent: 34, rotate: (i) => (i - 2) * 3, opacity: 0.3 },
          { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, stagger: 0.04, duration: 0.26 }, 0)
        .to(".proj-head-letter",
          { xPercent: (i) => (i - 2) * 7, yPercent: -16, rotate: (i) => (2 - i) * 1.5, opacity: 1, stagger: 0.04, duration: 0.30 }, 0.54)
        .fromTo(".proj-head-fill",
          { opacity: 0 },
          { opacity: 0.85, stagger: 0.04, duration: 0.26 }, 0)
        .to(".proj-head-fill",
          { opacity: 0.35, stagger: 0.04, duration: 0.30 }, 0.54)
        // Sub-line and eyebrow arrive and HOLD aligned with the
        // heading. They used to keep drifting after composing
        // (sub -4vw, eyebrow +3vw to the end of the pass), so the
        // heading screen never rested and the eyebrow ended
        // misaligned with the PROOF edge — several things moving
        // at once on one screen. Only the letters spread on exit.
        .fromTo(".proj-head-sub",
          { x: "7vw", opacity: 0.3 },
          { x: "0vw", opacity: 1, duration: 0.42 }, 0)
        .fromTo(".proj-head-eyebrow",
          { x: -32, opacity: 0 },
          { x: "0vw", opacity: 1, duration: 0.3 }, 0)
        // "All projects" counter-travels against the eyebrow so the
        // heading's top row composes from both edges instead of the
        // link sitting static at full opacity while everything else
        // builds. Same timing as the eyebrow, mirrored vectors;
        // reverses exactly on scroll up, static without JS.
        .fromTo(".proj-head-all",
          { x: 32, opacity: 0.3 },
          { x: "0vw", opacity: 1, duration: 0.3 }, 0);

      gsap.utils.toArray(".proj").forEach((el, i) => {
        const dir = i % 2 === 1 ? 1 : -1;
        const pass = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 };
        // One scrub clock for the whole project scene. Media
        // and text used to run as eight separate
        // ScrollTriggers (ten on the featured panel) with the same
        // trigger/scrub; merging them into a single timeline
        // guarantees they can never drift out of sync with each
        // other (separate scrub smoothing could) and cuts the rest
        // of the scroll callbacks per project. Every tween
        // below carries an explicit position on the 0-1 pass, so the
        // composed dwell runs 0.46-0.54 (see media scene below).
        // invalidateOnRefresh keeps measured values exact after resize.
        const scene = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { ...pass, invalidateOnRefresh: true },
        });
        const media = el.querySelector(".proj-media");
        // Media scene: swings in small + rotated, settles full-size,
        // DWELLS composed 0.46-0.54, then recedes turned the other
        // way. The dwell is the point: entry used to end at 0.45 and
        // exit begin in the same instant, so the scene never rested
        // composed — and on desktop the featured panel's bottom edge
        // was still ~16px below the fold at that instant (media
        // 1288x805 in a 920px article, pass 1879px: fully in view
        // only between progress 0.459 and 0.541 at 1920x959). The
        // 0.46-0.54 plateau sits inside that window, so the whole
        // panel is on screen and readable for ~150px of scroll
        // while the image parallax keeps moving inside it — dwell,
        // not a frozen screen, and no pin.
        scene
          .fromTo(media,
            { scale: 0.97, x: `${-2 * dir}vw`, y: 40 },
            { scale: 1, x: "0vw", y: 0, duration: 0.46 }, 0)
          .to(media,
            { scale: 0.99, x: `${1 * dir}vw`, y: -28, duration: 0.46 }, 0.54);
        // Image inside parallaxes deep against the frame. Guarded:
        // the featured panel has no screenshot, and a null target
        // only earns a GSAP console warning.
        const img = el.querySelector(".proj-img");
        if (img) {
          scene.fromTo(img,
            { yPercent: -4, scale: 1.1 },
            { yPercent: 4, scale: 1.1, duration: 1 }, 0);
        }
        // Text counter-travels as one column while its two lines —
        // title, then Visit link — compose from opposite diagonals
        // (multi-directional entry, mirrored per project side): the
        // title slides in from the media's side, the link from the
        // far side, both rising. The clean pass cut the column to
        // two lines, so the stagger is re-sized for two children
        // (0.37 + 0.09 = 0.46) and lands at full opacity exactly
        // when the media composes, then holds readable through
        // the exit. Title keeps its own scale tween below; GSAP
        // merges the transform components. Reverses exactly on
        // scroll up; static full text without JS. autoAlpha, not
        // opacity, so the not-yet-composed Visit link is out of the
        // keyboard tab order instead of invisible-but-focusable.
        scene
          .fromTo(el.querySelector(".proj-text"),
            { y: 72 },
            { y: 0, duration: 0.46 }, 0)
          .to(el.querySelector(".proj-text"), { y: -52, duration: 0.46 }, 0.54)
          .fromTo(el.querySelectorAll(".proj-text > *"),
            { x: (i) => (i === 0 ? 34 : -34) * dir, y: 26, autoAlpha: 0 },
            { x: 0, y: 0, autoAlpha: 1, duration: 0.37, stagger: 0.09 }, 0);
        // Title settles at its authored size by the compose moment
        // and holds. It used to scale 0.96 -> 1.02 across the whole
        // pass, so the text column never rested at its real size
        // during the dwell — one more thing moving on the screen.
        scene.fromTo(el.querySelector(".proj-title"),
          { scale: 0.96, transformOrigin: "left bottom" },
          { scale: 1, duration: 0.46 }, 0);
        // Featured typographic panel: title scales inside the frame
        // and the data rows compose in reading order, landing full
        // opacity with the media at 0.46 (0.28 + 3 x 0.06).
        // Row rise is 12px so it stays inside the panel's 3.5vw
        // phone padding (13.65px at 390px) and never clips.
        const panelTitle = el.querySelector(".proj-panel-title");
        if (panelTitle) {
          // Panel title settles by compose and holds at its
          // authored value instead of travelling the whole pass.
          scene.fromTo(panelTitle,
            { yPercent: 7, scale: 0.98 },
            { yPercent: 0, scale: 1, duration: 0.46 }, 0);
          scene
            .fromTo(el.querySelectorAll(".proj-panel-data > *, .proj-panel-url"),
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.28, stagger: 0.06 }, 0)
            .to(el.querySelectorAll(".proj-panel-data > *, .proj-panel-url"),
              { opacity: 1, duration: 0.46 }, 0.54);
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const all = [featured, ...projects];

  return (
    <section ref={rootRef} aria-labelledby="proof-heading" className="relative z-10">
      {/* Heading scene */}
      <div className="proj-head relative">
        {/* Baseline, not end: items-end aligned the eyebrow's bottom
            with the link's underline, resting its glyphs ~18px below
            the "All projects" text on the same row. Baseline puts
            both mono voices on one line; the row height is still the
            link's, so PROOF below does not move. */}
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <p className="proj-head-eyebrow story-eyebrow text-[#ede9f7]/70">
            Selected work
          </p>
          <Link
            href="/projects"
            className="proj-head-all story-action group py-2 text-[#ede9f7]"
          >
            All projects ({count}) <span aria-hidden="true">→</span>
            <span className="story-action-rule" />
          </Link>
        </div>
        <h2 id="proof-heading" aria-label="Proof, not promises." className="story-display story-head-gap font-display font-black uppercase leading-[0.85] text-[#ede9f7]">
          <span aria-hidden="true" className="story-optical block whitespace-nowrap text-[15vw] md:text-[11vw]">
            {"Proof".split("").map((ch, i) => (
              <span key={i} className="proj-head-letter relative inline-block">
                {ch}
                <span aria-hidden="true" className="proj-head-fill absolute left-0 top-0 text-[var(--story-accent)] opacity-0">{ch}</span>
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="proj-head-sub story-serif block pl-[12vw] text-[7vw] leading-[1] text-[var(--story-accent)] md:text-[5vw]">
            not promises.
          </span>
        </h2>
      </div>

      {/* Editorial columns start at lg: at tablet widths the 9/3 split
          squeezed text into a narrow tower, so media stacks full-width
          there; the featured panel is 4/3 on phones so its meta/title/
          data rows compose instead of cropping inside 16/10. */}
      <div className="mt-[3svh] flex flex-col gap-[6svh] lg:mt-[2vh] lg:gap-[6vh]">
        {all.map((project, i) => {
          const accent = project.accent || ACCENTS[i % ACCENTS.length];
          const flip = i % 2 === 1;
          const href = project.preview || project.github;
          return (
            <article key={project.id || project.title} className="proj relative flex items-center py-[4svh]">
              <div className="relative z-10 grid w-full items-end gap-8 lg:grid-cols-12">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`proj-media group relative block overflow-hidden ring-1 ring-white/10 hover:ring-[var(--story-accent)]/45 focus-visible:ring-[var(--story-accent)]/70 ${i === 0 ? "lg:col-span-8" : "lg:col-span-7"} ${flip ? "lg:order-2 lg:col-start-6" : ""}`}
                  aria-label={`Visit ${project.title} (opens in a new tab)`}
                >
                  {project.image ? (
                    // Hover zoom lives on this wrapper, not the image:
                    // GSAP owns .proj-img's transform for parallax, so a
                    // CSS scale there would be overridden. 1.02 only —
                    // screenshots stay essentially uncropped.
                    <div className="proj-media-inner relative aspect-[16/10] w-full overflow-hidden bg-[#171126] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-visible:scale-[1.02]">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes={i === 0 ? "(max-width: 1023px) 88vw, 60vw" : "(max-width: 1023px) 88vw, 53vw"}
                        className="proj-img object-contain"
                      />
                      {/* Violet wash lifts on hover/focus via opacity
                          (compositor) instead of a filter transition
                          repainting the full screenshot. */}
                      <span aria-hidden="true" className="proj-wash pointer-events-none absolute inset-0 bg-[var(--story-accent-deep)]/15 opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0" />
                    </div>
                  ) : (
                    <div
                      className="proj-media-inner story-grid relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden p-[3.5vw] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] sm:aspect-[2/1] motion-safe:group-focus-visible:scale-[1.02]"
                      style={{ background: `linear-gradient(140deg, ${accent}30, #120d1f 62%)` }}
                    >
                      <div className="relative flex items-start justify-between gap-4 sm:gap-6">
                        <Meta items={[project.role, project.year]} />
                        <p className="story-label text-[#ede9f7]/75">
                          <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: accent }} />
                          Live in production
                        </p>
                      </div>
                      <p className="proj-panel-title story-display story-optical relative font-display text-[clamp(1.9rem,9vw,2.6rem)] font-black uppercase leading-[0.9] text-[#ede9f7] md:text-[clamp(2.4rem,4.6vw,4.4rem)]">
                        Shark
                        <br />
                        <span className="story-serif story-serif-accent" style={{ color: accent }}>
                          Nutrition
                        </span>
                      </p>
                      <div className="relative">
                        <ul className="proj-panel-data grid grid-cols-3 gap-3 border-t border-[#ede9f7]/15 pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[#ede9f7]/75 sm:gap-4 sm:pt-4 sm:text-[10px] sm:tracking-[0.2em] md:text-[11px]">
                          <li>Storefront<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/65">Next.js, live orders</span></li>
                          <li>Admin<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/65">Its own Next.js server</span></li>
                          <li>Email<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/65">Brevo confirmations</span></li>
                        </ul>
                        <p className="proj-panel-url story-label mt-3 text-[#ede9f7]/70 sm:mt-4">
                          www.sharknutrition.pk
                        </p>
                      </div>
                    </div>
                  )}
                  <span
                    aria-hidden="true"
                    className="proj-arrow absolute bottom-4 right-4 flex h-12 w-12 scale-75 items-center justify-center rounded-full text-lg text-[#0a0812] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 max-md:scale-100 max-md:opacity-100"
                    style={{ background: accent }}
                  >
                    ↗
                  </span>
                </a>

                <div className={`proj-text lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : i === 0 ? "" : "lg:col-start-9"}`}>
                  <h3 className="proj-title story-display story-optical mt-4 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]">
                    {project.title.split("|")[0].trim()}
                  </h3>
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.title} site (opens in a new tab)`}
                      className="story-action group mt-6 inline-block py-2 text-[#ede9f7]"
                    >
                      Visit site <span aria-hidden="true">↗</span>
                      <span className="story-action-rule" style={{ "--story-rule-accent": accent }} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
