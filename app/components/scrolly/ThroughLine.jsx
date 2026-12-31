"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * THE thread (user 2026-12-31: "mujhe sara landing page us SVG
 * animation pr chahye"). One hairline lives behind the WHOLE
 * landing and changes job per act, exactly like the reference:
 * hero wave -> statement rail -> journey wire -> projects diagonal
 * -> strands convergence -> finale orbit. A soft orb rides it from
 * the first pixel to the last. The path morphs continuously with
 * scroll progress (scrub, both directions, no pin); sections are
 * stations the thread passes through, not boxes it sits between.
 */
// Every shape is M + four cubics (26 numbers): GSAP interpolates the
// numbers in order, so identical command structure is what makes the
// morph continuous. The first five are the authored curves subdivided
// (de Casteljau), same geometry, four segments each.
const SHAPES = [
  // Hero: low wave under the name
  "M-60 640 C 160 585, 350 618, 530 642 C 710 668, 880 685, 1060 600 C 1185 542, 1285 532, 1379 526 C 1472 519, 1560 515, 1660 470",
  // Statement: turns down into a vertical rail at ~33%
  "M-60 170 C 120 200, 254 238, 348 292 C 442 348, 496 420, 518 520 C 532 585, 531 652, 532 725 C 534 798, 538 875, 560 960",
  // Journey: the horizontal wire cards ride
  "M-60 300 C 130 300, 262 360, 389 412 C 515 465, 635 510, 800 480 C 965 450, 1088 382, 1215 326 C 1342 269, 1475 222, 1660 235",
  // Projects: long diagonal climb
  "M-60 780 C 75 750, 204 712, 332 669 C 461 626, 590 577, 725 524 C 860 471, 1001 413, 1155 354 C 1309 294, 1475 232, 1660 170",
  // Strands: converges to one calm line
  "M-60 450 C 95 444, 246 442, 394 443 C 542 444, 688 447, 830 449 C 972 452, 1112 455, 1251 455 C 1389 455, 1525 452, 1660 445",
  // Finale: closes into an orbit around the email
  "M800 130 C 1160 130, 1430 315, 1430 500 C 1430 705, 1160 830, 800 830 C 440 830, 170 705, 170 500 C 170 315, 440 130, 800 130",
];

