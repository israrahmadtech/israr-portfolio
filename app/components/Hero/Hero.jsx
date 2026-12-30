"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 1 — Who I am, as an authored scene (no pin).
 * The name is monumental and cropped by the viewport edge, the portrait
 * fills the upper field, metadata sits in the corners, and the CTA +
 * scroll cue live inside the first viewport. Scrolling separates the
 * layers at different rates; the marquee carries the eye into Act 2.
 */
export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Every motion is scroll progress, both directions (user rule
      // 2026-12-30): no time-based entrance, no autoplay loop. At rest
      // (scroll 0) the hero is fully readable; scrolling separates the
      // layers, scrolling back up restores them exactly.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      })
        // Name lines separate on both axes while the whole name
        // recedes slightly, so Act 1 exits with depth, not a slide.
        .to(".hero-line-1", { xPercent: -6, y: "-1vw" }, 0)
        .to(".hero-line-2", { xPercent: 5, y: "1vw" }, 0)
        .to(".hero-name", { scale: 0.97, transformOrigin: "left bottom" }, 0)
        .to(".hero-portrait-wrap", { yPercent: 14 }, 0)
        .to(".hero-portrait-img", { scale: 1.14 }, 0)
        // Violet halo behind the portrait (same glow language as
        // Acts 2–3) swells and dissolves as the hero leaves.
        .to(".hero-portrait-glow", { opacity: 0, scale: 1.3 }, 0)
        .to(".hero-meta", { opacity: 0, y: -30 }, 0)
        // "hello, I'm" drifts less than the corner meta — nearer
        // layer, slower separation.
        .to(".hero-hello", { opacity: 0, y: -14 }, 0)
        .to(".hero-bottom", { opacity: 0, y: 24 }, 0)
        .to(".scroll-cue-arrow", { y: 10, opacity: 0 }, 0);

      // Marquee is scrubbed too: it travels exactly one copy as the
      // strip crosses the viewport and reverses on scroll up, instead
      // of looping on its own clock.
      gsap.to(".marquee-track", {
        xPercent: -33.333,
        ease: "none",
        scrollTrigger: { trigger: ".hero-marquee", start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
      // The ✦ separators turn with the same scroll pass, so the strip
      // feels machined to the scroll rather than printed on it.
      gsap.to(".marquee-star", {
        rotate: 180,
        ease: "none",
        scrollTrigger: { trigger: ".hero-marquee", start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="hero" className="relative w-full overflow-hidden">
      <div className="relative flex min-h-svh flex-col px-[5vw] pt-24">
        {/* Corner metadata */}
        <div className="story-eyebrow flex items-start justify-between leading-relaxed text-[#ede9f7]/60">
          <p className="hero-meta">
            MERN + Next.js
            <br />
            Developer
          </p>
          <p className="hero-meta hidden text-center md:block">
            Portfolio
            <br />
            <span className="font-serif text-base normal-case italic tracking-normal text-[var(--story-accent)]">vol.</span> 2026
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
        <div className="hero-portrait-wrap pointer-events-none absolute right-[7vw] top-[12svh] w-[min(33vw,410px)] max-md:right-[5vw] max-md:top-[16svh] max-md:w-[46vw]">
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
            {/* Violet duotone wash so the portrait belongs to the brand */}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#2a1650]/55 via-transparent to-[#8e51ff]/15 mix-blend-multiply" />
          </div>
        </div>

        <div className="relative z-10 mt-auto">
          <p className="hero-hello mb-4 font-serif text-[clamp(1.4rem,3vw,2.4rem)] italic text-[var(--story-accent)]">
            hello, I&apos;m
          </p>
          <h1 className="hero-name font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-[#ede9f7]">
            <span className="hero-line-1 block overflow-hidden">
              <span className="hero-line-inner block text-[19.5vw] max-md:text-[18vw]">Israr</span>
            </span>
            <span className="hero-line-2 block overflow-hidden pl-[16vw]">
              <span className="hero-line-inner text-outline block text-[19.5vw] max-md:text-[18vw]">Ahmad</span>
            </span>
          </h1>

          <div className="hero-bottom mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-[#ede9f7]/15 pb-8 pt-6">
            <p className="max-w-md text-base leading-relaxed text-[#ede9f7]/70 sm:text-lg">
              I build production web apps —{" "}
              <span className="font-serif text-xl italic text-[#ede9f7]">fast, clean,</span>{" "}
              and alive with motion.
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

      {/* Marquee: the signature strip into Act 2 */}
      <div aria-hidden="true" className="hero-marquee overflow-hidden border-y border-[#ede9f7]/12 py-3">
        <div className="marquee-track flex w-max whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.2em] text-[#ede9f7]/55">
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
