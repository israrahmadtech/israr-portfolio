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
// Portrait `sizes` must mirror the authored widths below, or the
// browser downloads for a slot that does not exist: short screens
// cap the portrait at 40svh (global.css), phones at
// min(58vw, 27svh) — the height cap binds once width/height passes
// 27/58 — portrait-aspect screens from md up (global.css) at
// min(52vw, 42svh) (cap binds past aspect 42/52 = 21/26),
// landscape tablets at min(42vw, 38svh) (cap binds past
// aspect 38/42 = 19/21), and landscape desktop
// at min(25vw, 380px, 42svh) —
// the height cap binds once width/height passes 42/25
// (42svh < 25vw) and below 905px tall (42svh < 380px),
// crossing 25vw/380px at 1520px. The old flat "(max-width:768px) 54vw ... 370px" asked
// for 415px at exactly 768px wide (actual slot 192px, 2.16x) and
// 360px on a 667x375 landscape phone (actual 150px, 2.4x), while
// undersizing the 380px desktop cap. vh stands in for svh here:
// it errs a touch larger, never undersized. Both copies share
// this string so they pick the same srcset candidate and the
// colour copy reuses the cached file.
const PORTRAIT_SIZES =
  "(max-height: 500px) 40vh, (max-width: 767px) and (min-aspect-ratio: 27/58) 27vh, (max-width: 767px) 58vw, (min-width: 768px) and (max-aspect-ratio: 1/1) and (min-aspect-ratio: 21/26) 42vh, (min-width: 768px) and (max-aspect-ratio: 1/1) 52vw, (min-width: 768px) and (max-width: 1023px) and (min-aspect-ratio: 19/21) 38vh, (min-width: 768px) and (max-width: 1023px) 42vw, (min-width: 1024px) and (min-aspect-ratio: 42/25) and (max-height: 904px) 42vh, (max-width: 1520px) 25vw, 380px";

