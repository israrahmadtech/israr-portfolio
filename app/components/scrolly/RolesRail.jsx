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
      // their readable class opacity instead of resting at 0.35.
      gsap.set(items, { opacity: 0.32 });
      gsap.set(items[0], { opacity: 1 });
      lines.forEach((line, i) => {
        gsap.set(line, {
          position: "absolute",
          left: "42%",
          right: "6%",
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
          end: "+=1800",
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
      ROLES.forEach((_, i) => {
        const at = i * 0.25;
        tl.to(items[i], { opacity: 1, x: 12, duration: 0.05 }, at + 0.02).to(
          items[i],
          { opacity: 0.32, x: 0, duration: 0.05 },
          at + 0.2
        );
        if (i > 0) {
          tl.to(lines[i - 1], { opacity: 0, scale: 1.015, y: -30, duration: 0.07 }, at)
            .fromTo(
              lines[i],
              { opacity: 0, scale: 0.96, y: 30 },
              { opacity: 1, scale: 1, y: 0, duration: 0.07 },
              at + 0.03
            );
        }
      });
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} id="roles" aria-label="What I build" className="relative z-10 w-full overflow-hidden">
      <div className="rail-stage relative px-[var(--story-gutter)] py-[12svh] lg:py-0">
        {/* Rail the orb rides */}
        <svg
          viewBox="0 0 200 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[31%] top-0 hidden h-full w-[120px] lg:block"
        >
          <path
            d="M100 -20 C 60 220, 140 420, 100 640 C 78 760, 92 840, 100 920"
            fill="none"
            stroke="#ede9f7"
            strokeOpacity="0.5"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div
          aria-hidden="true"
          className="rail-orb pointer-events-none absolute left-[calc(31%+60px)] top-1/2 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #ffffff 0%, #e9e2ff 38%, #b79aff 68%, rgba(142,81,255,0) 100%)",
            boxShadow: "0 0 54px 12px rgba(166,120,255,0.35)",
          }}
        />
        {/* The label list is the desktop rail's index. Below lg it
            would sit as a disconnected list above the statements,
            so each statement carries its own label instead (below)
            and this list only renders in the pinned scene. */}
        <ul className="relative hidden flex-col gap-3 lg:absolute lg:left-[var(--story-gutter)] lg:top-1/2 lg:flex lg:-translate-y-1/2">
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
            <div key={role.label} className="mb-10 last:mb-0 lg:mb-0">
              {/* Paired label for the stacked layout: the statement
                  reads with its role attached, in order, instead of
                  mapping back to a separate list. Hidden in the
                  pinned desktop scene, where the rail list indexes. */}
              <p className="story-label mb-3 text-[var(--story-accent-soft)] lg:hidden">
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
