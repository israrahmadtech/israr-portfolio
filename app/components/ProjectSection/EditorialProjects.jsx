"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Act 3 — Proof, as long scenes (no pin). The heading is a scene of
 * its own: PROOF letters spread and grow with scroll. Each project
 * then owns a runway (~90vh): media swings in rotated and
 * small, settles huge mid-viewport, recedes turned the other way;
 * text counter-travels against it.
 * Copy is one line per project — detail lives on /projects.
 * All scroll progress, both directions, transform/opacity only.
 */
const ACCENTS = ["#a678ff", "#c4b5fd", "#8e51ff", "#ddd6fe"];

function Meta({ items }) {
  return (
    <p className="story-label text-[#ede9f7]/70">
      {items.filter(Boolean).join("  ·  ")}
    </p>
  );
}

export default function EditorialProjects({ featured, projects, count }) {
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
        // Heading scene: PROOF letters spread apart and grow as the
        // heading crosses, "not promises." travels against them.
        // Letter tweens are sized around their stagger: entry
        // 0.26 + 4 x 0.04 lands every letter composed at 0.42, the
        // word then DWELLS composed until 0.58, and the exit
        // 0.58 + 4 x 0.03 + 0.30 ends exactly at 1.00. The exit
        // duration used to be 0.28, ending the whole timeline at
        // 0.98, so ScrollTrigger stretched it 2% over the pass and
        // timeline time was not exactly scroll progress (the same
        // defect fixed in the finale/strands timelines). Entry also
        // used to end at 0.45 with exit starting in the same
        // instant, so PROOF never rested composed — the defect the
        // project scenes fixed with their 0.46-0.54 plateau. A
        // violet copy of each glyph fills
        // in as its letter lands (opacity only, overlay registered on
        // the glyph), peaking through the dwell, then settling to a
        // tint on exit; white heading without JS / reduced motion.
        // Scrub 0.5, the through-line's smoothing: heading and
        // project scenes ran 0.7, so on a fast scroll the thread
        // orb (0.5) travelled ahead of the scene it threads
        // behind — orb at the next project while the current one
        // still rested half-composed, two ideas readable at once.
        // One clock for scene + thread; at rest every keyed
        // moment (compose 0.46, dwell to 0.54) lands at the
        // identical scroll position as before.
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ".proj-head", start: "top bottom", end: "bottom top", scrub: 0.5 },
        })
          .fromTo(".proj-head-letter",
            { xPercent: (i) => (2 - i) * 13, yPercent: 34, rotate: (i) => (i - 2) * 3, opacity: 0.3 },
            { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, stagger: 0.04, duration: 0.26 }, 0)
          .to(".proj-head-letter",
            { xPercent: (i) => (i - 2) * 5, yPercent: -24, rotate: 0, opacity: 0, stagger: 0.03, duration: 0.30 }, 0.58)
          .fromTo(".proj-head-fill",
            { opacity: 0 },
            { opacity: 0.85, stagger: 0.04, duration: 0.26 }, 0)
          .to(".proj-head-fill",
            { opacity: 0, stagger: 0.03, duration: 0.30 }, 0.58)
          // Sub-line and eyebrow arrive and HOLD aligned with the
          // heading. They used to keep drifting after composing
          // (sub -4vw, eyebrow +3vw to the end of the pass), so the
          // heading screen never rested and the eyebrow ended
          // misaligned with the PROOF edge — several things moving
          // at once on one screen. Only the letters spread on exit.
          .fromTo(".proj-head-sub",
            { x: "4vw", opacity: 0 },
            { x: "0vw", opacity: 1, duration: 0.36 }, 0.04)
          .fromTo(".proj-head-eyebrow",
            { x: -32, opacity: 0 },
            { x: "0vw", opacity: 1, duration: 0.3 }, 0)
          // "All projects" counter-travels against the eyebrow so the
          // heading's top row composes from both edges instead of the
          // link sitting static at full opacity while everything else
          // builds. Same timing as the eyebrow, mirrored vectors;
          // reverses exactly on scroll up, static without JS.
          .fromTo(".proj-head-all",
            { x: 32, opacity: 0.3 },
            { x: "0vw", opacity: 1, duration: 0.3 }, 0)
          .to(".proj-head-sub, .proj-head-eyebrow",
            { opacity: 0, duration: 0.24 }, 0.62)
          // autoAlpha for the link, not opacity: the exit fade used
          // to leave "All projects" at opacity 0 but still in the
          // keyboard tab order (and clickable) for the rest of the
          // pass — the one landing link that rested invisible-but-
          // focusable while every other scene already removes its
          // links with autoAlpha. Same fade timing; visibility
          // flips only when the fade completes, and scroll up
          // restores it exactly in reverse.
          .to(".proj-head-all",
            { autoAlpha: 0, duration: 0.24 }, 0.62);

        gsap.utils.toArray(".proj").forEach((el, i) => {
          const dir = i % 2 === 1 ? 1 : -1;
          const pass = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 };
          // One scrub clock for the whole project scene. Media
          // and text used to run as eight separate
          // ScrollTriggers (ten on the featured panel) with the same
          // trigger/scrub; merging them into a single timeline
          // guarantees they can never drift out of sync with each
          // other (separate scrub smoothing could) and cuts the rest
          // of the scroll callbacks per project. Every tween
          // below carries an explicit position on the 0-1 pass, so the
          // composed dwell runs 0.46-0.54 (see media scene below).
          // invalidateOnRefresh keeps measured values exact after resize.
          const scene = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { ...pass, invalidateOnRefresh: true },
          });
          const media = el.querySelector(".proj-media");
          // Media scene: swings in small + rotated, settles full-size,
          // DWELLS composed 0.46-0.54, then recedes turned the other
          // way. The dwell is the point: entry used to end at 0.45 and
          // exit begin in the same instant, so the scene never rested
          // composed — and on desktop the featured panel's bottom edge
          // was still ~16px below the fold at that instant (media
          // 1288x805 in a 920px article, pass 1879px: fully in view
          // only between progress 0.459 and 0.541 at 1920x959). The
          // 0.46-0.54 plateau sits inside that window, so the whole
          // panel is on screen and readable for ~150px of scroll —
          // a composed dwell, and no pin.
          scene
            .fromTo(media,
              { scale: 0.985, x: `${-1 * dir}vw`, y: 24 },
              { scale: 1, x: "0vw", y: 0, duration: 0.46 }, 0)
            .to(media,
              { scale: 0.995, x: "0vw", y: -16, duration: 0.46 }, 0.54);
          // No image parallax inside the frame: it ran scale 1.04
          // with yPercent -2 -> 2, so any screenshot at or taller
          // than the 16/10 frame rested cropped at the composed
          // dwell (~2% off the top and bottom edges — 12px each on
          // desktop, 4px on phones — and 4% off one edge at the
          // pass ends), defeating object-contain exactly when the
          // screenshot is meant to be read whole. The media swing
          // and text counter-travel already carry the scene; the
          // screenshot now rests true and uncropped through the
          // dwell, one less thing moving on the screen.
          // Text counter-travels as one column while its lines compose
          // from opposite diagonals (multi-directional entry, mirrored
          // per project side): the title slides in from the media's
          // side, later lines from the far side, all rising. Line
          // count varies — featured has title + link (2), other
          // projects add an outcome line (3) — so duration is sized
          // from the count: duration + (n - 1) x 0.09 stagger = 0.46,
          // landing every line at full opacity exactly when the media
          // composes. A fixed 0.37 duration (sized for 2) left the
          // 3-line projects' Visit link composing until 0.55, after
          // the dwell had already ended and exit had begun. Title
          // keeps its own scale tween below; GSAP merges the transform
          // components. Reverses exactly on scroll up; static full
          // text without JS. autoAlpha, not opacity, so the
          // not-yet-composed Visit link is out of the keyboard tab
          // order instead of invisible-but-focusable.
          const textLines = el.querySelectorAll(".proj-text > *");
          scene
            .fromTo(el.querySelector(".proj-text"),
              { y: 36 },
              { y: 0, duration: 0.46 }, 0)
            .to(el.querySelector(".proj-text"), { y: -24, duration: 0.46 }, 0.54);
          // Guarded: an imageless project with no outcome and no
          // link now has an empty text column (its title lives in
          // the panel), and a tween on zero targets would warn and
          // size itself past the compose moment for nothing.
          if (textLines.length) {
            scene.fromTo(textLines,
              { x: (i) => (i === 0 ? 34 : -34) * dir, y: 26, autoAlpha: 0 },
              { x: 0, y: 0, autoAlpha: 1, duration: 0.46 - (textLines.length - 1) * 0.09, stagger: 0.09 }, 0);
          }
          // Title settles at its authored size by the compose moment
          // and holds. It used to scale 0.96 -> 1.02 across the whole
          // pass, so the text column never rested at its real size
          // during the dwell — one more thing moving on the screen.
          const textTitle = el.querySelector(".proj-title");
          if (textTitle) {
            scene.fromTo(textTitle,
              { scale: 0.96, transformOrigin: "left bottom" },
              { scale: 1, duration: 0.46 }, 0);
          }
          // Featured typographic panel: title scales inside the frame
          // and every panel line composes in reading order, landing
          // full opacity with the media at 0.46.
          // Row rise is 12px so it stays inside the panel's 3.5vw
          // phone padding (13.65px at 390px) and never clips.
          const panelTitle = el.querySelector(".proj-panel-title");
          if (panelTitle) {
            // Panel title settles by compose and holds at its
            // authored value instead of travelling the whole pass.
            scene.fromTo(panelTitle,
              { yPercent: 7, scale: 0.98 },
              { yPercent: 0, scale: 1, duration: 0.46 }, 0);
            // No exit tween: lines hold at opacity 1 through the
            // dwell and exit. Meta and outcome ride the same
            // stagger as the data rows: they used to rest at full
            // opacity from the first frame while title/data were
            // still composing, so the panel entered half-finished
            // — two lines done, the rest invisible. Duration is
            // sized from the line count (featured: meta + outcome
            // + 3 data + url = 6, so 0.16 + 5 x 0.06 = 0.46;
            // imageless others have meta/outcome only) so the
            // last line lands exactly at the compose moment.
            const panelLines = el.querySelectorAll(
              ".proj-panel-meta, .proj-panel-outcome, .proj-panel-data > *, .proj-panel-url"
            );
            scene.fromTo(panelLines,
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.46 - (panelLines.length - 1) * 0.06, stagger: 0.06 }, 0);
          }
        });
      }, rootRef);

      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const all = [featured, ...projects];

  return (
    <section ref={rootRef} aria-labelledby="proof-heading" className="relative z-10">
      {/* Heading scene */}
      <div className="proj-head relative">
        {/* Baseline, not end: items-end aligned the eyebrow's bottom
            with the link's underline, resting its glyphs ~18px below
            the "All projects" text on the same row. Baseline puts
            both mono voices on one line; the row height is still the
            link's, so PROOF below does not move. */}
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <p className="proj-head-eyebrow story-eyebrow text-[#ede9f7]/70">
            Selected work
          </p>
          {/* story-flush-end: this link rests against the right
              gutter, but letter-spacing trails the arrow glyph, so
              the arrow (and the rule under it, already shortened by
              one tracking unit) stopped 3.6px short of the gutter
              on desktop / 2.6px on phones — the one right-aligned
              mono label the flush-end pass missed, while header
              Contact, the scroll cue and Back to top all sit glyph-
              flush. Negative margin-end cancels exactly that unit;
              when the row wraps on narrow phones the link drops to
              its own left-aligned line, where the margin moves
              nothing. GSAP x travel is transform, unaffected. */}
          <Link
            href="/projects"
            className="proj-head-all story-action story-flush-end group py-2 text-[#ede9f7]"
          >
            {/* No "(0)": count is the DB row count, and a failed
                fetch rests it at 0 — the heading then read "All
                projects (0)" directly above the featured project
                proving otherwise. The parenthetical only renders
                when it has a real number to say; dropping it also
                lets the eyebrow/link row fit one line at 320px in
                that state instead of wrapping. */}
            All projects{count > 0 ? ` (${count})` : ""} <span aria-hidden="true">→</span>
            <span className="story-action-rule" />
          </Link>
        </div>
        {/* Head gap minus the link row's overhang: story-head-gap
            is measured from the eyebrow's line box in the journey
            and finale acts, but here the row is the taller "All
            projects" link (py-2 + 12px line + rule), so the same
            token rested PROOF ~18px further from the eyebrow's
            glyphs than every other act (63px vs 45px desktop,
            55px vs 37px phones). Subtracting the overhang puts
            eyebrow-to-headline on one rhythm across acts; the
            rule still clears PROOF by ~22px. */}
        <h2 id="proof-heading" aria-label="Proof, not promises." className="story-display mt-[calc(var(--story-head-gap)_-_1.125rem)] font-display font-black uppercase leading-[0.85] text-[#ede9f7]">
          <span aria-hidden="true" className="story-optical block whitespace-nowrap text-[14vw] md:text-[9vw]">
            {"Proof".split("").map((ch, i) => (
              <span key={i} className="proj-head-letter relative inline-block">
                {ch}
                <span aria-hidden="true" className="proj-head-fill absolute left-0 top-0 text-[var(--story-accent)] opacity-0">{ch}</span>
              </span>
            ))}
          </span>
          <span aria-hidden="true" className="proj-head-sub story-serif block pl-[12vw] text-[6.5vw] leading-[1] text-[var(--story-accent)] md:text-[4.2vw]">
            not promises.
          </span>
        </h2>
      </div>

      {/* Editorial columns start at lg: at tablet widths the 9/3 split
          squeezed text into a narrow tower, so media stacks full-width
          there; the featured panel is 4/3 on phones so its meta/title/
          data rows compose instead of cropping inside 16/10. */}
      <div className="mt-[2svh] flex flex-col gap-[3svh] lg:gap-[3vh]">
        {all.map((project, i) => {
          // Accent comes from the violet palette only, never the
          // DB row: project.accent used to win here, so whatever
          // colour was saved in admin (the old sky/orange set)
          // overrode the brand palette on the badge, rule and
          // panel gradient — and a non-hex value broke the
          // `${accent}30` alpha suffix outright. Featured keeps
          // ACCENTS[0] #a678ff, its authored colour.
          const accent = ACCENTS[i % ACCENTS.length];
          const flip = i % 2 === 1;
          const href = project.preview || project.github;
          return (
            <article key={project.id || project.title} className="proj group/proj relative flex items-center py-[2svh]">
              <div className="relative z-10 grid w-full items-end gap-8 lg:grid-cols-12">
                {/* tabIndex -1: this media link and "Visit site"
                    below share one destination, so keyboard users
                    were tabbing through every project twice. The
                    media stays clickable/tappable and in the
                    accessibility tree for browse mode; the single
                    tab stop is Visit site, whose focus-visible now
                    drives the same ring/zoom/badge cue through the
                    article's named group (group/proj) that media
                    focus used to. That needs group-has-[:focus-visible],
                    not group-focus-visible: the latter compiles to
                    ".group/proj:focus-visible *", and the article is
                    not focusable, so the cue never fired at all —
                    keyboard users tabbed to Visit site and the media
                    stayed unringed, unzoomed, badgeless. :has() keys
                    off the focused descendant instead. Mouse click
                    focus is not focus-visible, so nothing rests
                    zoomed after a click opens the new tab. Hover is
                    scene-level for the same reason (group-hover/proj,
                    not the media's own group): keyboard focus on
                    Visit site rang/zoomed/badged the media while
                    mouse hover on that same link left it plain, so
                    one control had two different affordances. Now
                    hovering anywhere in the project scene — media,
                    title or Visit site — gives the one cue. */}
                {/* No destination, no link: a DB row with neither
                    preview nor github used to render an anchor with
                    no href that still wore the full visit affordance
                    — hover ring, zoom, arrow badge and an aria-label
                    promising a new tab — while clicking it did
                    nothing. The media now renders as a plain div
                    then, badge omitted and hover cues dropped, so
                    the scene only promises a visit it can make.
                    Geometry is identical either way. */}
                {(() => {
                  const MediaTag = href ? "a" : "div";
                  const mediaProps = href
                    ? {
                        href,
                        target: "_blank",
                        rel: "noreferrer",
                        tabIndex: -1,
                        "aria-label": `Visit ${project.title} (opens in a new tab)`,
                      }
                    : {};
                  return (
                <MediaTag
                  {...mediaProps}
                  className={`proj-media relative block overflow-hidden ring-1 ring-white/10 ${href ? "group-hover/proj:ring-[var(--story-accent)]/45 focus-visible:ring-[var(--story-accent)]/70 group-has-[:focus-visible]/proj:ring-[var(--story-accent)]/70" : ""} ${i === 0 ? "lg:col-span-8" : "lg:col-span-7"} ${flip ? "lg:order-2 lg:col-start-6" : ""}`}
                >
                  {project.image ? (
                    // Hover zoom lives on this wrapper: 1.02 only, and
                    // user-initiated, so screenshots rest uncropped
                    // and only lean in while hovered/focused.
                    <div className={`proj-media-inner relative aspect-[16/10] w-full overflow-hidden bg-[#171126] transition-transform duration-700 ease-out ${href ? "motion-safe:group-hover/proj:scale-[1.02] motion-safe:group-has-[:focus-visible]/proj:scale-[1.02]" : ""}`}>
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes={i === 0 ? "(max-width: 1023px) 88vw, 60vw" : "(max-width: 1023px) 88vw, 53vw"}
                        className="object-contain"
                      />
                      {/* No resting violet wash over the screenshot:
                          it was a fourth hover cue stacked on the
                          zoom, ring and badge, and touch devices
                          already rested in true colour (the wash
                          only lifted on hover, which touch lacks),
                          so mouse and touch disagreed about the
                          same screen. Screenshots now rest in true
                          colour everywhere; hover keeps zoom, ring
                          and badge. */}
                    </div>
                  ) : (
                    // lg keeps 16/10, 2/1 only from xl: at 1024px the
                    // 8-col panel is ~604px wide, so 2/1 gave a 302px
                    // frame with ~230px inside the 3.5vw padding, but
                    // meta + 2-line outcome + 2-line title + data/url
                    // need ~248px — overflow-hidden cropped the stack
                    // exactly at the composed dwell. 16/10 (the
                    // screenshot ratio) gives ~306px inside; at xl
                    // 1280px the wider panel fits 2/1 with slack, so
                    // desktop composition is unchanged there.
                    <div
                      className={`proj-media-inner story-grid relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden p-[3.5vw] transition-transform duration-700 ease-out sm:aspect-[2/1] lg:aspect-[16/10] xl:aspect-[2/1] ${href ? "motion-safe:group-hover/proj:scale-[1.02] motion-safe:group-has-[:focus-visible]/proj:scale-[1.02]" : ""}`}
                      style={{ background: `linear-gradient(140deg, ${accent}30, #120d1f 62%)` }}
                    >
                      {/* No "Live in production" label here: the
                          text column beside the panel already carries
                          that exact phrase as its title, so the panel
                          was saying it twice on one screen — and on
                          phones the two labels together exceeded the
                          inner width, wrapping the meta row to two
                          lines. One label, one line, panel breathes;
                          the title still states the fact. */}
                      {/* pr below lg: the touch badge rests in
                          this corner (see badge note below), so a
                          long role/year meta wraps clear of it
                          instead of running underneath. */}
                      <div className="proj-panel-meta relative flex items-start max-lg:pr-16">
                        <Meta items={[project.role, project.year]} />
                      </div>
                      {/* Outcome line hidden on phones: at 360px and
                          below, outcome + title + data rows filled
                          the whole 4/3 panel height, so
                          overflow-hidden cropped the stack. The data
                          rows below already say storefront/admin/
                          email; one less competing line. */}
                      {/* The typographic panel is the no-image
                          fallback for ANY project, but its copy was
                          hard-coded SharkNutrition — a DB project
                          saved without an image (image is optional
                          in the service layer) would have worn the
                          Shark title, data rows and URL under its
                          own name in the text column. Shark copy
                          now renders only for the featured slot;
                          other imageless projects get their own
                          title/outcome and no invented data rows. */}
                      {(i === 0 || project.outcome) && (
                        <p className="proj-panel-outcome story-serif story-serif-line relative hidden max-w-[34ch] text-lg text-[#ede9f7]/85 sm:block sm:text-xl">
                          {i === 0
                            ? "Live ecommerce with its own admin — orders, coupons, blog, email."
                            : project.outcome}
                        </p>
                      )}
                      {/* Imageless non-featured: this panel title
                          IS the project title, so it carries the
                          heading semantics and the text column
                          drops its copy (below) — the scene was
                          saying the same title twice on one screen,
                          big in the panel and again beside it, the
                          same duplication the outcome line lost.
                          Featured keeps a plain p: its heading is
                          "Live in production" in the text column. */}
                      {(() => {
                        const PanelTitleTag = i === 0 ? "p" : "h3";
                        return (
                      <PanelTitleTag className="proj-panel-title story-display story-optical relative font-display text-[clamp(1.7rem,9vw,2.6rem)] font-black uppercase leading-[0.9] text-[#ede9f7] md:text-[clamp(2.6rem,5vw,4.8rem)]">
                        {i === 0 ? (
                          <>
                            Shark
                            <br />
                            <span className="story-serif story-serif-accent" style={{ color: accent }}>
                              Nutrition
                            </span>
                          </>
                        ) : (
                          project.title.split("|")[0].trim()
                        )}
                      </PanelTitleTag>
                        );
                      })()}
                      {i === 0 && (
                      <div className="relative">
                        <ul className="proj-panel-data grid grid-cols-3 gap-3 border-t border-[#ede9f7]/15 pt-3 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-[#ede9f7]/75 sm:gap-4 sm:pt-4 sm:text-[0.625rem] sm:tracking-[0.2em] md:text-[0.6875rem]">
                          <li>Storefront<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/65">Next.js, live orders</span></li>
                          <li>Admin<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/65">Its own Next.js server</span></li>
                          <li>Email<span className="mt-1 block normal-case tracking-normal text-[#ede9f7]/65">Brevo confirmations</span></li>
                        </ul>
                        <p className="proj-panel-url story-label mt-3 text-[#ede9f7]/70 sm:mt-4">
                          www.sharknutrition.pk
                        </p>
                      </div>
                      )}
                    </div>
                  )}
                  {/* Badge position: on screenshot media the bottom-right
                      corner is empty, but on the featured panel that
                      corner is the Email data column — at 390px the
                      always-visible touch badge (x279-327, y193-241)
                      sat over the end of "confirmations" (ends x302,
                      y202-215), and likewise at 320px. Below lg the
                      panel badge takes the empty top-right corner
                      (meta row ends ~x210 at 390px, badge starts
                      x279); at lg the panel is wide enough that the
                      bottom-right badge clears the data text, so
                      desktop composition is unchanged. */}
                  {href && (
                  <span
                    aria-hidden="true"
                    className={`proj-arrow absolute right-4 flex h-12 w-12 scale-75 items-center justify-center rounded-full text-lg text-[#0a0812] opacity-0 transition duration-300 group-hover/proj:scale-100 group-hover/proj:opacity-100 group-has-[:focus-visible]/proj:scale-100 group-has-[:focus-visible]/proj:opacity-100 max-md:scale-100 max-md:opacity-100 ${project.image ? "bottom-4" : "top-4 lg:bottom-4 lg:top-auto"}`}
                    style={{ background: accent }}
                  >
                    ↗
                  </span>
                  )}
                </MediaTag>
                  );
                })()}

                <div className={`proj-text lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : i === 0 ? "" : "lg:col-start-9"}`}>
                  {/* No mt-4 on the title: below lg the grid already
                      puts gap-8 (32px) between media and text, so the
                      margin stacked to 48px inside one scene — nearly
                      the ~59px that separates two whole projects on a
                      phone (article py 2svh x2 + gap 3svh), and the
                      title stopped grouping with its own media. On lg
                      the column is bottom-aligned (items-end), so the
                      margin only padded the column's height: removing
                      it leaves every glyph exactly where it rested. */}
                  {/* No second title beside an imageless panel:
                      the panel already carries it as the h3.
                      Screenshot projects keep theirs here (the
                      image says no title), featured keeps its
                      "Live in production" heading. */}
                  {(i === 0 || project.image) && (
                  <h3 className="proj-title story-display story-optical font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-extrabold uppercase leading-[0.95] text-[#ede9f7]">
                    {i === 0 ? "Live in production" : project.title.split("|")[0].trim()}
                  </h3>
                  )}
                  {project.outcome && i !== 0 && (
                    /* story-copy: this was the only landing paragraph
                       with no voice class, resting at the document
                       1.5 leading with pretty-wrap while the journey
                       copy sits at 1.55 balanced — same paragraph
                       job, two rhythms. Now both read as one voice;
                       balance also keeps a short outcome from
                       dropping an orphan word onto its last line.
                       Imageless projects hide this copy from sm up:
                       the typographic panel already carries the same
                       outcome line there (sm:block), so the scene
                       was saying it twice on one screen. Below sm
                       the panel line is hidden, so this copy is the
                       only one and stays. The hidden line still
                       rides the text stagger, so the Visit link
                       lands at the compose moment either way.
                       mt-3 only under a title: imageless, this
                       line leads the text column on phones, and
                       the margin would stack on the grid gap. */
                    <p className={`story-copy max-w-[36ch] text-[#ede9f7]/75 ${project.image ? "mt-3" : "sm:hidden"}`}>{project.outcome}</p>
                  )}
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      // Label in name: visible "Visit site" leads the
                      // accessible name verbatim (was "Visit <title>
                      // site", which voice control cannot match).
                      aria-label={`Visit site: ${project.title} (opens in a new tab)`}
                      className={`story-action group inline-block py-2 text-[#ede9f7] ${project.image || project.outcome ? "mt-6" : ""}`}
                    >
                      Visit site <span aria-hidden="true">↗</span>
                      <span className="story-action-rule" style={{ "--story-rule-accent": accent }} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