const BEATS = [
  { word: "Fast.", serif: false },
  { word: "clean,", serif: true },
  { word: "alive.", serif: false },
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
    // Live reduced-motion response, not a one-time mount check:
    // gsap.matchMedia reverts the whole scene (ScrollTriggers +
    // inline styles) the moment the OS setting turns on, and
    // rebuilds it if it turns off — same pattern RolesRail and
    // Strands already use. Static authored layout either way.
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Scene 1: the first viewport comes apart as it leaves.
        // Letters scatter on their own vectors, the portrait lags and
        // travels down into the runway.
        // One clock for the whole Act 1 pass (first viewport +
        // beats runway = 138svh). The portrait lag used to run on
        // its own ScrollTrigger over the root while the name/
        // colour exit ran over .hero-first (100svh) with different
        // scrub smoothing, so the two halves of the same scene
        // drifted apart mid-scroll. Exit timings below are the old
        // hero-first timings scaled by 100/138 = 0.7246, so every
        // keyed moment lands at the exact same scroll position as
        // before; the portrait tween spans the full pass, which is
        // the rate its old separate timeline gave it. Letter
        // scatter durations include their stagger (0.609 +
        // 4 x 0.029 = 0.725, the scaled 1.00): a longer duration
        // would stretch the timeline and land every keyed moment
        // early against scroll progress.
        const exit = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            // Scrub matches the beats timeline and the through-line
            // (both 0.5): the exit and the beats overlap for most
            // of the pass, and with the exit smoothing at 0.6 the
            // two halves of Act 1 drifted apart on a fast scroll —
            // the beats composed while the name/portrait still
            // rested more opaque than their keyed positions, two
            // ideas readable at once. One smoothing, one clock;
            // at rest every keyed moment is unchanged.
            trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.5,
          },
        });
        exit
          .to(".hero-letter-1", {
            xPercent: (i) => (i - 2) * 8,
            yPercent: (i) => -8 - i * 4,
            rotate: (i) => (i - 2) * 4,
            stagger: 0.029,
            duration: 0.609,
          }, 0)
          .to(".hero-letter-2", {
            xPercent: (i) => (2 - i) * 7,
            yPercent: (i) => 7 + i * 3,
            rotate: (i) => (2 - i) * 3,
            stagger: 0.029,
            duration: 0.609,
          }, 0)
          // AHMAD fills violet letter by letter as it scatters: solid
          // copies sit exactly over the outline glyphs and ride the
          // identical scatter tween (same vectors/stagger), so they
          // stay registered while opacity fills in. Fill completes at
          // 18% of the combined pass — exactly where the name fade
          // below begins. It used to complete at 32%, by which point
          // the container fade (18% -> 47%) had already taken the
          // whole name to ~53% opacity, so the last letters reached
          // peak fill inside a half-faded name and the name never
          // rested uniformly violet; now every letter lands at peak
          // while the name is still full-opacity and on screen
          // (desktop + mobile audited), then the fade dissolves it.
          // Scroll up
          // drains it back to the resting outline. Reduced-motion/
          // no-JS: fill invisible, outline name exactly as before.
          .to(".hero-letter-2-fill", {
            xPercent: (i) => (2 - i) * 7,
            yPercent: (i) => 7 + i * 3,
            rotate: (i) => (2 - i) * 3,
            stagger: 0.029,
            duration: 0.609,
          }, 0)
          .to(".hero-letter-2-fill", { opacity: 0.95, stagger: 0.02, duration: 0.1 }, 0)
          // ISRAR resolves with it: solid violet copies over the white
          // glyphs ride the identical scatter tween, so the whole name
          // turns violet letter by letter as it comes apart instead of
          // only the outlined half changing. Peak 0.55 over white reads
          // light violet, still fully legible; scroll up drains both
          // lines back to the resting white/outline name.
          .to(".hero-letter-1-fill", {
            xPercent: (i) => (i - 2) * 8,
            yPercent: (i) => -8 - i * 4,
            rotate: (i) => (i - 2) * 4,
            stagger: 0.029,
            duration: 0.609,
          }, 0)
          .to(".hero-letter-1-fill", { opacity: 0.55, stagger: 0.02, duration: 0.1 }, 0)
          .to(".hero-name", { autoAlpha: 0, yPercent: -6, duration: 0.29 }, 0.181)
          // autoAlpha, not opacity: once these have dissolved the
          // "See the work" link inside .hero-bottom must leave the
          // keyboard tab order too, not rest invisible-but-focusable
          // for anyone tabbing from mid-page. Scroll up restores
          // visibility with the fade, exactly in reverse.
          .to(".hero-hello", { autoAlpha: 0, x: -40, duration: 0.254 }, 0)
          .to(".hero-bottom", { autoAlpha: 0, y: 40, duration: 0.254 }, 0)
          // The arrow sinks but does not fade on its own clock: it
          // sits inside .hero-bottom, so its own opacity tween
          // multiplied with the container's and the arrow vanished
          // well before its "Scroll" label (at half the container
          // fade the label rested at 50% while the arrow was at
          // ~15%). One fade for the whole cue; scroll up restores
          // label and arrow together.
          .to(".scroll-cue-arrow", { y: 14, duration: 0.181 }, 0)
          // The portrait frame is the ring alone — a drawn arch
          // over it was a second frame system competing on the
          // same screen, so it is gone; colour is the reveal.
          // The portrait comes alive in colour on the same beat: a
          // colour copy (same file, cached) fades in over the
          // grayscale base by 20% of the combined pass (28% of the
          // first viewport) — opacity only,
          // no filter animation — and scroll up drains it back to grey.
          .to(".hero-portrait-colour", { opacity: 1, duration: 0.203 }, 0)
          // The portrait lags the exit on the same clock: it drifts
          // down against the scroll while shrinking slightly, so it
          // is the last part of the first scene to leave. No
          // dissolve tween — the old opacity fade was keyed late in
          // the pass, but the portrait's bottom edge leaves the
          // viewport well before that, so the fade ran entirely
          // off-screen and the portrait never visibly dissolved.
          // Scrolling off the top is its exit; scroll up brings it
          // back exactly.
          .to(".hero-portrait-wrap", { yPercent: 30, xPercent: -6, scale: 0.96, duration: 1 }, 0)
          // Zoom from the top edge, not the centre: the portrait is
          // object-top, so a centre-origin scale pushed the head's
          // top out of the arch frame as it grew (38px of crop at
          // full scale on desktop, 20px on mobile) while the colour
          // reveal was still playing. Top origin pins the head and
          // crops the shoulders instead; both copies share the
          // class, so grey and colour stay registered.
          .to(".hero-portrait-img", { scale: 1.16, transformOrigin: "50% 0%", duration: 1 }, 0);

        // Beats compose as ONE readable statement centred in a short
        // runway. The old three separate words at 10/42/72% of a 56svh
        // runway left ~85% blank frames and never read as a sentence;
        // roles also entered while beats were still on screen. Now the
        // line builds word by word, dwells full-opacity untilted, then
        // fades out whole before the roles act arrives. Scroll up
        // un-builds it exactly. Reduced-motion/no-JS: static line.
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ".hero-beats", start: "top 85%", end: "bottom 25%", scrub: 0.5 },
        })
          .fromTo(".hero-beat",
            { yPercent: 60, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.18, stagger: 0.14 }, 0)
          // No dwell tween: the line rests at its authored opacity 1
          // from 0.46 (last word composed) to the 0.62 exit, and the
          // gap between tweens is the dwell (~16svh of scroll, line
          // centre travelling 59 -> 43svh of the viewport). The exit
          // used to run 0.80 -> 1.00 with a shallow yPercent -30, so
          // the line sat full-opacity at centre while the roles
          // statement's top edge entered the viewport bottom
          // (scroll ~73.5svh desktop) and was still ~66% opaque
          // with the roles orb on screen — two scenes readable at
          // once for ~40svh of scroll. Now the exit starts as the
          // next scene arrives and the line travels up out of the
          // frame (yPercent -110 puts its centre at ~8svh desktop /
          // ~11svh mobile, under the solid nav, as opacity reaches
          // 0 at scroll ~95svh): one idea leaves as the next enters.
          // The pad tween is the clock, not a dwell — without it the
          // timeline would end at 0.82 and scrub would compress
          // every keyed moment earlier against scroll progress.
          .to(".hero-beats-line", { yPercent: -110, opacity: 0, duration: 0.2 }, 0.62)
          .to({}, { duration: 0.18 }, 0.82);

      }, rootRef);

      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} id="hero" aria-labelledby="hero-heading" className="story-atmosphere relative z-10 w-full overflow-hidden">
      <div className="hero-first relative flex min-h-svh flex-col justify-end px-[var(--story-gutter)] pb-[calc(2rem_+_env(safe-area-inset-bottom))] pt-24 lg:justify-center">
        {/* Corner meta row removed (round 149): it rendered
            display:none at every width, so its labels reached
            neither sighted nor screen-reader users — dead DOM
            plus a guarded tween. The facts live on in the
            tagline and the finale meta; showing the row again
            would put a second idea on the first screen. */}
        {/* Portrait fills the upper field, name overlaps it. On phones
            it runs larger (top 11svh): at 34vw the upper-left field
            sat empty and a ~196px dead gap separated portrait from
            name on the first screen (390x844). Width is capped by
            height as well as viewport width — min(58vw, 27svh) — so
            on tall phones the portrait bottom rests at 44.75svh
            (11svh top + 1.25 x 27svh): at 390x844 it is 226px with its bottom
            ~113px above "hello" (the old 24svh cap left a ~141px
            dead band mid-screen), and on short phones (390x667,
            360x640, 320x568) it shrinks instead of crossing into
            the name — bottom still clears the name line at
            320x568, the tightest case.
            Desktop size/position unchanged. Tablets take the same
            diagonal composition instead of the desktop one: the
            desktop 25vw portrait (192px at 768px) plus vertically
            centred copy left the bottom ~30% of a portrait tablet
            screen empty (content ended ~717px of 1024px, ~770px of
            1180px at 820px wide). Below lg the copy now anchors to
            the bottom like phones and the portrait fills the upper
            field at min(42vw, 38svh) in landscape — clear of
            AHMAD's right edge where they share a band (1023x768:
            portrait from x670, name ends ~640px). Portrait-aspect
            screens from md up override to min(52vw, 42svh) in
            global.css, closing the dead band tall tablets rested
            with between portrait bottom and copy. */}
        {/* Right edge reads the gutter token, not a flat 6vw: the
            copy and hero-bottom hairline end on the gutter (5vw
            desktop/tablet, 6vw phones), so a 6vw portrait rested
            1vw inside that edge on larger screens, and in
            landscape-notch phones the gutter grows past 6vw with
            the safe-area inset while the portrait stayed under
            the cutout. One edge for the whole first screen. */}
        <div className="hero-portrait-wrap pointer-events-none absolute right-[var(--story-gutter)] top-[12svh] z-0 w-[min(25vw,380px,42svh)] max-md:top-[max(11svh,calc(73px_+_env(safe-area-inset-top)))] max-md:w-[min(58vw,27svh)] md:max-lg:top-[11svh] md:max-lg:w-[min(42vw,38svh)]">
          <div className="hero-portrait relative overflow-hidden rounded-t-[999px] ring-1 ring-[var(--story-accent)]/35">
            <Image
              src="/israr7.png"
              alt="Portrait of Israr Ahmad"
              width={1000}
              height={1000}
              sizes={PORTRAIT_SIZES}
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
              sizes={PORTRAIT_SIZES}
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
          {/* Name sizes carry an svh cap beside the vw size: on
              wide-short windows (1920x640, 2560x720) vw alone made
              the copy ~652/801px tall, pushing tagline + CTA below
              the first viewport. The caps bind only past aspect
              ~2.37, so normal desktop (1920x959), tablet and the
              max-md phone sizes are unchanged; the portrait's
              42svh cap keeps its bottom clear of the hero-bottom
              hairline there too. Short screens (<=500px tall) keep
              their global.css 17svh rule, which outranks these. */}
          <h1 id="hero-heading" aria-label="Israr Ahmad" className="hero-name font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-[#ede9f7]">
            <span className="story-optical relative block whitespace-nowrap text-[min(13.5vw,32svh)] max-md:text-[15.5vw]">
              <Letters text="Israr" className="hero-letter-1" />
              {/* Solid violet copies over the white glyphs, filled by
                  scroll with the AHMAD line (see exit timeline);
                  hidden without JS / under reduced-motion. */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 whitespace-nowrap text-[var(--story-accent)]">
                <Letters text="Israr" className="hero-letter-1-fill opacity-0" />
              </span>
            </span>
            <span className="story-optical text-outline relative block whitespace-nowrap pl-[6vw] text-[min(14vw,35.6svh)] max-md:pl-[6vw] max-md:text-[16.5vw]">
              <Letters text="Ahmad" className="hero-letter-2" />
              {/* Solid violet copies over the outline glyphs, filled
                  by scroll (see exit timeline). Same indent/size so
                  registration cannot drift; hidden without JS /
                  under reduced-motion. */}
              <span aria-hidden="true" style={{ WebkitTextStroke: "0px" }} className="pointer-events-none absolute inset-0 whitespace-nowrap pl-[6vw] text-[var(--story-accent-soft)] max-md:pl-[6vw]">
                <Letters text="Ahmad" className="hero-letter-2-fill opacity-0" />
              </span>
            </span>
          </h1>

          <div className="hero-bottom mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-[#ede9f7]/15 pb-6 pt-5">
            <div className="hero-bottom-copy">
              <p className="story-label mb-2 text-[var(--story-accent-soft)]">
                MERN · Next.js · GSAP developer
              </p>
              <p className="story-serif story-serif-line text-xl text-[#ede9f7]/85 sm:text-2xl">
                Production web apps, alive with motion.
              </p>
            </div>
            <div className="hero-bottom-actions flex items-center gap-10">
              <Link
                href="/projects"
                className="story-action group py-3 text-[#ede9f7]"
              >
                See the work{" "}
                <span aria-hidden="true" className="inline-block text-[var(--story-accent)] transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">→</span>
                <span className="story-action-rule" />
              </Link>
              <p className="hero-scroll-cue story-label story-flush-end text-[#ede9f7]/60">
                Scroll{" "}
                <span aria-hidden="true" className="scroll-cue-arrow inline-block text-[var(--story-accent)]">↓</span>
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Short runway: one composed statement, no blank travel. */}
      <div className="hero-beats relative flex h-[38svh] items-center justify-center px-[var(--story-gutter)]">
        {/* story-display: the rebuilt beats line lost the shared
            display tracking every other giant word carries, so
            FAST./ALIVE. rested at default tracking beside tightened
            headings. The serif word keeps its own .01em (the
            .story-serif rule sits after .story-display) and takes
            the same 1.06em optical bump as here./idea — at equal
            font-size its x-height read a size smaller than the
            caps it sits between. */}
        <p className="hero-beats-line story-display flex flex-wrap items-baseline justify-center gap-x-[0.35em] text-center font-display text-[13vw] font-black uppercase leading-[0.95] text-[#ede9f7] md:text-[7.5vw]">
          {BEATS.map((beat) => (
            <span
              key={beat.word}
              className={`hero-beat inline-block ${beat.serif ? "story-serif story-serif-accent normal-case text-[var(--story-accent)]" : ""}`}
            >
              {beat.word}
            </span>
          ))}
        </p>
      </div>

    </section>
  );
}
