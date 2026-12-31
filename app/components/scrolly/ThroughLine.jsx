"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The through-line: one vertical thread that draws itself as the story
 * scrolls, travelling the whole page and joining every act. Progress is
 * tied to scroll position (scrub), nothing is pinned, and scrolling up
 * rewinds it. The travelling dot is a transform-only group (halo + ring
 * + core, no drop-shadow filter repainting on every scroll tick), and
 * the whole thread breathes in opacity with page progress — quieter
 * over the hero/finale type, present through the middle acts. The
 * viewBox is inset top/bottom so the dot is never clipped by the
 * viewport edge at the very start or end of the story.
 */
export default function ThroughLine() {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);
  const readoutRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(readoutRef.current, { opacity: 1 });

    const path = pathRef.current;
    const echo = svgRef.current.querySelector(".story-line-echo");
    const track = svgRef.current.querySelector(".story-line-track");
    // Parse the static thresholds once: placeDot runs on every scroll
    // tick, so it must not re-read dataset strings or query the DOM.
    const ticks = [...svgRef.current.querySelectorAll(".story-line-tick")].map(
      (el) => ({
        el,
        at: Number(el.dataset.at),
        cx: Number(el.getAttribute("cx")),
        cy: Number(el.getAttribute("cy")),
      })
    );
    const ring = svgRef.current.querySelector(".story-line-ring");
    const tails = [...svgRef.current.querySelectorAll(".story-line-tail")].map(
      (el) => ({ el, back: Number(el.dataset.back) })
    );
    const bar = readoutRef.current?.querySelector(".story-readout-bar");
    const barHead = readoutRef.current?.querySelector(".story-readout-head");
    const barTicks = [
      ...(readoutRef.current?.querySelectorAll(".story-readout-tick") ?? []),
    ].map((el) => ({ el, at: Number(el.dataset.at) }));
    const readoutLabel =
      readoutRef.current?.querySelector(".story-readout-text");
    let progress = 0;
    // The readout bar's width is cached, not read per tick: a
    // clientWidth read inside the scroll handler can force synchronous
    // layout. ResizeObserver re-measures only when the chip actually
    // changes size (it is display:none below md, so a phone-to-desktop
    // resize must not leave a stale 0).
    let barWidth = bar?.clientWidth ?? 176;
    const measureBar = () => {
      if (bar?.clientWidth) barWidth = bar.clientWidth;
    };
    const barObserver =
      typeof ResizeObserver !== "undefined" && readoutRef.current
        ? new ResizeObserver(measureBar)
        : null;
    barObserver?.observe(readoutRef.current);

    // The thread morphs: a calm S over the hero, a wide swing through
    // the middle acts, straightening for the finale. Same command
    // structure in both shapes, so GSAP interpolates the curve itself.
    const CALM = "M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000";
    const WIDE = "M12 0 C 34 180, -10 340, 12 520 C 34 700, -10 860, 12 1000";

    const placeDot = () => {
      const length = path.getTotalLength();
      gsap.set([path, echo], {
        strokeDasharray: length,
        strokeDashoffset: length * (1 - progress),
      });
      const point = path.getPointAtLength(length * progress);
      // Dot swells through the middle acts, settles at the ends.
      const s = 1 + 0.9 * Math.sin(progress * Math.PI);
      // The presence timeline scaleX-thickens the whole SVG (1 -> 1.6
      // -> 1, triangular over progress), which stretched every circle
      // on the thread into a horizontal ellipse mid-story. Counter-
      // scale the round elements by that same factor so the dot, wake
      // and ticks stay true circles while the thread itself thickens.
      const presenceX = 1 + 1.2 * Math.min(progress, 1 - progress);
      dotRef.current?.setAttribute(
        "transform",
        `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) scale(${(s / presenceX).toFixed(3)} ${s.toFixed(3)})`
      );
      // Comet wake: two smaller dots trail the head along the curve
      // (fixed arc-length offsets behind progress), so the travelling
      // point reads as motion through the story, not a lone bead.
      // They shrink away near scroll 0 where no wake exists yet, and
      // scrolling up rewinds the whole comet exactly.
      tails.forEach(({ el: tail, back }) => {
        const born = Math.min(1, Math.max(0, (progress - back) / 0.01));
        const tp = path.getPointAtLength(length * Math.max(0, progress - back));
        tail.setAttribute(
          "transform",
          `translate(${tp.x.toFixed(2)} ${tp.y.toFixed(2)}) scale(${((s * born) / presenceX).toFixed(3)} ${(s * born).toFixed(3)})`
        );
      });
      // Act ticks flare as the dot passes their boundary, then dim —
      // progress-tied, so scrolling up rewinds the flare too.
      ticks.forEach(({ el: tick, at, cx, cy }) => {
        const near = Math.max(0, 1 - Math.abs(progress - at) / 0.05);
        tick.setAttribute("opacity", (0.25 + 0.75 * near).toFixed(3));
        tick.setAttribute("r", (2 + 2.2 * near).toFixed(2));
        // Same counter-scale as the dot, about the tick's own centre.
        tick.setAttribute(
          "transform",
          `translate(${cx} ${cy}) scale(${(1 / presenceX).toFixed(3)} 1) translate(${-cx} ${-cy})`
        );
      });
      // Act-boundary ring: as the head reaches an act threshold the
      // ring around it expands and brightens (same thresholds the
      // ticks flare at), then settles — a visible chapter change on
      // the thread itself, reversing exactly on scroll up. The radius
      // is counter-scaled by the dot group's swell (s): the ring sits
      // inside that scaled group, so an un-divided r 15 became an
      // effective ~28 units at the journey threshold (s ~1.9) and
      // clipped off the left edge at tablet/small-laptop widths.
      // Divided, the ring's true size is 7 -> 15 units at every act.
      if (ring) {
        const near = Math.max(
          0,
          ...[0.18, 0.33, 0.47, 0.82].map(
            (at) => 1 - Math.abs(progress - at) / 0.04
          )
        );
        ring.setAttribute("r", ((7 + 8 * near) / s).toFixed(2));
        ring.setAttribute("opacity", (0.35 * near).toFixed(3));
      }
      if (bar) bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      // Readout bar head + act ticks: the head travels the bar's own
      // measured width exactly; ticks sit at the act
      // thresholds and flare as the head crosses, mirroring the
      // thread ticks — the developer readout reads as a timeline
      // with keyframes, reversing exactly on scroll up.
      if (barHead) {
        barHead.style.transform =
          `translateX(${(progress * barWidth).toFixed(1)}px) translateX(-50%)`;
      }
      barTicks.forEach(({ el: tick, at }) => {
        const near = Math.max(0, 1 - Math.abs(progress - at) / 0.04);
        tick.style.opacity = (0.35 + 0.65 * near).toFixed(3);
        tick.style.transform = `translateY(-50%) scaleY(${(1 + near).toFixed(3)})`;
      });
    };
    placeDot();

    const morph = gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          // No onUpdate here: the draw trigger below already calls
          // placeDot once per tick on the same scrub; calling it from
          // both doubled the path maths every scroll frame.
        },
      })
      .to([path, echo, track], { attr: { d: WIDE }, duration: 0.55 }, 0)
      .to([path, echo, track], { attr: { d: CALM }, duration: 0.45 }, 0.55);

    const draw = gsap.to(
      {},
      {
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          progress = self.progress;
          // Developer readout: exact scroll progress + current act,
          // updated only when the rounded percent changes.
          const pct = Math.round(self.progress * 100);
          if (readoutRef.current && readoutRef.current.dataset.pct !== String(pct)) {
            readoutRef.current.dataset.pct = String(pct);
            const act =
              self.progress < 0.18 ? "act_01 // who" :
              self.progress < 0.33 ? "act_02 // build" :
              self.progress < 0.47 ? "act_03 // journey" :
              self.progress < 0.82 ? "act_04 // proof" : "act_05 // next";
            if (readoutLabel) {
              readoutLabel.textContent =
                `scroll: ${String(pct).padStart(3, "0")}%  ·  ${act}`;
            }
          }
          placeDot();
        },
      },
      }
    );

    // The thread morphs with the story arc: it thickens (scaleX,
    // transform only), drifts right and gains presence through the
    // middle acts, then thins back for the finale. Both directions.
    const presence = gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      })
      .to(svgRef.current, { opacity: 0.7, scaleX: 1.6, x: 6, transformOrigin: "left center", duration: 0.5 }, 0)
      .to(svgRef.current, { opacity: 0.5, scaleX: 1, x: 0, duration: 0.5 }, 0.5)
      // The readout chip retires for the finale: it is fixed
      // bottom-right, exactly where the footer's monumental name
      // resolves, so at max scroll it sat over the name's last
      // letters. It eases to 0.85 through the proof act, then fades
      // out across the act_05 threshold (0.82 -> 0.92) and is gone
      // before the footer composes; scrolling up brings it back.
      .fromTo(readoutRef.current, { opacity: 1 }, { opacity: 0.85, duration: 0.32 }, 0.5)
      .to(readoutRef.current, { opacity: 0, duration: 0.1 }, 0.82);

    return () => {
      barObserver?.disconnect();
      morph.scrollTrigger?.kill();
      morph.kill();
      draw.scrollTrigger?.kill();
      draw.kill();
      presence.scrollTrigger?.kill();
      presence.kill();
    };
  }, []);

  return (
    <>
    <div
      ref={readoutRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 right-[var(--story-gutter)] z-40 hidden w-[20rem] max-w-[calc(100vw-2*var(--story-gutter))] rounded-sm bg-[#0a0812]/75 px-3 py-2 text-right font-mono text-[10px] uppercase tracking-[0.25em] tabular-nums text-[#ede9f7]/70 opacity-0 md:block"
    >
      <p className="story-readout-text story-flush-end [--story-tracking-current:0.25em]">scroll: 000% · act_01 // who</p>
      <span className="relative mt-2 block h-px w-full bg-[#ede9f7]/20">
        <span className="story-readout-bar block h-full origin-left scale-x-0 bg-gradient-to-r from-[var(--story-accent-deep)] to-[var(--story-accent-soft)]" />
        {[18, 33, 47, 82].map((at) => (
          <span
            key={at}
            data-at={at / 100}
            className="story-readout-tick absolute top-1/2 h-[5px] w-px -translate-y-1/2 bg-[var(--story-accent-soft)] opacity-35"
            style={{ left: `${at}%` }}
          />
        ))}
        <span className="story-readout-head absolute left-0 top-[-2px] h-[5px] w-[5px] rounded-full bg-[var(--story-accent-soft)]" />
      </span>
    </div>
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-[1.4vw] top-0 z-0 hidden h-full w-6 overflow-visible opacity-45 md:block"
      viewBox="0 -24 24 1048"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="story-line-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--story-accent-deep)" }} />
          <stop offset="55%" style={{ stopColor: "var(--story-accent)" }} />
          <stop offset="100%" style={{ stopColor: "var(--story-accent-soft)" }} />
        </linearGradient>
      </defs>
      <path
        className="story-line-track"
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        stroke="var(--story-line-track)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        className="story-line-echo"
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        transform="translate(5 0)"
        stroke="var(--story-accent)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.22"
      />
      <path
        ref={pathRef}
        d="M12 0 C 20 180, 4 340, 12 520 C 20 700, 4 860, 12 1000"
        stroke="url(#story-line-gradient)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Act-boundary ticks at the readout's act thresholds
          (18/33/47/82% — journey act included), centred on the curve
          between its calm and wide morphs; flare as the dot passes */}
      <circle className="story-line-tick" data-at="0.18" cx="15" cy="180" r="2" fill="var(--story-accent)" opacity="0.25" />
      <circle className="story-line-tick" data-at="0.33" cx="9" cy="330" r="2" fill="var(--story-accent)" opacity="0.25" />
      <circle className="story-line-tick" data-at="0.47" cx="9" cy="470" r="2" fill="var(--story-accent)" opacity="0.25" />
      <circle className="story-line-tick" data-at="0.82" cx="10" cy="820" r="2" fill="var(--story-accent)" opacity="0.25" />
      {/* Comet wake trailing the head (arc-length offsets in data-back) */}
      <g className="story-line-tail" data-back="0.012" transform="translate(12 0) scale(0)">
        <circle r="1.9" fill="var(--story-accent)" opacity="0.5" />
      </g>
      <g className="story-line-tail" data-back="0.024" transform="translate(12 0) scale(0)">
        <circle r="1.3" fill="var(--story-accent)" opacity="0.3" />
      </g>
      <g ref={dotRef} transform="translate(12 0)">
        <circle className="story-line-ring" r="7" fill="none" stroke="var(--story-accent)" strokeWidth="1" opacity="0" />
        <circle r="7" fill="var(--story-accent)" opacity="0.16" />
        <circle r="4.5" fill="none" stroke="var(--story-accent)" strokeWidth="1" opacity="0.55" />
        <circle r="2.6" fill="var(--story-accent-soft)" />
      </g>
    </svg>
    </>
  );
}
