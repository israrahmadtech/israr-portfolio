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
  { label: "gsap", line: "Scroll stories that prove the craft." },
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
      gsap.set(items[0], { opacity: 1, x: 12 });
      lines.forEach((line, i) => {
        gsap.set(line, {
          position: "absolute",
          left: "38%",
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
          end: "+=1200",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      // Orb travels the rail top to bottom, swelling as it goes.
      tl.fromTo(
        orb,
        { y: "-32vh", scale: 0.65, opacity: 0.8 },
        { y: "32vh", scale: 1.15, opacity: 1, duration: 1 },
        0
      );
      // The rail is a wavy curve, not a straight drop: its centre
      // drifts -6.6px -> +6.8px -> -6.7px across the orb's travel
      // band (curve sampled numerically; the 120px-wide SVG maps
      // viewBox units at 0.6px each). A straight vertical orb sat
      // up to ~7px off the line it rides, so x follows the curve
      // in segments (within ~1.4px of the true centre throughout).
      // Values include the -32px half-width centring the
      // -translate-x-1/2 class sets, which GSAP's x replaces.
      [
        [0, -38.6, -32.6, 0.25],
        [0.25, -32.6, -25.8, 0.25],
        [0.5, -25.8, -25.2, 0.125],
        [0.625, -25.2, -28, 0.125],
        [0.75, -28, -38.7, 0.25],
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
          .to(items[i - 1], { opacity: 0.5, x: 0, duration: 0.04 }, at)
          .fromTo(
            lines[i],
            { opacity: 0, scale: 0.96, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 0.05 },
            at + 0.04
          )
          .to(items[i], { opacity: 1, x: 12, duration: 0.05 }, at + 0.04);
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
    // the start/end), resting at 0.45 outside it. The band has a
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
    mm.add("(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray(".rail-block").forEach((block) => {
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: block, start: "top 90%", end: "bottom 10%", scrub: 0.5 },
        })
          .fromTo(block, { opacity: 0.45 }, { opacity: 1, duration: 0.09 }, 0.36)
          .to(block, { opacity: 0.45, duration: 0.09 }, 0.55)
          // Pad to 1.00: scrub maps scroll progress onto the
          // timeline's total duration, so an unpadded timeline
          // would shift the plateau off-centre.
          .to({}, { duration: 0.36 }, 0.64);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} id="roles" aria-labelledby="roles-heading" className="relative z-10 w-full overflow-hidden">
      {/* Every other act carries a real heading; this one and Strands
          were named landmarks with no heading, so heading navigation
          skipped straight from the hero h1 to the journey h2 and the
          act never appeared in the outline. sr-only: the statements
          themselves are the visual, a visible title would be a second
          idea on the pinned screen. */}
      <h2 id="roles-heading" className="sr-only">
        What I build
      </h2>
      <div className="rail-stage relative px-[var(--story-gutter)] py-[12svh]">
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
            strokeOpacity="0.32"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div
          aria-hidden="true"
          className="rail-chrome rail-orb pointer-events-none absolute left-[calc(27%+60px)] top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #ffffff 0%, #e9e2ff 38%, #b79aff 68%, rgba(142,81,255,0) 100%)",
            boxShadow: "0 0 40px 8px rgba(166,120,255,0.28)",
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
              className="rail-item text-xl font-medium lowercase tracking-wide text-[#ede9f7] opacity-70 first:opacity-100 lg:text-2xl"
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
              <p className="rail-line story-serif story-serif-line max-w-[16ch] text-[clamp(2rem,4.6vw,4.6rem)] text-[#ede9f7]">
                {role.line}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
