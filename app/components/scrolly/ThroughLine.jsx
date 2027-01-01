"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * THE thread (user verdict 2027-01-01 on 5569449: the SVG was not
 * continuous — three small section-local SVGs, each limited to its
 * section; the visitor must follow ONE SVG from page start to end).
 *
 * One single SVG spanning the full document height of the landing,
 * behind the content. One continuous path weaves through every act
 * — hero right gutter, across under the beats, down the roles zone
 * where the old rail sat, behind the journey cards, weaving the
 * projects, straight down behind the tool pills, and out under the
 * finale email. The three old systems (roles rail, journey wire,
 * strands fan) are subtracted; this path is their replacement, not
 * an addition. A faint guide shows the whole route; the bright
 * thread draws itself with scroll (both directions) and the page's
 * only orb rides the drawn tip, which stays in the viewport's
 * travelling zone so the visitor literally follows it scene to
 * scene.
 *
 * Geometry is measured from the real section offsets on refresh
 * (pin spacers included, so document coordinates stay true while
 * the journey/roles stages pin — the tip keeps travelling behind
 * the pinned card instead of detaching from the story). The route
 * stays in margins and empty bands; where it crosses a card or the
 * pill stack, those solid backgrounds mask it. It never strikes
 * through text.
 *
 * Nothing renders until the geometry is measured: the generic
 * placeholder weave used to paint before hydration (seconds on a
 * slow phone) and it crossed straight through text, since its
 * centre anchors know nothing about the real sections. No-JS
 * therefore gets no thread at all — the copy stays readable —
 * and reduced-motion gets the measured path, fully drawn, no orb.
 */

// Placeholder geometry only, never painted: the svg rests at
// opacity-0 and the effect re-measures, replaces this with exact
// document coordinates, and only then reveals it.
const SSR_PATH =
  "M900 0 C 960 500, 960 900, 620 1250 C 380 1500, 270 1750, 270 2300 " +
  "C 270 2850, 500 3200, 500 3700 C 500 4200, 950 4500, 950 5000 " +
  "C 950 5500, 60 5800, 60 6300 C 60 6800, 500 7000, 500 7400 " +
  "C 500 7650, 120 7800, 500 8000";

