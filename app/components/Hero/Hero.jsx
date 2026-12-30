"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 1 — Who I am, a long opening scene (no pin, ~250vh runway).
 * First viewport: monumental name + portrait. As scroll develops the
 * scene, the name letters scatter apart, the portrait travels down
 * into the runway, a giant outlined DEVELOPER crosses behind, and
 * three one-word beats — FAST / CLEAN / ALIVE — travel through.
 * Every motion is scroll progress, both directions; scroll up
 * reassembles the hero exactly. Text is labels and beats only.
 */
const BEATS = [
  { word: "Fast.", className: "left-[var(--story-gutter)] top-[6%]", serif: false },
  { word: "clean,", className: "right-[8vw] top-[38%] font-serif font-normal normal-case italic text-[var(--story-accent)]", serif: true },
  { word: "alive.", className: "left-[14vw] top-[70%]", serif: false },
];

function Letters({ text, className }) {
  return text.split("").map((ch, i) => (
    <span key={i} aria-hidden="true" className={`${className} inline-block`}>
      {ch}
    </span>
  ));
}

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Scene 1: the first viewport comes apart as it leaves.
      // Letters scatter on their own vectors, the portrait lags and
      // travels down into the runway, meta dissolves early.
      const exit = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ".hero-first", start: "top top", end: "bottom top", scrub: 0.6 },
      });
      exit
        .to(".hero-letter-1", {
          xPercent: (i) => (i - 2) * 16,
          yPercent: (i) => -18 - i * 9,
          rotate: (i) => (i - 2) * 4,
          stagger: 0.04,
          duration: 1,
        }, 0)
        .to(".hero-letter-2", {
          xPercent: (i) => (2 - i) * 13,
          yPercent: (i) => 14 + i * 7,
          rotate: (i) => (2 - i) * 3,
          stagger: 0.04,
          duration: 1,
        }, 0)
        .to(".hero-name", { scale: 1.07, transformOrigin: "left bottom", duration: 1 }, 0)
        .to(".hero-meta", { opacity: 0, y: -36, duration: 0.3 }, 0)
        .to(".hero-hello", { opacity: 0, x: -40, duration: 0.35 }, 0)
        .to(".hero-bottom", { opacity: 0, y: 40, duration: 0.35 }, 0)
        .to(".scroll-cue-arrow", { y: 14, opacity: 0, duration: 0.25 }, 0);

      // The portrait is the through-element of Act 1: it leaves the
      // first viewport slowly, travelling deep into the runway while
      // shrinking and turning, then dissolves before the marquee.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
      })
        .to(".hero-portrait-wrap", { yPercent: 165, xPercent: -18, rotate: 3, scale: 0.9, duration: 0.75 }, 0)
        .to(".hero-portrait-img", { scale: 1.28, duration: 0.75 }, 0)
        .to(".hero-portrait-glow", { opacity: 0, scale: 1.6, duration: 0.6 }, 0)
        .to(".hero-portrait-wrap", { opacity: 0, duration: 0.2 }, 0.78);

      // Giant outlined DEVELOPER crosses the runway behind the beats.
      gsap.fromTo(".hero-bg-word",
        { xPercent: 6, opacity: 0.5 },
        {
          xPercent: -42, opacity: 0.5, ease: "none",
          scrollTrigger: { trigger: ".hero-beats", start: "top bottom", end: "bottom top", scrub: 0.7 },
        });

      // One-word beats travel through the runway, each peaking as it
      // crosses the middle of the viewport, reversing on scroll up.
      gsap.utils.toArray(".hero-beat").forEach((beat, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: beat, start: "top bottom", end: "bottom top", scrub: 0.6 },
        })
          .fromTo(beat,
            { x: `${-14 * dir}vw`, yPercent: 55, rotate: -3 * dir, opacity: 0.08, scale: 0.88 },
            { x: "0vw", yPercent: 0, rotate: 0, opacity: 1, scale: 1, duration: 0.5 })
          .to(beat, { x: `${10 * dir}vw`, yPercent: -55, rotate: 2 * dir, opacity: 0.12, scale: 1.06, duration: 0.5 });
      });

      // Marquee: scrubbed one full copy, stars turn a full circle.
      // Velocity-reactive skew (desktop only): fast scroll leans the
      // strip, rest settles it — motion still comes only from scroll.
      const skewTo = window.matchMedia("(min-width: 769px)").matches
        ? gsap.quickTo(".marquee-track", "skewX", { duration: 0.35, ease: "power3" })
        : null;
      const marqueeTrigger = {
        trigger: ".hero-marquee", start: "top bottom", end: "bottom top", scrub: 0.6,
        onUpdate: (self) => {
          if (skewTo) skewTo(gsap.utils.clamp(-7, 7, self.getVelocity() / -320));
        },
      };
      gsap.to(".marquee-track", { xPercent: -33.333, ease: "none", scrollTrigger: marqueeTrigger });
      gsap.to(".marquee-star", { rotate: 360, ease: "none", scrollTrigger: { trigger: ".hero-marquee", start: "top bottom", end: "bottom top", scrub: 0.6 } });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="hero" className="relative w-full overflow-hidden">
      <div className="hero-first relative flex min-h-svh flex-col px-[var(--story-gutter)] pt-24">
        {/* Corner metadata — labels only */}
        <div className="story-eyebrow flex items-start justify-between leading-relaxed text-[#ede9f7]/60">
          <p className="hero-meta">
            MERN + Next.js
            <br />
            Developer
          </p>
          <p className="hero-meta text-right">
            Peshawar, PK
            <br />
            <span className="text-[#ede9f7]">
              <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
              Open to work
            </span>
          </p>
        </div>

        {/* Portrait fills the upper field, name overlaps it */}
        <div className="hero-portrait-wrap pointer-events-none absolute right-[7vw] top-[12svh] z-0 w-[min(33vw,410px)] max-md:right-[5vw] max-md:top-[16svh] max-md:w-[46vw]">
          <div
            aria-hidden="true"
            className="hero-portrait-glow absolute -inset-[20%] rounded-full"
            style={{ background: "radial-gradient(circle, var(--story-accent-dim) 0%, transparent 65%)" }}
          />
          <div className="hero-portrait relative overflow-hidden rounded-t-[999px] ring-1 ring-[var(--story-accent)]/35">
            <Image
              src="/israr7.png"
              alt="Portrait of Israr Ahmad"
              width={1000}
              height={1000}
              sizes="(max-width: 768px) 46vw, 410px"
              priority
              className="hero-portrait-img aspect-[4/5] w-full object-cover object-top grayscale contrast-[1.05]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#2a1650]/55 via-transparent to-[#8e51ff]/15 mix-blend-multiply" />
          </div>
        </div>

        <div className="relative z-10 mt-auto">
          <p className="hero-hello mb-4 font-serif text-[clamp(1.4rem,3vw,2.4rem)] italic text-[var(--story-accent)]">
            hello, I&apos;m
          </p>
          <h1 aria-label="Israr Ahmad" className="hero-name font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-[#ede9f7]">
            <span className="block text-[19.5vw] max-md:text-[18vw]">
              <Letters text="Israr" className="hero-letter-1" />
            </span>
            <span className="text-outline block pl-[16vw] text-[19.5vw] max-md:text-[18vw]">
              <Letters text="Ahmad" className="hero-letter-2" />
            </span>
          </h1>

          <div className="hero-bottom mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-[#ede9f7]/15 pb-8 pt-6">
            <p className="font-serif text-xl italic text-[#ede9f7]/75 sm:text-2xl">
              Production web apps, alive with motion.
            </p>
            <div className="flex items-center gap-10">
              <Link
                href="/projects"
                className="group py-3 font-mono text-xs uppercase tracking-[0.3em] text-[#ede9f7]"
              >
                See the work{" "}
                <span aria-hidden="true" className="inline-block text-[var(--story-accent)] transition-transform duration-300 group-hover:translate-x-1">→</span>
                <span className="mt-2 block h-[2px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] to-[var(--story-accent-soft)] transition-transform duration-500 group-hover:scale-x-50" />
              </Link>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#ede9f7]/60">
                Scroll{" "}
                <span aria-hidden="true" className="scroll-cue-arrow inline-block text-[var(--story-accent)]">↓</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Runway: the scene develops — beats travel, portrait passes,
          giant outlined word crosses behind. Length is animation. */}
      <div className="hero-beats story-grid relative h-[125svh] md:h-[155vh]">
        <p aria-hidden="true" className="absolute left-[var(--story-gutter)] top-[2%] font-mono text-[10px] uppercase tracking-[0.3em] text-[#ede9f7]/40">
          {"// scene_01 — gsap.timeline({ scrub: true })"}
        </p>
        <p
          aria-hidden="true"
          className="hero-bg-word text-outline pointer-events-none absolute left-0 top-[30%] whitespace-nowrap font-display text-[24vw] font-black uppercase leading-none opacity-50"
        >
          Developer
        </p>
        {BEATS.map((beat) => (
          <p
            key={beat.word}
            className={`hero-beat absolute font-display text-[15vw] font-black uppercase leading-[0.9] text-[#ede9f7] md:text-[12.5vw] ${beat.className}`}
          >
            {beat.word}
          </p>
        ))}
      </div>

      {/* Marquee: the signature strip into Act 2, bigger and tilted */}
      <div aria-hidden="true" className="hero-marquee -rotate-[1.2deg] scale-[1.03] overflow-hidden border-y border-[#ede9f7]/12 py-4">
        <div className="marquee-track flex w-max whitespace-nowrap font-display text-lg font-bold uppercase tracking-[0.2em] text-[#ede9f7]/55 md:text-2xl">
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="flex">
              {["Next.js", "React", "Node.js", "MongoDB", "GSAP", "TypeScript", "Tailwind", "Supabase"].map((skill) => (
                <span key={skill} className="mx-6 flex items-center gap-12">
                  {skill}
                  <span className="marquee-star inline-block text-[var(--story-accent)]">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
