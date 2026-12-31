"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 1 — Who I am, an opening scene (no pin, first viewport + beats runway).
 * First viewport: monumental name + portrait, one idea. As scroll
 * develops the scene, the name letters scatter apart and fill
 * violet, the portrait colours in and lags the exit, then three
 * one-word beats — Fast. / clean, / alive. —
 * cross the centre one at a time. Every motion is scroll
 * progress, both directions; scroll up reassembles the hero
 * exactly. Text is labels and beats only.
 */
const BEATS = [
  { word: "Fast.", className: "left-[var(--story-gutter)] top-[10%]", serif: false },
  { word: "clean,", className: "right-[8vw] top-[42%] story-serif text-[var(--story-accent)]", serif: true },
  { word: "alive.", className: "left-[14vw] top-[72%]", serif: false },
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
      // travels down into the runway.
      const exit = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".hero-first", start: "top top", end: "bottom top", scrub: 0.6,
        },
      });
      // Letter scatter durations include their stagger (0.84 +
      // 4 x 0.04 = 1.00): at duration 1 the stagger stretched the
      // whole exit timeline to 1.16, so every keyed moment landed
      // early against scroll progress — the colour completed
      // at 24% instead of its keyed 28%, then sat still while
      // the scene kept leaving. Now timeline time equals
      // scroll progress exactly, both directions.
      exit
        .to(".hero-letter-1", {
          xPercent: (i) => (i - 2) * 16,
          yPercent: (i) => -18 - i * 9,
          rotate: (i) => (i - 2) * 4,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        .to(".hero-letter-2", {
          xPercent: (i) => (2 - i) * 13,
          yPercent: (i) => 14 + i * 7,
          rotate: (i) => (2 - i) * 3,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        // AHMAD fills violet letter by letter as it scatters: solid
        // copies sit exactly over the outline glyphs and ride the
        // identical scatter tween (same vectors/stagger), so they
        // stay registered while opacity fills in. Fill completes at
        // 44% of the exit pass, while the line is still fully on
        // screen at desktop and mobile sizes (audited); scroll up
        // drains it back to the resting outline. Reduced-motion/
        // no-JS: fill invisible, outline name exactly as before.
        .to(".hero-letter-2-fill", {
          xPercent: (i) => (2 - i) * 13,
          yPercent: (i) => 14 + i * 7,
          rotate: (i) => (2 - i) * 3,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        .to(".hero-letter-2-fill", { opacity: 0.95, stagger: 0.035, duration: 0.26 }, 0.04)
        // ISRAR resolves with it: solid violet copies over the white
        // glyphs ride the identical scatter tween, so the whole name
        // turns violet letter by letter as it comes apart instead of
        // only the outlined half changing. Peak 0.55 over white reads
        // light violet, still fully legible; scroll up drains both
        // lines back to the resting white/outline name.
        .to(".hero-letter-1-fill", {
          xPercent: (i) => (i - 2) * 16,
          yPercent: (i) => -18 - i * 9,
          rotate: (i) => (i - 2) * 4,
          stagger: 0.04,
          duration: 0.84,
        }, 0)
        .to(".hero-letter-1-fill", { opacity: 0.55, stagger: 0.035, duration: 0.26 }, 0.04)
        .to(".hero-name", { scale: 1.07, transformOrigin: "left bottom", duration: 1 }, 0)
        // autoAlpha, not opacity: once these have dissolved the
        // "See the work" link inside .hero-bottom must leave the
        // keyboard tab order too, not rest invisible-but-focusable
        // for anyone tabbing from mid-page. Scroll up restores
        // visibility with the fade, exactly in reverse.
        .to(".hero-hello", { autoAlpha: 0, x: -40, duration: 0.35 }, 0)
        .to(".hero-bottom", { autoAlpha: 0, y: 40, duration: 0.35 }, 0)
        .to(".scroll-cue-arrow", { y: 14, opacity: 0, duration: 0.25 }, 0)
        // The portrait frame is the ring alone — a drawn arch
        // over it was a second frame system competing on the
        // same screen, so it is gone; colour is the reveal.
        // The portrait comes alive in colour on the same beat: a
        // colour copy (same file, cached) fades in over the
        // grayscale base by 28% of the exit — opacity only, no
        // filter animation — and scroll up drains it back to grey.
        .to(".hero-portrait-colour", { opacity: 1, duration: 0.28 }, 0);

      // The portrait lags the exit: it drifts down against the
      // scroll while shrinking slightly, so it is the last part of
      // the first scene to leave. No dissolve tween — the old
      // opacity fade was keyed 0.58-0.76 of this pass, but the
      // portrait's bottom edge leaves the viewport around 0.42
      // (desktop; earlier on mobile), so the fade ran entirely
      // off-screen and the portrait never visibly dissolved.
      // Scrolling off the top is its exit; scroll up brings it
      // back exactly.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
      })
        .to(".hero-portrait-wrap", { yPercent: 30, xPercent: -6, scale: 0.96, duration: 0.55 }, 0)
        .to(".hero-portrait-img", { scale: 1.16, duration: 0.55 }, 0);

      // One-word beats travel through the runway, ONE at a time.
      // Each beat is visible only in a narrow band around the
      // viewport centre (progress 0.38-0.62 of its pass, peak at
      // 0.5): the old wide fade (0-0.42 in, 0.58-1 out) meant all
      // three words were on screen together — at one beat's peak
      // the next sat at ~82% opacity and the third at ~44%, three
      // ideas competing on one screen. Beat spacing is ~0.16 of a
      // pass at desktop and mobile sizes, so at any beat's peak
      // its neighbours sit at ~0.34 / ~0.66 progress — outside the
      // band, invisible — and between peaks the words only
      // crossfade faintly. Letters settle into the composed word
      // exactly at the peak (0.07 + 5 x 0.01 stagger = 0.12, the
      // entry window), then ripple out inverted on exit.
      // Reduced-motion/no-JS: all three words static and readable.
      gsap.utils.toArray(".hero-beat").forEach((beat, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const letters = beat.querySelectorAll(".hero-beat-letter");
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: beat, start: "top bottom", end: "bottom top", scrub: 0.6 },
        })
          .fromTo(beat,
            { x: `${-5 * dir}vw`, yPercent: 20, opacity: 0, scale: 0.97 },
            { x: "0vw", yPercent: 0, opacity: 1, scale: 1, duration: 0.12 }, 0.38)
          .fromTo(letters,
            { yPercent: (j) => (j % 2 ? 8 : -8) },
            { yPercent: 0, duration: 0.07, stagger: 0.01 }, 0.38)
          .to(beat, { x: `${4 * dir}vw`, yPercent: -20, opacity: 0, scale: 1.01, duration: 0.12 }, 0.5)
          .to(letters, {
            yPercent: (j) => (j % 2 ? -8 : 8),
            duration: 0.07, stagger: 0.01,
          }, 0.5);
      });

    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="hero" aria-labelledby="hero-heading" className="relative z-10 w-full overflow-hidden">
      <div className="hero-first relative flex min-h-svh flex-col justify-end px-[var(--story-gutter)] pb-10 pt-24 md:justify-center">
        {/* Corner meta row removed (round 149): it rendered
            display:none at every width, so its labels reached
            neither sighted nor screen-reader users — dead DOM
            plus a guarded tween. The facts live on in the
            tagline and the finale meta; showing the row again
            would put a second idea on the first screen. */}
        {/* Portrait fills the upper field, name overlaps it. On phones
            it runs larger (54vw, top 11svh): at 34vw the upper-left
            field sat empty and a ~196px dead gap separated portrait
            from name on the first screen (390x844); now the portrait
            bottom rests ~124px above "hello" and the scene reads as
            one composed idea. Desktop size/position unchanged. */}
        <div className="hero-portrait-wrap pointer-events-none absolute right-[5vw] top-[15svh] z-0 w-[min(22vw,330px)] max-md:right-[6vw] max-md:top-[11svh] max-md:w-[54vw]">
          <div className="hero-portrait relative overflow-hidden rounded-t-[999px] ring-1 ring-[var(--story-accent)]/35">
            <Image
              src="/israr7.png"
              alt="Portrait of Israr Ahmad"
              width={1000}
              height={1000}
              sizes="(max-width: 768px) 54vw, (max-width: 1480px) 25vw, 370px"
              priority
              className="hero-portrait-img aspect-[4/5] w-full object-cover object-top grayscale contrast-[1.05]"
            />
            {/* Colour copy revealed by scroll (see exit timeline).
                Same src/sizes as the base so the browser reuses the
                cached file; shares .hero-portrait-img so the travel
                scale stays registered with the grayscale layer.
                Hidden without JS / under reduced-motion. */}
            <Image
              src="/israr7.png"
              alt=""
              aria-hidden="true"
              width={1000}
              height={1000}
              sizes="(max-width: 768px) 54vw, (max-width: 1480px) 25vw, 370px"
              loading="eager"
              fetchPriority="low"
              className="hero-portrait-img hero-portrait-colour absolute inset-0 aspect-[4/5] h-full w-full object-cover object-top opacity-0 contrast-[1.05]"
            />
            {/* No gradient wash over the portrait (round 150): the
                violet multiply layer sat over both the grayscale
                base and the colour copy, dimming the reveal it
                was meant to tint — a second treatment on a frame
                whose one motion is colour. Ring alone frames it. */}
          </div>
        </div>

        <div className="relative z-10">
          <p className="hero-hello story-serif story-serif-line mb-3 text-[clamp(1.4rem,3vw,2.4rem)] text-[var(--story-accent)]">
            hello, I&apos;m
          </p>
          <h1 id="hero-heading" aria-label="Israr Ahmad" className="hero-name font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-[#ede9f7]">
            <span className="story-optical relative block whitespace-nowrap text-[13.5vw] max-md:text-[15.5vw]">
              <Letters text="Israr" className="hero-letter-1" />
              {/* Solid violet copies over the white glyphs, filled by
                  scroll with the AHMAD line (see exit timeline);
                  hidden without JS / under reduced-motion. */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 whitespace-nowrap text-[var(--story-accent)]">
                <Letters text="Israr" className="hero-letter-1-fill opacity-0" />
              </span>
            </span>
            <span className="story-optical text-outline relative block whitespace-nowrap pl-[9vw] text-[15vw] max-md:pl-[6vw] max-md:text-[16.5vw]">
              <Letters text="Ahmad" className="hero-letter-2" />
              {/* Solid violet copies over the outline glyphs, filled
                  by scroll (see exit timeline). Same indent/size so
                  registration cannot drift; hidden without JS /
                  under reduced-motion. */}
              <span aria-hidden="true" style={{ WebkitTextStroke: "0px" }} className="pointer-events-none absolute inset-0 whitespace-nowrap pl-[9vw] text-[var(--story-accent-soft)] max-md:pl-[6vw]">
                <Letters text="Ahmad" className="hero-letter-2-fill opacity-0" />
              </span>
            </span>
          </h1>

          <div className="hero-bottom mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-[#ede9f7]/15 pb-6 pt-5">
            <p className="story-serif story-serif-line text-xl text-[#ede9f7]/75 sm:text-2xl">
              Production web apps, alive with motion.
            </p>
            <div className="flex items-center gap-10">
              <Link
                href="/projects"
                className="story-action group py-3 text-[#ede9f7]"
              >
                See the work{" "}
                <span aria-hidden="true" className="inline-block text-[var(--story-accent)] transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">→</span>
                <span className="story-action-rule" />
              </Link>
              <p className="story-label story-flush-end text-[#ede9f7]/60">
                Scroll{" "}
                <span aria-hidden="true" className="scroll-cue-arrow inline-block text-[var(--story-accent)]">↓</span>
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Runway: the scene develops — beats travel one at a time.
          Length is animation. */}
      <div className="hero-beats relative h-[52svh] md:h-[56svh]">
        {BEATS.map((beat) => (
          <p
            key={beat.word}
            className={`hero-beat ${beat.serif ? "" : "story-display "}absolute font-display text-[11vw] font-black uppercase leading-[0.9] text-[#ede9f7] md:text-[8vw] ${beat.className}`}
          >
            <span className="sr-only">{beat.word}</span>
            <span aria-hidden="true">
              <Letters text={beat.word} className="hero-beat-letter" />
            </span>
          </p>
        ))}
      </div>

    </section>
  );
}
