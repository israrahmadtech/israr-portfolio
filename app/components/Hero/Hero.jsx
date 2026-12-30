"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProfile } from "../../data/portfolio";

/**
 * Act 1 — Who I am.
 * A long scroll runway (no pin): the name is huge, the text is almost
 * nothing, and as the user scrolls the typography drifts, scales and
 * hands over to the next act while the through-line starts its journey.
 * Motion is progress-tied and reverses on scroll up.
 */
export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Layers separate at different speeds — depth without locking.
      tl.to(".hero-kicker", { y: -120, opacity: 0 }, 0)
        .to(".hero-name", { y: -180, scale: 0.92, opacity: 0.15 }, 0)
        .to(".hero-role", { y: -90, opacity: 0 }, 0)
        .to(".hero-cta", { y: -60, opacity: 0 }, 0)
        .to(".hero-glow", { y: 160, scale: 1.25, opacity: 0.4 }, 0)
        .to(".hero-scroll-cue", { opacity: 0 }, 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative flex min-h-[135svh] w-full flex-col justify-center overflow-hidden px-[8vw] md:min-h-[160svh]"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--story-glow), transparent 65%)" }}
      />

      <p className="hero-kicker font-mono text-xs tracking-[0.35em] text-[var(--story-accent)] sm:text-sm">
        {portfolioProfile.role.toUpperCase()}
      </p>

      <h1
        className="hero-name mt-6 font-bold leading-[0.95] tracking-tight"
        style={{ fontSize: "clamp(3.2rem, 11vw, 10rem)" }}
      >
        {portfolioProfile.name}
      </h1>

      <p className="hero-role mt-8 max-w-xl text-lg leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-xl">
        I build production web apps — clean interfaces, real backends,
        motion that feels alive.
      </p>

      <div className="hero-cta mt-12 flex flex-wrap items-center gap-4">
        <Link
          href="/projects"
          className="rounded-full bg-[var(--story-accent)] px-7 py-3.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          See the work
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-zinc-300 px-7 py-3.5 text-sm font-medium transition hover:border-[var(--story-accent)] hover:text-[var(--story-accent)] dark:border-white/15"
        >
          Let&apos;s talk
        </Link>
      </div>

      <p className="hero-scroll-cue absolute bottom-10 left-[8vw] font-mono text-[11px] tracking-[0.3em] text-zinc-400">
        SCROLL — THE STORY STARTS
      </p>
    </section>
  );
}
