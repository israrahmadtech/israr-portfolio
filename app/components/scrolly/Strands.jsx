"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The thread fans into strands (reference study 2026-12-31): one
 * hairline splits into seven, each strand carrying one tool, then
 * they converge again into the finale. No pin — the fan opens and closes purely
 * from scroll progress, both directions. Labels only; the detail
 * lives on the About page.
 */
const TOOLS = ["Next.js", "React", "GSAP", "TypeScript", "Node.js", "MongoDB", "Tailwind"];

// Fan rests inside the stage (y 92..524 of 620, centre 308) and
// converges on that same centre line, so the middle strand rests
// still while the others fold onto it — converging at 296 (the
// old value) sat 12 units above the middle label and the whole
// fan closed off-centre.
// Smooth monotonic fan: every control point sits between the
// convergence height and the strand's own height, so strands never
// zigzag or cross a neighbour. They run edge to edge (x -40..1680
// in a 1640 viewBox) instead of ending abruptly mid-screen.
// Each strand reaches its label height before the widest pill's
// left edge and runs flat from there, so the line enters and
// leaves every pill exactly at its label's centre height, masked
// behind the pill. That flatten point cannot be one fixed x:
// the pills are fixed-pixel while the viewBox stretches, so the
// widest pill's left edge sits at ~715 units on desktop but only
// ~374 on a 390px phone and ~277 at 320px. A fixed flatten at
// 700 (the old value) meant the line was still travelling when
// it reached the pill stack on anything below desktop — the top
// strand met the stack ~138px below its label on phones, ~82px
// on tablet, ~33px at 1024px, bunching behind the wrong pills
// while the right side rested flat and correct. The flatten x
// is therefore measured from the real pill at build time (see
// build below), capped at the desktop 700 so wide screens keep
// the authored fan. CLOSED carries the same two-curve command
// structure as FAN so GSAP interpolates number-for-number.
const fanPaths = (flatX) =>
  TOOLS.map((_, i) => {
    const y = 92 + i * 72;
    const mid = 308 + (y - 308) * 0.45;
    const c1 = Math.round(flatX * 0.543);
    const c2 = Math.round(flatX * 0.686);
    return `M-40 308 C ${c1} 308, ${c2} ${mid}, ${flatX} ${y} C ${flatX + 280} ${y}, 1460 ${y}, 1680 ${y}`;
  });
const closedPaths = (flatX) => {
  const c1 = Math.round(flatX * 0.543);
  const c2 = Math.round(flatX * 0.686);
  return TOOLS.map(
    () =>
      `M-40 308 C ${c1} 308, ${c2} 308, ${flatX} 308 C ${flatX + 280} 308, 1460 308, 1680 308`
  );
};
// Server-rendered / no-JS geometry: the desktop fan. The effect
// re-measures and corrects it for the real viewport on mount.
const FAN = fanPaths(700);