export default function ThroughLine() {
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const litRef = useRef(null);
  const litGlowRef = useRef(null);
  const orbWrapRef = useRef(null);
  const orbRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const path = pathRef.current;
    const lit = litRef.current;
    const litGlow = litGlowRef.current;
    const orbWrap = orbWrapRef.current;
    const orb = orbRef.current;
    const glow = glowRef.current;
    if (!path || !orbWrap || !orb) return;

    // Position lives on the wrapper, scale/opacity on the inner orb:
    // one transform owner each, so the scrubbed swell can never
    // overwrite the travel (or vice versa).
    // Viewport size cached and refreshed on resize only; the path
    // itself morphs, so its length is still read per tick.
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const placeOrb = (progress) => {
      const len = path.getTotalLength();
      const pt = path.getPointAtLength(progress * len);
      const x = (pt.x / 1600) * vw;
      const y = (pt.y / 900) * vh;
      orbWrap.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      // The travelled part of the thread lights up behind the orb:
      // dash length is the orb's own arc position, so the bright
      // segment always ends exactly under the orb, both directions.
      const dash = `${progress * len} ${len}`;
      if (lit) lit.style.strokeDasharray = dash;
      if (litGlow) litGlow.style.strokeDasharray = dash;
    };
    placeOrb(0);

    // Morph anchors are the acts' real centres, not equal fifths:
    // the acts have very different scroll lengths (pinned roles and
    // journey scenes run far longer than strands), so equal segments
    // formed each shape before or after its act. Shape i is fully
    // formed when act i is centred; between centres it morphs.
    // Pinned acts measure through their pin-spacer, so the shape
    // holds for the whole pinned dwell. Hero anchors at 0 so the
    // first viewport rests on the wave.
    const ACT_IDS = ["hero", "roles", "journey", "projects", "strands", "finale"];
    const measureAnchors = () => {
      const scrollable = document.documentElement.scrollHeight - vh;
      if (scrollable <= 0) return null;
      const anchors = ACT_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const box = el.closest(".pin-spacer") || el;
        const rect = box.getBoundingClientRect();
        const centre = rect.top + window.scrollY + rect.height / 2;
        return (centre - vh / 2) / scrollable;
      });
      if (anchors.some((a) => a === null)) return null;
      anchors[0] = 0;
      for (let i = 1; i < anchors.length; i += 1) {
        anchors[i] = Math.min(0.98, Math.max(anchors[i], anchors[i - 1] + 0.04));
      }
      return anchors;
    };

    let tl = null;
    let anchors = null;
    const build = (next) => {
      anchors = next;
      tl?.scrollTrigger?.kill();
      tl?.kill();
      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => placeOrb(self.progress),
          onRefresh: (self) => placeOrb(self.progress),
        },
      });
      SHAPES.slice(1).forEach((d, i) => {
        tl.to(
          [path, lit, litGlow],
          { attr: { d }, duration: anchors[i + 1] - anchors[i] },
          anchors[i],
        );
      });
      // The violet dune glow drifts opposite the orb's travel so the
      // background itself is always moving in a different direction.
      tl.fromTo(glow, { x: "-18vw", y: "-10vh" }, { x: "22vw", y: "14vh", duration: 0.5 }, 0)
        .to(glow, { x: "-14vw", y: "-6vh", duration: 0.5 }, 0.5);
      // Orb swells mid-journey, settles for the finale orbit.
      tl.fromTo(orb, { scale: 0.75, opacity: 0.85 }, { scale: 1.25, opacity: 1, duration: 0.45 }, 0)
        .to(orb, { scale: 0.9, opacity: 0.95, duration: 0.55 }, 0.45);
      // Hold the orbit shape from the finale centre to max scroll.
      tl.to({}, { duration: Math.max(0, 1 - anchors[anchors.length - 1]) }, anchors[anchors.length - 1]);
      placeOrb(tl.scrollTrigger?.progress ?? 0);
    };
    // First build may run before the pinned scenes create their
    // spacers, so re-measure after every ScrollTrigger refresh and
    // rebuild only when an anchor actually moved.
    build(measureAnchors() ?? SHAPES.map((_, i) => i / (SHAPES.length - 1)));
    const onRefresh = () => {
      const next = measureAnchors();
      if (!next) return;
      if (next.some((a, i) => Math.abs(a - anchors[i]) > 0.005)) {
        requestAnimationFrame(() => build(next));
      }
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      placeOrb(tl?.scrollTrigger?.progress ?? 0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      tl?.scrollTrigger?.kill();
      tl?.kill();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={glowRef}
        className="absolute left-[calc(50%-42.5vmin)] top-[calc(50%-42.5vmin)] h-[85vmin] w-[85vmin] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(142,81,255,0.16) 0%, rgba(142,81,255,0.05) 48%, transparent 72%)",
        }}
      />
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="thread-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ede9f7" stopOpacity="0.25" />
            <stop offset="45%" stopColor="#ede9f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d={SHAPES[0]}
          fill="none"
          stroke="url(#thread-grad)"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        {/* Lit travelled segment (glow under core), drawn to the orb
            via stroke-dasharray in placeOrb; hidden at rest so
            reduced-motion/no-JS keeps the plain thread. */}
        <path
          ref={litGlowRef}
          d={SHAPES[0]}
          fill="none"
          stroke="#8e51ff"
          strokeOpacity="0.18"
          strokeWidth="7"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ strokeDasharray: "0 9999" }}
        />
        <path
          ref={litRef}
          d={SHAPES[0]}
          fill="none"
          stroke="#c4b5fd"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ strokeDasharray: "0 9999" }}
        />

      </svg>
      {/* Wrapper carries position (resting on the hero wave start,
          -60/1600 vw, 640/900 vh, so reduced-motion/no-JS is composed
          too); inner orb carries the scrubbed swell. */}
      <div
        ref={orbWrapRef}
        className="absolute left-0 top-0 will-change-transform"
        style={{ transform: "translate(-3.75vw, 71.1vh) translate(-50%, -50%)" }}
      >
        <div
          ref={orbRef}
          className="h-16 w-16 rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #ffffff 0%, #e9e2ff 38%, #b79aff 68%, rgba(142,81,255,0) 100%)",
            boxShadow: "0 0 44px 10px rgba(166,120,255,0.35)",
          }}
        />
      </div>
    </div>
  );
}
