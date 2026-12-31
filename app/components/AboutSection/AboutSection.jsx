"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 2 — What I build, a long statement scene (no pin).
 * Biography/detail lives on the About page; here the statement IS
 * the content. Words rise and un-rotate one by one with scroll,
 * lines travel across the viewport against each other, the accent
 * line grows toward the viewer, then three giant outlined rows —
 * STOREFRONTS / DASHBOARDS / MOTION — cross in opposite directions
 * over the runway. All scroll progress, both directions.
 */
const LINES = [
  { words: ["Production", "web", "apps."], accent: false },
  { words: ["Admin", "dashboards."], accent: false },
  { words: ["Interfaces", "that", "move."], accent: true },
];

const ROWS = [
  { word: "Storefronts", outline: true },
  { word: "Dashboards", outline: false },
  { word: "Motion", outline: true },
];

export default function AboutSection() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Words build the statement: each rises, un-rotates and gains
      // full opacity in sequence as scroll progresses — and sinks
      // back in reverse order on scroll up.
      // Words, ticks and playhead share ONE master timeline
      // (built below, after the playhead segments exist) instead
      // of three ScrollTriggers with separate scrub smoothing
      // that could drift a few px apart mid-scroll. Word/tick
      // timings are normalised to the master's 0-1 clock: the old
      // tween ran 0.5 + 7 x 0.35 stagger = 2.95 units, so each
      // word is 0.5/2.95 = 0.1695 and the stagger 0.35/2.95 =
      // 0.1186 — identical compose moments, one scroll callback.
      const wordBuild = gsap.timeline({ defaults: { ease: "none" } })
        .fromTo(
          ".about-word",
          { opacity: 0.15, yPercent: 55, rotate: 4, scale: 0.94 },
          { opacity: 1, yPercent: 0, rotate: 0, scale: 1, duration: 0.1695, stagger: 0.1186 },
          0
        );
      // Timeline ticks under each word draw in the exact same
      // stagger, so a word and its marker compose together — the
      // statement reads like keyframes landing on a GSAP timeline.
      // Same trigger/duration/stagger as the word build above;
      // scaleX only, reverses word by word on scroll up.
      wordBuild.fromTo(
        ".about-word-tick",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.1695, stagger: 0.1186 },
        0
      );
      // Keyframe diamonds at each tick's start point pop in on
      // the same stagger — the marker a timeline editor shows
      // where a keyframe lands, completing the playhead scene.
      // Scale/opacity only; scroll up removes them in reverse
      // order. Hidden by default (scale-0), so reduced-motion /
      // no-JS shows the plain statement.
      wordBuild.fromTo(
        ".about-word-key",
        { scale: 0, rotate: 45, xPercent: -50, yPercent: 50, opacity: 0 },
        { scale: 1, rotate: 45, xPercent: -50, yPercent: 50, opacity: 1, duration: 0.1695, stagger: 0.1186 },
        0
      );
      // Signature: a GSAP playhead scans the statement as the words
      // compose — the timeline cursor made visible. It does not
      // sweep the full width blindly: each segment lands the beam
      // on a word's right edge at the exact fraction of the pass
      // when that word finishes composing (word i ends at
      // (i * 0.35 + 0.5) / 2.95 of the build), then carriage-
      // returns to the next line, dipping in opacity on the way
      // back. The beam is one line tall (36% of the statement),
      // not the full height, so it reads as a cursor on the line
      // being composed instead of a rule crossing unread lines;
      // it steps down a line band on each carriage return
      // (yPercent -4 / 88 / 181 of its own height puts its top
      // ~1.5% of the statement above each line top). Same trigger
      // as the word build; reverses exactly on scroll up.
      // Transform/opacity only.
      const statement = rootRef.current.querySelector(".about-statement");
      const words = gsap.utils.toArray(".about-word");
      const wordRight = (word) => () =>
        statement.offsetLeft + word.offsetLeft + word.offsetWidth;
      // Assigned below once the drift compensation exists; the
      // ScrollTrigger onRefresh config callback (ScrollTrigger
      // instances have no eventCallback method — that is an
      // Animation API) re-syncs the beam after a resize or late
      // font load re-measures its x without a scroll tick.
      let syncPlayhead = null;
      let measurePlayheadRef = null;
      const playhead = gsap.timeline({ defaults: { ease: "none" } });
      playhead.fromTo(".about-playhead",
        { x: () => statement.offsetLeft + words[0].offsetLeft, yPercent: -4, opacity: 0 },
        { opacity: 1, duration: 0.06 }, 0);
      let prevEnd = 0;
      let lineIndex = 0;
      words.forEach((word, i) => {
        const end = (i * 0.35 + 0.5) / 2.95;
        playhead.to(".about-playhead",
          { x: wordRight(word), duration: end - prevEnd }, prevEnd);
        // Carriage return: the next word starts a new line lower
        // down, so the beam dims while it travels back left and
        // steps down into that line's band.
        if (i < words.length - 1 && words[i + 1].offsetTop > word.offsetTop) {
          const nextEnd = ((i + 1) * 0.35 + 0.5) / 2.95;
          lineIndex += 1;
          playhead
            .to(".about-playhead",
              { opacity: 0.25, yPercent: -4 + lineIndex * 92.5, duration: (nextEnd - end) / 2 }, end)
            .to(".about-playhead",
              { opacity: 1, duration: (nextEnd - end) / 2 }, (end + nextEnd) / 2);
        }
        prevEnd = end;
      });
      playhead.to(".about-playhead", { opacity: 0, duration: 0.06 }, 0.94);
      // Master clock for the whole statement build.
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".about-statement", start: "top 92%", end: "bottom 55%",
          scrub: 0.6, invalidateOnRefresh: true,
          onRefresh: () => {
            if (measurePlayheadRef) measurePlayheadRef();
            if (syncPlayhead) syncPlayhead();
          },
        },
      }).add(wordBuild, 0).add(playhead, 0);
      // The beam's x above is a layout position, but the lines
      // themselves travel (+-2.2vw, accent line also scales
      // 0.99 -> 1.04 from its left edge) on a different trigger,
      // so without compensation the beam would land up to ~42px
      // away from the word edge it is meant to touch on desktop.
      // A drift wrapper carries the current line's live transform
      // (read from GSAP, so scrub lag is included) and blends
      // between lines across each carriage return, when the beam
      // is dimmed and travelling back. The vertical travel is
      // yPercent, a separate GSAP transform component from y, so
      // it must be converted through the line's own height —
      // reading "y" alone returns 0 and left the beam up to
      // ~14px off the accent line's band on desktop. Transform
      // only.
      const statementLines = gsap.utils.toArray(".about-line");
      const beam = rootRef.current.querySelector(".about-playhead");
      const drift = rootRef.current.querySelector(".about-playhead-drift");
      // Line heights + statement offset only change on resize /
      // font load, but syncPlayhead runs on two scrub clocks —
      // reading offsetHeight/offsetLeft there forced layout after
      // GSAP's transform writes, twice per tick. Cache them and
      // re-measure on ScrollTrigger refresh (wired below).
      let lineHeights = [];
      let statementLeft = 0;
      const measurePlayhead = () => {
        lineHeights = statementLines.map((line) => line.offsetHeight);
        statementLeft = statement.offsetLeft;
      };
      measurePlayhead();
      measurePlayheadRef = measurePlayhead;
      const lineComp = (idx) => {
        const line = statementLines[idx];
        const scale = idx === 2 ? gsap.getProperty(line, "scaleX") : 1;
        return {
          x: gsap.getProperty(line, "x") +
            (scale - 1) * (gsap.getProperty(beam, "x") - statementLeft),
          y: gsap.getProperty(line, "y") +
            (gsap.getProperty(line, "yPercent") / 100) * lineHeights[idx],
        };
      };
      syncPlayhead = () => {
        const p = playhead.progress();
        // Word-compose ends: line 1 at 1.2/2.95, line 2 at
        // 1.9/2.95; carriage returns run to the next word's end
        // (1.55/2.95 and 2.25/2.95).
        let c;
        if (p < 0.4068) c = lineComp(0);
        else if (p < 0.5254) {
          const a = lineComp(0), b = lineComp(1), t = (p - 0.4068) / 0.1186;
          c = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        } else if (p < 0.6441) c = lineComp(1);
        else if (p < 0.7627) {
          const a = lineComp(1), b = lineComp(2), t = (p - 0.6441) / 0.1186;
          c = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        } else c = lineComp(2);
        gsap.set(drift, c);
      };
      playhead.eventCallback("onUpdate", syncPlayhead);
      // Lines travel boldly against each other across the whole
      // pass; the accent line also grows — nearest layer.
      // Lines + glow share one whole-pass clock (was four
      // ScrollTriggers on the same trigger/scrub).
      const pass = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
      // The drift compensation above only ran on the playhead's
      // own updates, but the lines travel on this separate clock:
      // during fast scroll (and while this scrub is still easing
      // after the playhead's has settled) the beam sat a frame
      // behind the word edge it touches. Sync on this clock too,
      // so whichever timeline rendered last re-registers the beam.
      pass.eventCallback("onUpdate", syncPlayhead);
      gsap.utils.toArray(".about-line").forEach((line, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        pass.fromTo(line,
          { x: `${-2.2 * dir}vw`, yPercent: 5 * (i + 1), ...(i === 2 ? { scale: 0.99, transformOrigin: "left center" } : {}) },
          {
            x: `${2.2 * dir}vw`, yPercent: -5 * (i + 1),
            ...(i === 2 ? { scale: 1.04 } : {}),
            duration: 1,
          }, 0);
      });
      // Violet mood swells mid-act, dissolves on exit.
      pass
        .fromTo(".about-glow", { opacity: 0.1, scale: 0.85 }, { opacity: 1, scale: 1.15, duration: 0.5 }, 0)
        .to(".about-glow", { opacity: 0.25, scale: 1.3, duration: 0.5 }, 0.5);
      // The clean pass hides the eyebrow, beat and giant rows
      // (display:none) so the statement stands alone — but their
      // ScrollTriggers were still created and scrubbed every
      // frame, measuring zero-height triggers for invisible type.
      // Only animate what is actually shown; if a later pass
      // unhides them, the same check re-enables their motion.
      const isShown = (selector) => {
        const el = rootRef.current.querySelector(selector);
        // checkVisibility, not computed display: the rows are
        // hidden by their container, so their own display is
        // still block.
        return Boolean(el) && el.checkVisibility();
      };
      // Eyebrow arrives, then keeps travelling right.
      if (isShown(".about-eyebrow")) {
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: rootRef.current, start: "top 85%", end: "bottom top", scrub: 0.5 },
        })
          .fromTo(".about-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.15 }, 0)
          .to(".about-eyebrow", { x: "3vw", duration: 0.85 }, 0.15);
      }
      // The one-line beat + rule draw themselves with scroll.
      if (isShown(".about-beat")) {
        gsap.fromTo(".about-beat",
          { x: "-4vw", opacity: 0.2 },
          {
            x: "0vw", opacity: 1, ease: "none",
            scrollTrigger: { trigger: ".about-beat", start: "top bottom", end: "bottom 45%", scrub: 0.6 },
          });
      }
      const ruleDraw = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".about-rule", start: "top bottom", end: "top 40%",
          scrub: 0.6, invalidateOnRefresh: true,
        },
      }).fromTo(".about-rule", { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      // Comet head rides the rule's draw tip — same trigger/scrub
      // as the rule, travel is the rule's own width, so it lands
      // exactly on the transparent tip and fades there; scroll up
      // rewinds it. Transform/opacity only.
      const rule = rootRef.current.querySelector(".about-rule");
      ruleDraw
        .fromTo(".about-rule-comet",
          { x: 0, yPercent: -50, opacity: 0 },
          { opacity: 1, duration: 0.1 }, 0)
        .to(".about-rule-comet",
          { x: () => rule.offsetWidth, duration: 1 }, 0)
        .to(".about-rule-comet", { opacity: 0, duration: 0.15 }, 0.85);
      // Giant rows cross the runway in opposite directions, each
      // peaking in opacity mid-viewport. Letters ride a staggered
      // wave into the composed word, then ripple out the other way
      // — typography as motion. Letter tweens are sized
      // (0.32 + 0.18 stagger amount = 0.5) so they end exactly with
      // each half of the row pass and never stretch the timeline.
      (isShown(".about-row") ? gsap.utils.toArray(".about-row") : []).forEach((row, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const letters = row.querySelectorAll(".about-row-letter");
        const fills = row.querySelectorAll(".about-row-fill");
        const rowTl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.7 },
        })
          .fromTo(row,
            { x: `${9 * dir}vw`, opacity: 0.25, rotate: 1 * dir },
            { x: "0vw", opacity: 1, rotate: 0, duration: 0.5 }, 0)
          .fromTo(letters,
            { yPercent: (j) => (j % 2 ? -16 : 16), rotate: (j) => (j % 2 ? 4 : -4) },
            { yPercent: 0, rotate: 0, duration: 0.32, stagger: { amount: 0.18, from: "start" } }, 0)
          .to(row, { x: `${-9 * dir}vw`, opacity: 0.3, rotate: -1 * dir, duration: 0.5 }, 0.5)
          .to(letters,
            { yPercent: (j) => (j % 2 ? 16 : -16), rotate: (j) => (j % 2 ? -4 : 4), duration: 0.32, stagger: { amount: 0.18, from: "start" } }, 0.5);
        // Outlined rows (Storefronts / Motion) fill violet letter
        // by letter on the same wave timing — the outline-to-solid
        // resolve used across the story — peaking as the word
        // composes at 0.5 and draining to a tint on exit; the
        // solid Dashboards row has no fill copies. Scroll up
        // reverses. Opacity only; overlay copies ride inside the
        // letter spans so registration cannot drift.
        if (fills.length) {
          rowTl.fromTo(fills, { opacity: 0 },
            { opacity: 0.55, duration: 0.32, stagger: { amount: 0.18, from: "start" } }, 0)
            .to(fills,
              { opacity: 0.15, duration: 0.32, stagger: { amount: 0.18, from: "start" } }, 0.5);
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about-section" aria-labelledby="statement-heading" className="relative z-10 w-full overflow-hidden px-[var(--story-gutter)] py-[var(--story-section-y)]">
      <div
        aria-hidden="true"
        className="about-glow pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 70% 40%, var(--story-accent-dim), transparent 70%)" }}
      />
      {/* Head-gap lives on the eyebrow, not the statement: the clean
          pass hides the eyebrow, and a margin-top on the statement
          kept 40px (32px mobile) of dead space above it on top of
          the section padding. Hidden eyebrow = no gap; unhiding it
          restores the exact eyebrow-to-statement spacing. */}
      <p className="about-eyebrow story-eyebrow relative mb-[var(--story-head-gap)] hidden text-[#ede9f7]/70">
        <span className="text-[var(--story-accent)]">01</span> — What I build
      </p>

      <div className="relative">
      {/* One line tall (36% of the 3-line statement); GSAP steps
          it down a band per line as the words compose. */}
      {/* Drift wrapper: GSAP moves it with the current line's
          live travel/scale so the beam stays registered on the
          visual word edge, not the layout position. */}
      <div aria-hidden="true" className="about-playhead-drift pointer-events-none absolute inset-0 z-10">
        <div className="about-playhead pointer-events-none absolute left-0 top-0 h-[36%] w-[2px] opacity-0" style={{ background: "linear-gradient(to bottom, transparent, var(--story-accent) 18%, var(--story-accent-soft, var(--story-accent)) 82%, transparent)" }}>
          <span className="absolute -left-[3px] top-[14%] h-2 w-2 rounded-full bg-[var(--story-accent)]" />
        </div>
      </div>
      {/* Floor is 1.2rem, not 1.6rem: the old floor overrode the vw
          size on 320-360px phones and broke the authored lines
          (line 1 ~324px in 282px of content at 320px). Now the vw
          term scales the statement down there (~276px at 320px)
          and 390px+ renders exactly as before. */}
      <h2 id="statement-heading" className="about-statement story-display story-optical relative font-display font-extrabold uppercase leading-[0.98] text-[#ede9f7]" style={{ fontSize: "clamp(1.2rem, 6.8vw, 6.5rem)" }}>
        {LINES.map((line, i) => (
          <span key={i} className={`about-line block ${i === 1 ? "pl-[6vw]" : ""} ${i === 2 ? "pl-[3vw] story-serif story-serif-accent" : ""} ${line.accent ? "text-[var(--story-accent)]" : ""}`}>
            {line.words.map((word, j) => (
              <span key={j} className="about-word inline-block">
                <span className="relative inline-block">
                  {word}
                  <span aria-hidden="true" className="about-word-tick absolute bottom-[0.16em] left-0 h-[2px] w-full origin-left scale-x-0 bg-[var(--story-accent)] opacity-55" />
                  <span aria-hidden="true" className="about-word-key absolute bottom-[0.16em] left-0 h-[max(5px,0.09em)] w-[max(5px,0.09em)] origin-center -translate-x-1/2 scale-0 bg-[var(--story-accent)] opacity-0" />
                </span>
                {j < line.words.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </span>
        ))}
      </h2>
      </div>

      <p className="about-beat story-serif story-serif-line relative mt-[6svh] hidden text-[clamp(1.5rem,3.4vw,2.8rem)] text-[#ede9f7]/80">
        Database to <span className="text-[var(--story-accent)]">deployment.</span>
      </p>
      <div className="relative mt-8">
        <div aria-hidden="true" className="about-rule relative h-[2px] origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-transparent" />
        <span aria-hidden="true" className="about-rule-comet pointer-events-none absolute left-0 top-1/2 -ml-1 h-2 w-2 opacity-0">
          <span className="absolute -inset-[6px] rounded-full bg-[var(--story-accent-dim)]" />
          <span className="absolute inset-0 rounded-full bg-[var(--story-accent)]" />
        </span>
      </div>

      {/* Runway rows: what he builds, as travelling type, not prose */}
      <div aria-hidden="true" className="story-grid relative mt-[8svh] hidden flex-col gap-[4svh] py-[3svh] md:gap-[5svh]">
        {ROWS.map((row) => (
          <p
            key={row.word}
            className={`about-row story-display whitespace-nowrap text-center font-display text-[12vw] font-black uppercase leading-[0.9] md:text-[9.5vw] ${row.outline ? "text-outline" : "text-[#ede9f7]"}`}
          >
            {row.word.split("").map((letter, j) => (
              <span key={j} className="about-row-letter relative inline-block">
                {letter}
                {row.outline ? (
                  <span aria-hidden="true" className="about-row-fill pointer-events-none absolute left-0 top-0 opacity-0" style={{ color: "var(--story-accent)", WebkitTextStroke: "0px transparent" }}>
                    {letter}
                  </span>
                ) : null}
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