export default function Strands() {
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // The label fade window below is derived from the stage height
    // at build time (pitch -> clearFraction -> timeline position),
    // and timeline positions cannot be function-based, so
    // invalidateOnRefresh alone left it stale after a rotation or
    // a big window resize: rotating 390x844 -> 844x390 pins the
    // stage to 340px (pitch 39.5px, pills clear at fan fraction
    // 0.91) but the fade kept the portrait window and reached
    // full opacity while the pills still overlapped. Rebuild the
    // scene when the stage height moves materially; the 24px
    // guard ignores small resizes (pitch shift under ~3px, fade
    // window barely moves) and the svh-sized stage does not
    // change when a mobile address bar shows or hides.
    let mm;
    let builtStageHeight = null;
    let builtFlatX = null;
    // Flatten x from the widest real pill: its left edge in
    // viewBox units, minus a margin so the strand is already
    // flat when it slips behind the pill. Capped at 700 (the
    // desktop fan) and floored at 220 so a very narrow screen
    // still gets a fan, not a kink at the edge.
    const measureFlatX = (stage, labels) => {
      const widest = Math.max(...[...labels].map((l) => l.offsetWidth));
      const pillLeftUnits =
        ((stage.clientWidth - widest) / 2 / stage.clientWidth) * 1640;
      return Math.round(Math.min(700, Math.max(220, pillLeftUnits - 36)));
    };
    const build = () => {
      const stage = rootRef.current.querySelector(".strand-stage");
      const strands = rootRef.current.querySelectorAll(".strand-line");
      const labels = rootRef.current.querySelectorAll(".strand-label");
      builtStageHeight = stage.clientHeight;
      builtFlatX = measureFlatX(stage, labels);
      const fan = fanPaths(builtFlatX);
      const closed = closedPaths(builtFlatX);
      mm = gsap.matchMedia();
      // Reduced motion still gets the measured geometry — the
      // static fan must meet its pills on phones too.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        strands.forEach((line, i) => gsap.set(line, { attr: { d: fan[i] } }));
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      // Timeline time equals scroll progress exactly (ends 1.00):
      // the fan opens 0-0.40, holds its plateau to 0.60 and closes
      // by 1.00.
      strands.forEach((line, i) => {
        tl.fromTo(line, { attr: { d: closed[i] } }, { attr: { d: fan[i] }, duration: 0.4 }, 0)
          .to(line, { attr: { d: closed[i] }, duration: 0.4 }, 0.6);
        // Closed, all seven strands rest on the same centre line,
        // so their authored opacities stack: alpha compositing
        // 0.18..0.30 seven deep reads ~84% white — a bright bar,
        // twice the weight of every other scene's hairline (roles
        // rail 0.45, journey wire ~0.40), entering and leaving the
        // screen as the loudest line on the page. Element opacity
        // now scales with the fan itself: 0.32 closed composites
        // to ~42% (one thread, matching the other scenes), rising
        // to the authored falloff exactly as the strands separate
        // into the plateau, and back down as they fold. Plateau
        // rendering is byte-identical; reduced-motion/no-JS keep
        // the static fan at full authored opacity.
        tl.fromTo(line, { opacity: 0.32 }, { opacity: 1, duration: 0.4 }, 0).to(
          line,
          { opacity: 0.32, duration: 0.4 },
          0.6
        );
      });
      // Labels ride their own strand instead of resting at the fan
      // position while the line is elsewhere: at the old fade-in
      // (0.06-0.34) the outer strand still sat up to ~184 viewBox
      // units from its pill, and on exit labels stayed full-opacity
      // to 0.72 while their strands had already folded ~65 units
      // (~62px desktop) toward centre — the line entered every
      // pill off-centre or missed it entirely, undoing round 202's
      // plateau alignment for most of the pass. Each label now
      // travels with its strand's centre height (offset measured
      // off the stage, so the short-screen 340px stage stays
      // exact) and only fades in once the fan pitch clears the
      // 36px pill (fan fraction 0.55-0.85, timeline 0.22-0.34),
      // fading back out as the pitch closes (0.66-0.78). Dwell is
      // full-opacity 0.34-0.66 with every line through its pill's
      // centre; scroll up reverses exactly.
      labels.forEach((label, i) => {
        const centreOffset = () =>
          ((308 - (92 + i * 72)) / 620) * stage.clientHeight;
        tl.fromTo(label, { y: centreOffset }, { y: 0, duration: 0.4 }, 0).to(
          label,
          { y: centreOffset, duration: 0.4 },
          0.6
        );
      });
      // The fade window is pitch-aware, not fixed: the old
      // 0.22-0.34 / 0.66-0.78 window assumed the desktop pitch
      // (69px, clearing the 36px pill at fan fraction 0.52). On
      // shorter screens the pitch shrinks with the stage — 60.8px
      // at 390x844 (clears at 0.59), 40.9px at 390x568 (0.88),
      // 39.5px on the pinned 340px short-screen stage (0.91) —
      // so labels reached full opacity while their pills still
      // overlapped each other (by ~1-2px at 568px tall, more
      // mid-fade). Fade now starts exactly when the pitch clears
      // the pill and ends as it closes back to it; duration
      // shrinks on short screens so full opacity still lands by
      // the 0.40 plateau (and leaves by 0.60 on exit), keeping
      // the composed dwell. Desktop window barely moves
      // (0.21-0.33 in, 0.67-0.79 out).
      const pitchPx = (stage.clientHeight * 72) / 620;
      const clearFraction = Math.min(0.95, 36 / pitchPx);
      const fadeDuration = Math.min(0.12, 0.4 * (1 - clearFraction));
      tl.fromTo(
        labels,
        { opacity: 0 },
        { opacity: 1, duration: fadeDuration },
        0.4 * clearFraction
      ).to(
        labels,
        { opacity: 0, duration: fadeDuration },
        1 - 0.4 * clearFraction - fadeDuration
      );
        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });
    };
    build();
    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const stage = rootRef.current?.querySelector(".strand-stage");
        if (!stage || builtStageHeight === null) return;
        const labels = rootRef.current.querySelectorAll(".strand-label");
        const heightMoved =
          Math.abs(stage.clientHeight - builtStageHeight) >= 24;
        // Width moves the pill edge (and so the flatten x) even
        // when the svh stage height does not change at all. The
        // guard must stay under the 36-unit safety margin built
        // into measureFlatX: at the old 48 a shrinking window
        // could eat the whole margin and push the flatten point
        // up to 12 units inside the pill edge before any rebuild
        // fired, so the outer strands entered their pills ~9px
        // off-centre — the exact misalignment the measured
        // flatten exists to prevent. 18 keeps at least half the
        // margin in hand at every width; the rebuild is debounced
        // and this scene is seven paths, so it stays cheap.
        const flatMoved =
          Math.abs(measureFlatX(stage, labels) - builtFlatX) >= 18;
        if (!heightMoved && !flatMoved) return;
        mm.revert();
        build();
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="strands"
      aria-labelledby="strands-heading"
      className="story-atmosphere relative w-full overflow-hidden py-[3svh]"
    >
      {/* sr-only heading, same as RolesRail: a named landmark with
          no heading is skipped by heading navigation, and the fan
          labels are the visual — no visible title competing. */}
      <h2 id="strands-heading" className="sr-only">
        Tools I build with
      </h2>
      <svg
        viewBox="0 0 1640 620"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="strand-stage h-[62svh] w-full"
      >
        {FAN.map((d, i) => (
          <path
            key={i}
            className="strand-line"
            d={d}
            fill="none"
            stroke="#ede9f7"
            /* Symmetric falloff from the centre strand (the spine
               the fan folds onto), not a top-to-bottom fade: the
               old 0.34 - i*0.03 left the bottom tools' lines at
               0.16, half the top strand's weight, so the fan read
               lopsided at the plateau. Centre 0.30, edges 0.18 —
               total ink drops too (1.75 -> 1.62 summed opacity). */
            strokeOpacity={0.3 - Math.abs(i - 3) * 0.04}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {/* No caption: "Still building — still evolving" already
          closes journey chapter 04, so repeating it here made the
          fan screen carry two ideas (slogan + tools). The labels
          are the scene; the sr-only heading names it. */}
      {/* Label pitch matches the fan: strands sit 72 viewBox units
          apart over the 62svh stage (72/620 x 62svh = 7.2svh), so
          the gap is that pitch minus the 36px label pill (leading-6
          24px + py-1.5 12px, pinned explicitly below). The fan
          centre (y 308) rests at 3svh pad + 30.8svh = 33.8svh,
          0.2svh above the 68svh section's centre, so the list
          shifts up 0.2svh and every label centres exactly on its
          strand at the plateau (the old +0.4svh rested every label
          0.6svh — ~6px desktop — below its line). */}
      {/* Short screens: global.css pins the stage to 340px and
          re-derives this gap from that height, so labels stay on
          their strands when 7.2svh pitch drops below the 36px pill. */}
      <ul className="strand-list pointer-events-none absolute inset-0 flex -translate-y-[0.2svh] flex-col items-center justify-center gap-[max(0px,calc(7.2svh-2.25rem))]">
        {TOOLS.map((tool) => (
          <li
            key={tool}
            /* Left padding carries the pill's 1.75rem PLUS the
               tracking unit that trails the last glyph, so the word
               rests centred in the pill. story-center-track cannot do
               this here: it is unlayered CSS, so its padding-inline-
               start overrode the layered px-7 utility outright and
               left ~5px on the left against 28px on the right — every
               label sat 14px left of its pill's centre. Tracking reads
               the action token (0.3em desktop, byte-identical) instead
               of a hard-coded copy: every other tracked voice tightens
               on phones (eyebrow .32->.24em, label .25->.18em, action
               .3->.22em) and this label was the one holdout, resting
               widest relative to the screen exactly where space is
               tightest. */
            className="strand-label rounded-full bg-[#0a0812] pl-[calc(1.75rem_+_var(--story-action-tracking))] pr-7 ring-1 ring-[#ede9f7]/10 py-1.5 font-display text-lg font-bold uppercase leading-6 tracking-[var(--story-action-tracking)] text-[#ede9f7] md:text-xl"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
