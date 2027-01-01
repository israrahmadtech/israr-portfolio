"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socialLinks } from "../../data/portfolio";

/**
 * Act 4 — Finale, a closing scene (no pin, 72svh).
 * The headline lines swing in from opposite sides and hold
 * composed; the email —
 * the call to action itself — travels in and its underline draws
 * with scroll. Labels only, no prose. All scroll progress, both
 * directions; scrolling up un-builds the finale.
 */
// Round 225: one formatter for the life of the page. Constructing
// an Intl.DateTimeFormat is the expensive part (locale + zone
// resolution) and the clock rebuilt it on every 30s tick, forever,
// including while the tab was hidden and the finale off-screen.
const pktTimeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Karachi",
});
const formatPktTime = () => pktTimeFormat.format(new Date());

export default function CallToAction() {
  const rootRef = useRef(null);
  // Initialised at render, not filled in by an effect: the old
  // empty-string start made the meta row grow by " — HH:MM PKT"
  // after mount, shifting the row (layout shift in the finale).
  // The explicit Asia/Karachi zone makes the server-rendered value
  // correct wherever it renders; a static build's stale minute is
  // corrected on mount at the same 5-glyph tabular width, so the
  // row never moves. suppressHydrationWarning covers the minute
  // rolling over between server render and hydration.
  const [time, setTime] = useState(formatPktTime);

  useEffect(() => {
    const tick = () =>
      setTime((prev) => {
        const next = formatPktTime();
        return next === prev ? prev : next;
      });
    tick();
    // Round 225: the interval only runs while the tab is visible.
    // A hidden tab cannot read the clock, so waking every 30s to
    // reformat a minute nobody sees is pure battery cost; on
    // return it ticks immediately, so the minute is never stale
    // on screen and the 30s cadence resumes from there.
    // Round 289: same logic one step further — the finale sits
    // at the very end of a long page, yet the interval ran (and
    // re-rendered this subtree every minute) through the whole
    // visit, hero to proof, where nobody can read it. It now
    // also requires the finale near the viewport: the observer's
    // half-viewport margin starts it before the meta row scrolls
    // in and ticks on entry, so the minute on screen is never
    // stale, while the rest of the page costs no wake-ups.
    let id = null;
    let nearViewport = false;
    const start = () => {
      if (id === null) id = setInterval(tick, 30000);
    };
    const stop = () => {
      if (id !== null) {
        clearInterval(id);
        id = null;
      }
    };
    const sync = () => {
      if (nearViewport && !document.hidden) {
        tick();
        start();
      } else {
        stop();
      }
    };
    const onVisibility = sync;
    document.addEventListener("visibilitychange", onVisibility);
    let observer = null;
    if (typeof IntersectionObserver !== "undefined" && rootRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          nearViewport = entries[0].isIntersecting;
          sync();
        },
        { rootMargin: "50% 0px" }
      );
      observer.observe(rootRef.current);
    } else {
      // No observer support: fall back to the round 225
      // behaviour (visible tab only) rather than a frozen clock.
      nearViewport = true;
      sync();
    }
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      if (observer) observer.disconnect();
    };
  }, []);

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
        // One scrub clock for the whole finale (round 88): this
        // scene previously ran eleven separate ScrollTriggers on
        // the same pass, so separate scrub smoothing could let
        // headline, email, underline and
        // meta drift a frame apart and their shared compose
        // moments were only approximately shared. Every tween
        // now lives on one timeline with explicit 0-1 positions;
        // timings below are unchanged from the separate clocks.
        // invalidateOnRefresh on the master keeps positions
        // exact after resize. Round 273: scrub 0.5, the
        // through-line's clock (was 0.8) — on a fast scroll
        // the orb reached the finale foot while the headline/
        // email still rested half-composed, two ideas at once.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        // Round 145: the giant outlined HELLO backdrop is removed.
        // On desktop its 13vw line box (top 7% of a ~100svh section)
        // crossed the eyebrow and headline line A — outline strokes
        // through the very text the screen exists to read, the same
        // ghost-word competition removed from hero/journey/projects.
        // Headline + email are the finale's one idea; no backdrop.
        // Headline builds over the runway: lines swing in rotated
        // from opposite sides, settle, then separate and grow.
        tl.fromTo(".cta-line-a",
            { x: "-3vw", yPercent: 10, opacity: 0 },
            { x: "0vw", yPercent: 0, opacity: 1, duration: 0.32 }, 0)
          .fromTo(".cta-line-b",
            { x: "3vw", yPercent: -8, opacity: 0 },
            { x: "0vw", yPercent: 0, opacity: 1, duration: 0.32 }, 0)
          // Round 137: no separation after compose. The lines used
          // to drift apart from 0.58, so on the final screen (max
          // pass progress ~0.70 desktop / ~0.66 mobile) the headline
          // rested shifted off its authored alignment while email
          // and meta held still — motion on top of a composed
          // screen. Lines now arrive by 0.45 and hold; the underline/meta arrivals carry the rest of
          // the pass, reversing exactly on scroll up.
          // Round 161: no nested scaling on top of the line swing.
          // The headline container also scaled 0.97 -> 1 and the
          // serif "idea" scaled/rotated inside line B over the same
          // 0 -> 0.45 window, so three transforms competed on the
          // same glyphs while they were trying to compose — the
          // accumulation the user flagged. The two lines swinging
          // in from opposite sides is the headline's one motion;
          // type rests at authored size throughout, and "idea"
          // arrives with its line. Eyebrow arrival unchanged.
        tl.fromTo(".cta-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.2 }, 0);

        // Email arrives by 0.5 and HOLDS composed to max scroll
        // (round 129): the old exit travel (x 2vw, y -26) meant the
        // call to action itself rested shifted off its authored
        // position on the final screen.
        // Round 161: travel + fade only, no scale on top — same
        // subtraction as the headline above.
        tl.fromTo(".cta-email",
            { x: "-4vw", y: 44, opacity: 0.35 },
            { x: "0vw", y: 0, opacity: 1, duration: 0.38 }, 0);
        // Underline draws 0.26 -> 0.46, full while the email is
        // mid-viewport on both widths. Scrolling up rewinds it.
        tl.fromTo(".cta-underline", { scaleX: 0 }, { scaleX: 1, duration: 0.2 }, 0.26);

        // Round 137: the violet glow behind the email is removed —
        // headline, email and meta are already on this screen; a
        // swelling radial was a competing backdrop (subtract).

        // Meta lines compose in reading order, keyed
        // 0.32 -> 0.48, landing full-opacity mid-viewport and
        // holding to max scroll; scrolling up un-composes them
        // line by line in reverse. autoAlpha, not opacity: the
        // WhatsApp link must leave the keyboard tab order while
        // it is still invisible, not rest focusable off-screen.
        // Round 249: the compose used to end at 0.52, past the
        // max pass progress on tall portrait screens — at
        // 1024x1366 finale (72svh) + footer total ~1203px in a
        // 1366px viewport, so max progress is only ~0.512 and
        // the WhatsApp item rested ~92% opaque on the final
        // screen, never composed. Same start (meta is just
        // entering then), tighter duration/stagger, ends 0.48
        // with dwell to spare at every real viewport height.
        tl.fromTo(".cta-meta-item",
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.08, stagger: 0.04 }, 0.32);
        // Round 169: pad the timeline to a full 1.0. Every position
        // above is authored as a fraction of the scroll pass, but
        // the last tween ended at 0.52, so the timeline's total
        // duration was 0.52 and ScrollTrigger stretched it over
        // the whole pass — at max scroll (pass progress ~0.63
        // desktop / ~0.62 mobile, footer after the section) the
        // timeline had only reached ~0.33: headline just composed,
        // email at ~0.91 opacity still shifted, underline a third
        // drawn, meta effectively invisible on the final screen.
        // The empty tween makes timeline time equal pass progress,
        // so headline (0.32), email (0.38), underline (0.46) and
        // meta (0.48) all land composed before max scroll and
        // hold, exactly as keyed. Nothing new on screen.
        tl.to({}, { duration: 0.52 }, 0.48);
      }, rootRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const email = socialLinks.email.replace("mailto:", "");

  // Min-height is 72svh at every width (rounds 177 + 241):
  // at max scroll the footer anchors the bottom, so a taller
  // finale only pushes its own top further under the fixed
  // header and leaves dead space under the meta. Desktop
  // 1920x959: 72svh (690px + ~291px footer) rests the
  // eyebrow at y~76px, clear of the ~57px solid nav, max
  // pass progress ~0.60 clearing the meta compose at 0.48.
  // Below lg the old 86svh rested clear of the nav but the
  // content is only ~269px tall on a 390px phone, so the
  // final screen carried ~229px of empty atmosphere between
  // meta and footer (worse on portrait tablets, ~400px of
  // void inside an 881px section at 768x1024). At 72svh the
  // phone finale is 608px: eyebrow rests y~181px, meta ends
  // ~450px, ~170px of breathing room above the ~224px
  // footer, and max pass progress ~0.57 still clears the
  // 0.48 meta compose with dwell to spare. Short screens
  // where content exceeds 72svh grow past it exactly as
  // before (min-height, not height).
  return (
    <section ref={rootRef} id="finale" aria-labelledby="finale-heading" className="story-atmosphere relative z-10 flex min-h-[72svh] w-full flex-col justify-center overflow-hidden px-[var(--story-gutter)] py-[5svh]">
      <p className="cta-eyebrow story-eyebrow relative text-[#ede9f7]/70">
        Contact
      </p>

      {/* Floor is 1.9rem, not 2.3rem: the old floor overrode the
          10vw size below 368px, so line B ("idea in mind?" plus its
          12vw indent, ~6.5em of type) pressed against the content
          edge on 320px phones. Now the vw term scales it down
          there; 390px and above render byte-identical. */}
      {/* Lines are nowrap: letter spans are inline-block, so
          without it a narrow viewport could break a line
          between letters. Widths audited — line B (12vw indent
          + ~6.5em of type) fits the content box at 320px
          (~246px in 282px), 390px (~301px in 343px), 768px
          (~591px in 691px) and 1920px (~1218px in 1728px). */}
      <h2 id="finale-heading" aria-label="Have an idea in mind?" className="story-display story-optical story-head-gap relative font-display font-black uppercase leading-[0.88] text-[#ede9f7]" style={{ fontSize: "clamp(1.9rem, 8.5vw, 8rem)" }}>
        <span aria-hidden="true" className="cta-line-a block whitespace-nowrap">Have an</span>
        <span aria-hidden="true" className="cta-line-b block whitespace-nowrap pl-[12vw]">
          <span className="story-serif story-serif-accent inline-block text-[var(--story-accent)]">idea</span> in mind?
        </span>
      </h2>

      {/* py-2 with margins pulled back by the same 0.5rem:
          the tap target grows 16px (mobile email was ~39px
          tall) while the composed layout does not move. */}
      <a
        href={socialLinks.email}
        // Label in name (WCAG 2.5.3): the accessible name starts
        // with the visible address, so voice-control users can
        // speak what they see; "Email <address>" put a word they
        // never see in front of it.
        aria-label={`${email} (send email)`}
        className="cta-email story-display group relative block w-fit py-2 max-w-full break-all font-display font-extrabold leading-none text-[#ede9f7] transition-colors hover:text-[var(--story-accent)] focus-visible:text-[var(--story-accent)]"
        style={{ marginTop: "calc(5svh - 0.5rem)", marginBottom: "-0.5rem" }}
      >
        <span aria-hidden="true">{email}</span>
        {/* Width carries the display tracking back: story-display
            letter-spacing is -0.015em, so the w-fit link box ends
            that much BEFORE the last glyph and a plain w-full rule
            stopped ~1.2px short of the address on desktop. */}
        <span className="cta-underline mt-3 block h-[3px] w-[calc(100%_+_0.015em)] origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)]" />
      </a>

      <div className="story-label relative mt-[4svh] flex flex-wrap items-baseline gap-x-14 gap-y-4 text-[#ede9f7]/90">
        <p className="cta-meta-item text-[var(--story-accent-soft)]">
          {/* Round 201: plain dot, no ring. The old .pulse-dot
              ring around the 6px dot read as a small orb with a
              halo on a screen that already carries the headline,
              email and meta — one more circle competing for the
              eye. The dot alone marks availability. */}
          <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
          Open to work
        </p>
        <p className="cta-meta-item" suppressHydrationWarning>Peshawar — {time} PKT</p>
        {/* Round 209: py-[14px] with -my-[14px] — hit area
            ~44px (11px mono at 1.45 leading + 28px padding)
            instead of ~32px, margin box unchanged so the meta
            row does not move; the extra 6px each side stays
            inside the row's 16px wrap gap. Same tap-target
            fix as the header in round 204. */}
        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp (opens in a new tab)" className="cta-meta-item -my-[14px] py-[14px] text-[#ede9f7] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