// Catmull-Rom through the anchors, as cubic beziers: the thread
// changes direction per scene without kinks. Control-point x is
// clamped inside the screen: where the route turns from a long
// crossing into a margin hold, the raw Catmull-Rom tangent bulges
// past the margin anchor and off the edge (measured ~175px past a
// 1920px screen in the projects turn), so the line clipped out of
// view and the orb travelled off-screen. Control-point y is
// clamped the same way, in order, between the segment's anchors:
// where a long drop meets a short one (strands into the finale,
// the finale's last band), the raw tangent overshot the end
// anchor — the thread dipped ~12px below the finale's foot and
// came back up, so the orb travelled backwards against the scroll
// at max scroll, and the y samples the tip lookup binary-searches
// were not monotonic. Clamped, y only ever moves down the page;
// segments that never overshot are byte-identical.
function smoothPath(points, width) {
  if (points.length < 2) return "";
  const clampX = (x) => Math.min(Math.max(x, 12), width - 12);
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = clampX(p1[0] + (p2[0] - p0[0]) / 6);
    const c1y = Math.min(Math.max(p1[1] + (p2[1] - p0[1]) / 6, p1[1]), p2[1]);
    const c2x = clampX(p2[0] - (p3[0] - p1[0]) / 6);
    const c2y = Math.min(Math.max(p2[1] - (p3[1] - p1[1]) / 6, c1y), p2[1]);
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export default function ThroughLine() {
  const rootRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const svg = root.querySelector(".thread-svg");
    const guide = root.querySelector(".thread-guide");
    const drawn = root.querySelector(".thread-drawn");
    const orb = root.querySelector(".thread-orb");
    const wrap = root.parentElement;

    let len = 0;
    let samples = []; // {x, y, l} — orb position + path length at document y
    let docH = 0;
    let wrapW = 0;
    let vh = 0;
    let orbR = 0;
    let lastDrawnLen = -1;
    let lastSig = "";
    let progress = 0;
    let reduced = false;

    // wrapTop is measured once per build and passed in: it cannot
    // change between the six section reads, and re-reading it per
    // section forced six extra layout reads on every refresh.
    const section = (id, wrapTop) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const top = el.getBoundingClientRect().top + window.scrollY - wrapTop;
      return { top, h: el.offsetHeight, bottom: top + el.offsetHeight };
    };

    const anchors = (W, desktop) => {
      const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
      const hero = section("hero", wrapTop);
      const roles = section("roles", wrapTop);
      const journey = section("journey", wrapTop);
      const projects = section("projects", wrapTop);
      const strands = section("strands", wrapTop);
      const finale = section("finale", wrapTop);
      if (!hero || !roles || !journey || !projects || !strands || !finale) {
        return null;
      }
      const at = (fx, sec, fy) => [fx * W, sec.top + fy * sec.h];
      if (desktop) {
        return [
          [0.9 * W, 0],
          at(0.975, hero, 0.34),
          at(0.975, hero, 0.66),
          // Hold the right margin past the beats line before
          // crossing to the roles zone: crossing straight from
          // 0.66 to the old 0.62/0.94 anchor cut diagonally
          // through "alive." (curve x1412 at the line's centre,
          // inside the composed line, transparent background).
          // At 0.92 the thread is below the line's bottom edge
          // (~0.91 of the hero) and the crossing happens in the
          // empty band under the beats and the roles top padding.
          at(0.975, hero, 0.92),
          at(0.27, roles, 0.08),
          at(0.255, roles, 0.38),
          at(0.285, roles, 0.62),
          at(0.27, roles, 0.92),
          at(0.05, journey, 0.26),
          at(0.5, journey, 0.46),
          at(0.95, journey, 0.64),
          at(0.975, projects, 0.16),
          at(0.03, projects, 0.47),
          at(0.975, projects, 0.78),
          // Hold the right margin to the section's foot before
          // crossing to the strands centre: crossing straight from
          // 0.78 cut diagonally through the last project's text
          // column (bottom-aligned, transparent background), so the
          // line struck through its outcome/link. From 0.97 the
          // crossing happens in the bottom padding band, below all
          // text, at any project count or copy length.
          at(0.975, projects, 0.97),
          at(0.5, strands, 0.05),
          at(0.5, strands, 0.5),
          at(0.5, strands, 0.95),
          // Finale crossings happen in the padding bands, never
          // across the copy: crossing to the old 0.05/0.4 anchor
          // cut diagonally through the headline (and 0.05 is
          // exactly the gutter, so the hold ran down the first
          // glyphs), and leaving from 0.74 crossed the meta row.
          // Now the thread reaches the left margin (0.028, well
          // outside the 5vw gutter) in the top band, holds it
          // past the meta, and only centres below it — the margin
          // hold ends at 0.82, not at the foot, so the final sweep
          // to centre has ~120px of vertical room and the orb
          // travels it over real scroll instead of whipping
          // ~900px sideways in the last 24px. True whether the
          // section rests at 72svh or grows on short screens.
          at(0.028, finale, 0.015),
          at(0.028, finale, 0.5),
          at(0.028, finale, 0.82),
          [0.5 * W, finale.bottom - 6],
        ];
      }
      // Below lg the statements/cards run full width, so the
      // thread keeps to the margins and only crosses behind solid
      // surfaces (journey cards, tool pills).
      return [
        [0.88 * W, 0],
        at(0.962, hero, 0.34),
        at(0.962, hero, 0.66),
        // Same beats rule as desktop: the old centre anchor at
        // 0.94 crossed through the wrapped two-line beats
        // (curve x256 at the line centre, 390px). Hold the
        // margin to 0.92, below the line, and cross in the
        // empty band under it.
        at(0.962, hero, 0.92),
        at(0.038, roles, 0.08),
        at(0.038, roles, 0.5),
        at(0.038, roles, 0.92),
        // Hold the left margin through the journey heading and
        // proof row, then cross to the centre behind the first
        // panel: crossing straight from the roles margin to the
        // old 0.3 centre anchor cut diagonally through the
        // centred headline and proof text (transparent
        // backgrounds — curve x94-112 across the headline zone
        // and x123-151 across the proof at 390px). At 0.2 the
        // thread is still in the gutter below the proof, and by
        // the time it leaves the margin the solid panel masks
        // the crossing at every phone/tablet geometry.
        at(0.038, journey, 0.2),
        at(0.5, journey, 0.34),
        at(0.5, journey, 0.62),
        at(0.038, journey, 0.94),
        // Projects below lg stack media over full-width text, so
        // there is no solid surface to cross behind: the old
        // margin-to-margin weave cut through the featured title
        // and the second project's text/link (transparent
        // backgrounds). The thread instead runs straight down the
        // left gutter — continuous with the journey exit above —
        // and only crosses to the strands centre from the
        // section's foot, below all text.
        at(0.038, projects, 0.16),
        at(0.038, projects, 0.5),
        at(0.038, projects, 0.84),
        at(0.038, projects, 0.99),
        at(0.5, strands, 0.05),
        at(0.5, strands, 0.5),
        at(0.5, strands, 0.95),
        // Same finale rule as desktop: reach the margin in the
        // top padding band (the old 0.4 crossing grazed the
        // eyebrow), hold it outside the 6vw gutter past the
        // meta, centre only in the last band underneath.
        at(0.03, finale, 0.015),
        at(0.03, finale, 0.5),
        at(0.03, finale, 0.82),
        [0.5 * W, finale.bottom - 6],
      ];
    };

    const render = () => {
      if (!len) return;
      if (reduced) {
        drawn.style.strokeDashoffset = "0";
        return;
      }
      // vh is cached in build(), never read live here: mobile
      // browser chrome collapsing mid-scroll changes innerHeight
      // by ~56-80px while ScrollTrigger (ignoreMobileResize)
      // deliberately does not refresh, and the svh-sized sections
      // do not move — a live read jumped the tip (0.62 - 0.62p)
      // of that delta in one tick, orb and drawn thread leaping
      // ~35-50px early in the story for no scroll at all. A real
      // resize/orientation change refreshes, build() re-caches,
      // and the tip re-seats with the new geometry.
      // Tip rides the travelling zone: 62% of the viewport at the
      // top of the page, easing down as progress runs so that at
      // progress 1 — true max scroll, footer in, see the trigger
      // below — the tip reaches the end anchor and the thread
      // actually completes under the finale. The old 0.92 zone
      // stopped the tip ~77px (desktop) short of the foot: the
      // final centre sweep never drew, the orb rested in the left
      // margin, and the faint guide swept to centre ending
      // nowhere. In viewport terms the orb still never sinks:
      // the footer scrolls in under it, so its resting height at
      // max scroll is vh minus the footer (~70% desktop).
      const tipY =
        progress * Math.max(0, docH - vh) + vh * (0.62 + 0.38 * progress);
      // Binary search the y -> length samples.
      let lo = 0;
      let hi = samples.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].y < tipY) lo = mid + 1;
        else hi = mid;
      }
      const s1 = samples[lo];
      const s0 = samples[Math.max(0, lo - 1)];
      const span = s1.y - s0.y || 1;
      const t = Math.min(1, Math.max(0, (tipY - s0.y) / span));
      const drawnLen = s0.l + (s1.l - s0.l) * t;
      // Scrub smoothing and rebuilds can call render() with the
      // same tip position repeatedly; the dashoffset and orb
      // placement are pure functions of drawnLen (wrapW/orbR only
      // change in build(), which resets this), so skip the DOM
      // writes when the tip has not actually moved.
      if (Math.abs(drawnLen - lastDrawnLen) < 0.05) return;
      lastDrawnLen = drawnLen;
      drawn.style.strokeDashoffset = String(len - drawnLen);
      // Orb position interpolates the build-time samples instead of
      // calling getPointAtLength on every scroll tick: that SVG
      // geometry query ran per frame for a point the 601-sample
      // lookup already brackets. Segments are ~1/600 of the path
      // (~15px), so the chord sits well under a pixel from the
      // curve — invisible under a 24-64px orb — while the drawn
      // tip itself stays exact via the dashoffset above.
      const pt = {
        x: s0.x + (s1.x - s0.x) * t,
        y: s0.y + (s1.y - s0.y) * t,
      };
      // The margin anchors sit closer to the edge than the orb's
      // radius (1024px desktop x~29/998 vs r32), so an orb
      // centred exactly on the tip rested half clipped by the
      // screen edge for whole scenes. The same slice waited at
      // the story's end: the last anchor is finale.bottom - 6,
      // so at max scroll the orb's centre sat 6px above the
      // wrap's bottom edge and this root's overflow-hidden cut
      // away everything below that line — most of the orb's
      // lower half, flat-sliced against the footer on the
      // final screen. Clamp the orb's centre inside the wrap
      // on both axes instead: the thread still passes under
      // the orb (the end tip rests 26px below centre on
      // desktop, 6px on mobile, inside the radius either way),
      // the route and its text clearance are untouched, and
      // where anchors already clear the radius nothing moves.
      // The radius is cached in build() — it only changes at
      // the lg breakpoint, which rebuilds — instead of reading
      // offsetWidth (a layout read) on every scroll tick.
      const ox = Math.min(Math.max(pt.x, orbR), Math.max(orbR, wrapW - orbR));
      const oy = Math.min(pt.y, Math.max(orbR, docH - orbR));
      gsap.set(orb, { x: ox, y: oy, xPercent: -50, yPercent: -50 });
    };

    const build = () => {
      const W = wrap.clientWidth;
      wrapW = W;
      vh = window.innerHeight;
      // 0 while the orb is display:none (reduced-motion); render()
      // returns before using it then, and switching back to
      // no-preference rebuilds after display:block is set.
      orbR = orb.offsetWidth / 2;
      lastDrawnLen = -1;
      docH = wrap.offsetHeight;
      const pts = anchors(W, W >= 1024);
      if (!pts || !docH) return;
      // ScrollTrigger refresh fires for reasons that leave the
      // geometry untouched (window load, font swap, a sibling pin
      // re-measuring at the same height), and build() answered
      // every one with a full rebuild: path rewrite, getTotalLength
      // and 601 getPointAtLength samples. The path is a pure
      // function of W, docH and the anchors, so when that
      // signature is unchanged the sampled lookup is still exact —
      // skip to render() (lastDrawnLen was just reset, so a
      // reduced-motion toggle still redraws once). orbR/wrapW/docH
      // above are refreshed either way, so a breakpoint or
      // reduced-motion change that keeps the anchors still lands.
      const sig = `${W}|${docH}|${pts.flat().map((n) => n.toFixed(1)).join(",")}`;
      // First successful measurement reveals the thread; before
      // this the placeholder geometry stays invisible (see the
      // header note). Set on every build — it is already "1"
      // after the first, so this is a no-op write, and the
      // signature-skip path below still reveals after a
      // reduced-motion toggle rebuilt at the same geometry.
      svg.style.opacity = "1";
      if (sig === lastSig) {
        render();
        return;
      }
      lastSig = sig;
      const d = smoothPath(pts, W);
      svg.setAttribute("viewBox", `0 0 ${W} ${docH}`);
      guide.setAttribute("d", d);
      drawn.setAttribute("d", d);
      len = drawn.getTotalLength();
      drawn.style.strokeDasharray = String(len);
      samples = [];
      const N = 600;
      for (let i = 0; i <= N; i++) {
        const l = (len * i) / N;
        const pt = drawn.getPointAtLength(l);
        samples.push({ x: pt.x, y: pt.y, l });
      }
      render();
    };

    // Pins in sibling scenes change the document height after this
    // effect runs (effects fire in tree order, this component is
    // first), and fonts/images settle later still. Rebuild on
    // every ScrollTrigger refresh — build() changes no layout
    // (absolute SVG, viewBox only), so it cannot loop.
    let queued = false;
    const queueBuild = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        build();
      });
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: reduce)", () => {
      reduced = true;
      gsap.set(orb, { display: "none" });
      build();
      ScrollTrigger.addEventListener("refresh", queueBuild);
      return () => {
        ScrollTrigger.removeEventListener("refresh", queueBuild);
        reduced = false;
      };
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      reduced = false;
      gsap.set(orb, { display: "block" });
      build();
      // Progress runs to true max scroll, not the wrap's bottom:
      // the footer sits below the wrap in the layout, so the old
      // "bottom bottom" end hit progress 1 a whole footer-height
      // before the page actually ended and the thread froze
      // while the visitor scrolled the last screen.
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        scrub: 0.5,
        onUpdate: (self) => {
          progress = self.progress;
          render();
        },
      });
      progress = st.progress;
      render();
      ScrollTrigger.addEventListener("refresh", queueBuild);
      return () => {
        ScrollTrigger.removeEventListener("refresh", queueBuild);
        st.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        className="thread-svg absolute inset-0 h-full w-full opacity-0"
        viewBox="0 0 1000 8000"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="thread-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ede9f7" />
            <stop offset="0.55" stopColor="#c4b5fd" />
            <stop offset="1" stopColor="#8e51ff" />
          </linearGradient>
        </defs>
        {/* The whole route, faint: where the thread will go. */}
        <path
          className="thread-guide"
          d={SSR_PATH}
          stroke="#ede9f7"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
        {/* The travelled route, bright: draws with scroll. */}
        <path
          className="thread-drawn"
          d={SSR_PATH}
          stroke="url(#thread-grad)"
          strokeOpacity="0.95"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
      </svg>
      {/* The page's only orb, riding the drawn tip. Hidden until
          JS places it; reduced-motion keeps it hidden. Below lg
          it is 24px, not 48: the mobile route hugs the left
          margin (anchor 0.038W, centre clamped to the radius),
          so a 48px orb rested centred at 24px on a 390px phone
          with its bright white core directly behind the first
          glyphs of every gutter-flush statement — white text on
          a white core, unreadable as it passed. At 24px the
          centre sits on the margin anchor (15px at 390px) and
          the edge reaches 27px, just past the 23px gutter where
          only its faint tail crosses; on tablet the
          edge clears the gutter entirely. Desktop keeps 64px,
          where the route has a whole zone to travel in. */}
      <div
        className="thread-orb absolute left-0 top-0 hidden h-6 w-6 rounded-full lg:h-16 lg:w-16"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #ffffff 0%, #e9e2ff 38%, #b79aff 68%, rgba(142,81,255,0) 100%)",
        }}
      />
    </div>
  );
}
