"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Roles act: the ONE global thread (ThroughLine) passes down the
 * 27% zone where this scene's own rail used to sit — that rail and
 * its orb are subtracted (user verdict 2027-01-01: one continuous
 * SVG, not three section-local ones). What remains here is the
 * index list (only the active role bright) and huge serif
 * statements depth-crossfading on the right. One idea per screen,
 * almost no text. Pinned; scrubbed both ways.
 */
const ROLES = [
  { label: "storefronts", line: "Production storefronts, live and taking orders." },
  { label: "dashboards", line: "Admin dashboards the client can actually run." },
  { label: "motion", line: "Interfaces that move with intent, not noise." },
  { label: "GSAP", line: "Scroll stories that prove the craft." },
];

export default function RolesRail() {
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = rootRef.current.querySelector(".rail-stage");
      const items = rootRef.current.querySelectorAll(".rail-item");
      const lines = rootRef.current.querySelectorAll(".rail-line");
      gsap.set(stage, { height: "100svh" });
      // Scene chrome (index list) and the paired-label
      // suppression belong to the pinned scene only. They render
      // hidden so the reduced-motion / no-JS desktop fallback is a
      // clean stacked read — label + statement per role — instead
      // of the orb and absolute index list colliding with the
      // in-flow statements.
      gsap.set(rootRef.current.querySelector(".rail-index"), { display: "flex" });
      gsap.set(rootRef.current.querySelectorAll(".rail-paired-label"), { display: "none" });
      gsap.set(rootRef.current.querySelectorAll(".rail-block"), { marginBottom: 0 });
      // The lines position at top 50% of their container; once they
      // go absolute the container collapses to zero height and 50%
      // resolves to the stage's top edge, centring every statement
      // half off-screen. Pin the container to the stage height in
      // the pinned scene only — stacked/reduced-motion layout keeps
      // its natural height from the in-flow lines.
      gsap.set(rootRef.current.querySelector(".rail-lines"), { height: "100%" });
      // The dim inactive state belongs to the pinned desktop scene
      // only, where each role brightens in turn. Below lg (and under
      // reduced motion) there is no active state, so the labels keep
      // their readable class opacity. Inactive rests at 0.5, not
      // 0.32: 0.32 of #ede9f7 on the ink ground is 2.52:1 contrast
      // (fails AA for the one label list sighted users index by),
      // 0.5 is 4.62:1 and still clearly dim against the active 1.
      gsap.set(items, { opacity: 0.5 });
      // First role starts composed, label already shifted: the pin
      // opens on a settled screen, nothing slides in after arrival.
      gsap.set(items[0], { opacity: 1 });
      lines.forEach((line, i) => {
        gsap.set(line, {
          position: "absolute",
          // The global thread passes at 27% with its orb (radius
          // ~32px); a flat 35% left let the orb cross the
          // statement's first glyphs at lg widths (1024px: orb
          // edge ~550px vs text at 358px is clear, but the max()
          // floor keeps a 12px gap at every width). Wide desktop
          // composition is unchanged.
          left: "max(35%, calc(27% + 108px))",
          right: "8%",
          top: "50%",
          yPercent: -50,
          opacity: i === 0 ? 1 : 0,
          // Depth resolve via scale, not an animated blur filter:
          // filter on 4.6rem type repaints the whole line every
          // scrub tick. Transform/opacity stay on the compositor.
          scale: i === 0 ? 1 : 0.96,
          transformOrigin: "left center",
        });
      });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=900",
          // Same smoothing as the through-line (0.5) and the
          // stacked band below: during the pin the orb travels
          // down the 27% zone while statements hand over at
          // authored quarters, and a faster 0.45 catch-up let
          // the handover run ahead of the orb on a fast scroll
          // — statement changed while the thread still rested
          // at the previous quarter. One clock for the scene;
          // at rest every handover lands at the same scroll
          // position as before.
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      ROLES.forEach((_, i) => {
        const at = i * 0.25;
        if (i === 0) return;
        // Sequential handover, never two statements at once: the
        // outgoing line fully leaves (0.03) before the next enters
        // (0.04), so no screen rests with two half-faded statements
        // overlapping. The windows are kept tight — at the old
        // 0.04 + 0.05 the pin spent 81px of its 900px scroll (three
        // times over) with no composed statement on screen at all,
        // only the index and the thread; 0.03 + 0.04 cuts that
        // blank stretch to 63px and gives the saved scroll to the
        // composed dwell instead. Labels move in the same windows —
        // outgoing dims as its statement leaves, incoming brightens
        // as its statement arrives — so exactly one label is bright
        // and it always matches the statement on screen. Each
        // statement then dwells composed until the next boundary
        // (last one holds to pin end, label bright with it).
        tl.to(lines[i - 1], { opacity: 0, scale: 1.015, y: -30, duration: 0.03 }, at)
          .to(items[i - 1], { opacity: 0.5, duration: 0.03 }, at)
          .fromTo(
            lines[i],
            { opacity: 0, scale: 0.96, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 0.04 },
            at + 0.03
          )
          .to(items[i], { opacity: 1, duration: 0.04 }, at + 0.03);
      });
      // Pad to 1.00: scrub maps scroll progress onto the
      // timeline's total duration, and the last handover ends at
      // 0.82 — unpadded, the quarters stretched and the last
      // statement only finished composing exactly as the pin
      // released, with zero dwell, while the first rested composed
      // for ~30% of the pin. Padded, every handover sits at its
      // authored quarter and the last statement dwells composed
      // for the final 18% (~162px of scroll), matching the middle
      // statements' dwell (compose at quarter + 0.07, hold to the
      // next quarter: 0.18).
      tl.to({}, { duration: 0.18 }, 0.82);
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    // Below lg the statements stack with no pin, so all four sat
    // full-bright on one phone screen at once (~172px pitch in an
    // 844px viewport) — four ideas competing, where the pinned
    // scene shows exactly one. Same remedy as the hero beats:
    // each block brightens in a narrow band around the viewport
    // centre (progress 0.5 is exactly centre by construction of
    // the start/end), resting dim outside it. The band has a
    // flat top, not a triangle peak: full opacity holds across
    // a plateau around centre (0.45-0.55 on portrait screens,
    // ~80px of scroll on a phone) instead of touching full
    // opacity for one instant and immediately dimming, and the
    // plateau widens on short screens (measured below) so the
    // handover never leaves every statement dim at once.
    // Scroll up reverses exactly; reduced-motion/no-JS keeps
    // the full static stack. Opacity only, no layout change.
    // The dim floor is split per element, not one block opacity:
    // 0.45 on the whole block left the 11px mono label at 2.92:1
    // contrast (accent-soft on ink), unreadable as an index,
    // while the large statement at the same 0.45 is 3.94:1 and
    // passes for display type. So the statement keeps its 0.45
    // floor and the label rests at 0.68 (5.36:1 on ink, 5.07:1
    // over the atmosphere glow) — same centre-bright hierarchy,
    // every resting label actually legible.
    // The plateau width is measured, not fixed: the fixed
    // 0.45-0.55 band only hands over cleanly while the block
    // pitch is under ~28% of a pass (portrait phones/tablets).
    // On short or landscape screens the pitch reaches ~49% of
    // the pass (844x390), so one statement reached its dim
    // floor before the next even started rising and the screen
    // rested with everything dim. Widening the half-plateau to
    // offset/2 - rise makes the next rise start exactly as the
    // current fall ends at any geometry; portrait measurements
    // clamp to the original 0.05, so those screens are
    // unchanged. Split by aspect ratio so rotating the device
    // rebuilds the timelines with fresh measurements.
    const stackedBand = () => {
      const blocks = gsap.utils.toArray(
        rootRef.current.querySelectorAll(".rail-block")
      );
      let timelines = [];
      let signature = "";
      // The fonts-ready promise below cannot be unsubscribed, and
      // it can resolve after this band has been cleaned up (the
      // visitor rotates/resizes across lg, or toggles reduced
      // motion, before the serif swaps in). Without this guard the
      // late schedule() rebuilt the stacked timelines outside the
      // matchMedia context, and their opacity tweens then fought
      // the pinned scene — statements resting dim under a second,
      // invisible clock. Cleanup flips the flag; a late build is
      // a no-op.
      let disposed = false;
      // The plateau maths above is baked into timeline positions
      // at build time, but matchMedia only rebuilds on a
      // breakpoint/aspect crossing. A same-aspect resize (split
      // screen, foldable, dragged window) or the serif font
      // swapping in after mount changes pitch/pass underneath
      // the timelines: shrink a portrait phone from 844 to
      // 500px tall and the stale 0.05 half-plateau leaves ~23px
      // of scroll where the outgoing statement has dimmed and
      // the next has not started rising — everything dim, the
      // exact failure the measured plateau exists to prevent.
      // Rebuild only when the measured geometry actually
      // changes (signature), debounced; authored sizes measure
      // the same signature and never rebuild.
      const build = () => {
        if (disposed) return;
        const pitch =
          blocks.length > 1 ? blocks[1].offsetTop - blocks[0].offsetTop : 0;
        const next = [
          window.innerHeight,
          pitch,
          ...blocks.map((block) => block.offsetHeight),
        ].join("/");
        if (next === signature) return;
        signature = next;
        timelines.forEach((tl) => {
          tl.scrollTrigger?.kill();
          tl.kill();
        });
        timelines = blocks.map((block) => {
          const label = block.querySelector(".rail-paired-label");
          const line = block.querySelector(".rail-line");
          const pass = window.innerHeight * 0.8 + block.offsetHeight;
          const offset = pitch > 0 ? pitch / pass : 0;
          const half = Math.min(0.2, Math.max(0.05, offset / 2 - 0.09));
          const rise = 0.41 - half;
          const fall = 0.5 + half;
          return gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: block, start: "top 90%", end: "bottom 10%", scrub: 0.5 },
            })
            .fromTo(line, { opacity: 0.45 }, { opacity: 1, duration: 0.09 }, rise)
            .fromTo(label, { opacity: 0.68 }, { opacity: 1, duration: 0.09 }, rise)
            .to(line, { opacity: 0.45, duration: 0.09 }, fall)
            .to(label, { opacity: 0.68, duration: 0.09 }, fall)
            // Pad to 1.00: scrub maps scroll progress onto the
            // timeline's total duration, so an unpadded timeline
            // would shift the plateau off-centre.
            .to({}, { duration: 0.41 - half }, fall + 0.09);
        });
      };
      build();
      let timer = 0;
      const schedule = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(build, 150);
      };
      window.addEventListener("resize", schedule);
      document.fonts?.ready.then(schedule);
      return () => {
        disposed = true;
        window.removeEventListener("resize", schedule);
        window.clearTimeout(timer);
        timelines.forEach((tl) => {
          tl.scrollTrigger?.kill();
          tl.kill();
        });
        // Rebuilt timelines were created outside the matchMedia
        // context, so its revert cannot clear their inline
        // opacity — clear it here or a switch to reduced motion
        // could rest on a stale dim statement.
        gsap.set(
          blocks.flatMap((block) => [
            block.querySelector(".rail-paired-label"),
            block.querySelector(".rail-line"),
          ]),
          { clearProps: "opacity" }
        );
      };
    };
    mm.add(
      "(max-width: 1023.98px) and (max-aspect-ratio: 1/1) and (prefers-reduced-motion: no-preference)",
      stackedBand
    );
    mm.add(
      "(max-width: 1023.98px) and (min-aspect-ratio: 10001/10000) and (prefers-reduced-motion: no-preference)",
      stackedBand
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} id="roles" aria-labelledby="roles-heading" className="story-atmosphere relative z-10 w-full overflow-hidden">
      {/* Every other act carries a real heading; this one and Strands
          were named landmarks with no heading, so heading navigation
          skipped straight from the hero h1 to the journey h2 and the
          act never appeared in the outline. sr-only: the statements
          themselves are the visual, a visible title would be a second
          idea on the pinned screen. */}
      <h2 id="roles-heading" className="sr-only">
        What I build
      </h2>
      {/* No lg:py-0: that assumed the pinned 100svh stage, but the
          reduced-motion / no-JS desktop fallback is a stacked read
          and rested with its first label flush against the hero and
          its last statement flush against the journey. Keeping the
          10svh padding costs the pinned scene nothing — the index
          centres on the padding box (still 50% of 100svh), and the
          lines container (height 100% of the
          content box, offset by the top padding) still centres at
          10svh + 40svh = 50svh. */}
      <div className="rail-stage relative px-[var(--story-gutter)] py-[10svh]">
        {/* The label list is the desktop rail's index. Below lg it
            would sit as a disconnected list above the statements,
            so each statement carries its own label instead (below)
            and this list only renders in the pinned scene. */}
        <ul className="rail-index absolute left-[var(--story-gutter)] top-1/2 hidden -translate-y-1/2 flex-col gap-3">
          {ROLES.map((role) => (
            <li
              key={role.label}
              className="rail-item text-xl font-medium tracking-wide text-[#ede9f7] opacity-70 first:opacity-100 lg:text-2xl"
            >
              {role.label}
            </li>
          ))}
        </ul>
        <div className="rail-lines relative">
          {ROLES.map((role, i) => (
            <div key={role.label} className="rail-block mb-10 last:mb-0">
              {/* Paired label for the stacked layout (phones and
                  the reduced-motion / no-JS desktop fallback): the
                  statement reads with its role attached, in order.
                  The pinned scene hides it — the rail index list
                  does that job there. */}
              <p className="rail-paired-label story-label mb-3 text-[var(--story-accent-soft)]">
                {String(i + 1).padStart(2, "0")} — {role.label}
              </p>
              {/* Tablet stacked read gets a larger statement size:
                  at the shared 5.2vw the 17ch measure is only ~55%
                  of the content width at 768-1023px (374px of
                  676px), so each statement rested as a narrow
                  column with the right ~45% of the screen empty —
                  no rail/orb there to fill it, unlike desktop.
                  6.8vw widens the measure to ~72% of content while
                  keeping three composed lines, so block pitch grows
                  and the centre-bright plateau keeps its neighbours
                  dim. Phones (2rem floor) and the pinned lg scene
                  are unchanged. */}
              <p className="rail-line story-serif story-serif-line max-w-[17ch] text-[clamp(2rem,5.2vw,5.4rem)] text-[#ede9f7] md:max-lg:text-[6.8vw]">
                {role.line}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
