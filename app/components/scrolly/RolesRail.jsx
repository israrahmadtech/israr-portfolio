"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Orb-rail act (reference study 2026-12-31): the thread turns down
 * into a vertical rail, a large orb travels it, the left list keeps
 * only the active role bright, and huge serif statements depth-
 * crossfade on the right. One idea per screen, almost no text.
 * Pinned like the reference's cards sequence; scrubbed both ways.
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
      const orb = rootRef.current.querySelector(".rail-orb");
      const items = rootRef.current.querySelectorAll(".rail-item");
      const lines = rootRef.current.querySelectorAll(".rail-line");
      gsap.set(stage, { height: "100svh" });
      // Scene chrome (rail, orb, index list) and the paired-label
      // suppression belong to the pinned scene only. They render
      // hidden so the reduced-motion / no-JS desktop fallback is a
      // clean stacked read — label + statement per role — instead
      // of the orb and absolute index list colliding with the
      // in-flow statements.
      gsap.set(rootRef.current.querySelectorAll(".rail-chrome"), { display: "block" });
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
          // Orb centre sits at 27% + 60px and swells to a ~35px
          // radius; a flat 35% left let it (and its glow) cross
          // the statement's first glyphs at lg widths (1024px:
          // orb edge 371px vs text at 358px) while it passes the
          // centred lines mid-pin. The max() floor keeps a 12px
          // clear gap until 35% takes over above ~1350px, so wide
          // desktop composition is unchanged.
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
          scrub: 0.45,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      // Orb travels the rail top to bottom, swelling as it goes.
      // Travel is capped on short screens: a flat 32vh put the
      // orb's top edge under the 57px solid nav on the pin's
      // first composed screen below ~441px height (43px at
      // 1024x360), so the one focal element rested clipped by
      // the header. Capping travel at half the stage minus 96px
      // keeps the orb top at ~74px there; above ~533px height
      // the 32vh travel is smaller and wins, so normal desktop
      // composition is unchanged. Function-based values +
      // invalidateOnRefresh re-measure on resize/rotation.
      const orbTravel = () =>
        Math.min(stage.clientHeight * 0.32, stage.clientHeight / 2 - 96);
      gsap.set(orb, { xPercent: -50, yPercent: -50 });
      tl.fromTo(
        orb,
        { y: () => -orbTravel(), scale: 0.7, opacity: 0.9 },
        { y: () => orbTravel(), scale: 1.1, opacity: 1, duration: 1 },
        0
      );
      // The rail is a wavy curve, not a straight drop: its centre
      // drifts -6.6px -> +6.8px -> -6.7px across the orb's travel
      // band (curve sampled numerically; the 120px-wide SVG maps
      // viewBox units at 0.6px each). A straight vertical orb sat
      // up to ~7px off the line it rides, so x follows the curve
      // in segments (within ~1.4px of the true centre throughout).
      // x is the curve offset only; centring is xPercent/yPercent
      // -50 set above. The old values folded in a -32px half-width
      // for a Tailwind translate GSAP had already replaced, which
      // parked the orb a full radius LEFT of the rail it rides.
      [
        [0, -6.6, -0.6, 0.25],
        [0.25, -0.6, 6.2, 0.25],
        [0.5, 6.2, 6.8, 0.125],
        [0.625, 6.8, 4, 0.125],
        [0.75, 4, -6.7, 0.25],
      ].forEach(([at, from, to, duration]) => {
        tl.fromTo(orb, { x: from }, { x: to, duration }, at);
      });
      ROLES.forEach((_, i) => {
        const at = i * 0.25;
        if (i === 0) return;
        // Sequential handover, never two statements at once: the
        // outgoing line fully leaves (0.04) before the next enters
        // (0.05), so no screen rests with two half-faded statements
        // overlapping. Labels move in the same windows — outgoing
        // dims as its statement leaves, incoming brightens as its
        // statement arrives — so exactly one label is bright and it
        // always matches the statement on screen. Each statement
        // then dwells composed until the next boundary (last one
        // holds to pin end, label bright with it).
        tl.to(lines[i - 1], { opacity: 0, scale: 1.015, y: -30, duration: 0.04 }, at)
          .to(items[i - 1], { opacity: 0.5, duration: 0.04 }, at)
          .fromTo(
            lines[i],
            { opacity: 0, scale: 0.96, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 0.05 },
            at + 0.04
          )
          .to(items[i], { opacity: 1, duration: 0.05 }, at + 0.04);
      });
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
    // flat top, not a triangle peak: full opacity holds
    // 0.45-0.55 so the centred statement dwells composed for
    // ~10% of its pass (~80px of scroll on a phone) instead of
    // touching full opacity for one instant and immediately
    // dimming. Neighbours sit ~0.21 of a pass away (phones) to
    // ~0.19 (tablet portrait), so through the whole plateau the
    // blocks above and below are still at or below the rise
    // threshold and rest dim — only the centred role reads.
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
    mm.add("(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".rail-block").forEach((block) => {
        const label = block.querySelector(".rail-paired-label");
        const line = block.querySelector(".rail-line");
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: block, start: "top 90%", end: "bottom 10%", scrub: 0.5 },
        })
          .fromTo(line, { opacity: 0.45 }, { opacity: 1, duration: 0.09 }, 0.36)
          .fromTo(label, { opacity: 0.68 }, { opacity: 1, duration: 0.09 }, 0.36)
          .to(line, { opacity: 0.45, duration: 0.09 }, 0.55)
          .to(label, { opacity: 0.68, duration: 0.09 }, 0.55)
          // Pad to 1.00: scrub maps scroll progress onto the
          // timeline's total duration, so an unpadded timeline
          // would shift the plateau off-centre.
          .to({}, { duration: 0.36 }, 0.64);
      });
    });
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
          10svh padding costs the pinned scene nothing — the orb,
          rail and index centre on the padding box (still 50% of
          100svh), and the lines container (height 100% of the
          content box, offset by the top padding) still centres at
          10svh + 40svh = 50svh. */}
      <div className="rail-stage relative px-[var(--story-gutter)] py-[10svh]">
        {/* Rail the orb rides */}
        <svg
          viewBox="0 0 200 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="rail-chrome pointer-events-none absolute left-[27%] top-0 hidden h-full w-[120px]"
        >
          <path
            d="M100 -20 C 60 220, 140 420, 100 640 C 78 760, 92 840, 100 920"
            fill="none"
            stroke="#ede9f7"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div
          aria-hidden="true"
          className="rail-chrome rail-orb pointer-events-none absolute left-[calc(27%+60px)] top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            // No box-shadow glow on top of the gradient (same
            // subtraction as the journey orb): the radial
            // already fades to transparent at its edge, so the
            // shadow was a second glow system around the one
            // orb, repainting a 40px-blur box on every scrub
            // tick as the orb travels/scales the rail.
            background:
              "radial-gradient(circle at 35% 35%, #ffffff 0%, #e9e2ff 38%, #b79aff 68%, rgba(142,81,255,0) 100%)",
          }}
        />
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
