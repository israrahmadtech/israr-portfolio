"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioProfile, socialLinks } from "../../data/portfolio";

/**
 * Typographic footer: links row, then the name at monumental scale,
 * fully in view at max scroll. No columns, no description paragraph.
 * The name rises into its resting place as the page reaches
 * the bottom — scrubbed, so scrolling back up sinks it again.
 */
export default function FooterV2() {
  const rootRef = useRef(null);
  const socials = [
    { label: "GitHub", href: socialLinks.github },
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "WhatsApp", href: socialLinks.whatsapp },
    { label: "Email", href: socialLinks.email },
  ];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // One scrub clock for the whole footer (round 96): the
      // name, links, letter fill and closing rule previously ran
      // four separate ScrollTriggers on the identical pass, so
      // separate scrub smoothing could let them drift a frame
      // apart and the fill/rule shared completion at 0.97 was
      // only approximately shared. Every tween now lives on one
      // timeline with explicit 0-1 positions; timings below are
      // unchanged from the separate clocks. invalidateOnRefresh
      // keeps the rule comet travel exact after resize.
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      // The name rises, travels sideways against the scroll, and
      // settles from a slight overscale across the whole pass.
      tl.fromTo(
        ".footer-name",
        { yPercent: 34, xPercent: 2, scale: 1.06, rotate: 0.8, opacity: 0.24, transformOrigin: "50% 100%" },
        { yPercent: 0, xPercent: -2, scale: 1, rotate: 0, opacity: 1, duration: 1 },
        0
      );
      // Links compose item by item in reading order instead of
      // the whole row fading as one block: copyright, socials,
      // resume, back-to-top each rise into place scrubbed, all
      // landing full-opacity by mid-pass (0.48) while the row is
      // on screen, then holding to max scroll. Scrolling up
      // un-composes them in reverse. autoAlpha, not opacity:
      // six of the seven items are links, and invisible links
      // must not rest in the keyboard tab order.
      tl.fromTo(
        ".footer-link-item",
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.18, stagger: 0.05 },
        0
      );
      // The outlined name fills with violet letter by letter as
      // the page reaches its end — the story's last resolve.
      // Solid copies sit exactly over the outline glyphs and
      // settle down into them (yPercent -22 -> 0 with opacity),
      // so each letter lands registered on its outline. Fill
      // completes before max scroll and holds composed there;
      // scrolling up drains it letter by letter in reverse.
      // Fill starts at 62% of the pass — the footer is short, so
      // earlier letters would fill unseen below the fold (name
      // crosses into view at ~38% desktop / ~71% mobile where
      // links wrap taller). It completes at 97%, just before max
      // scroll, and holds composed there.
      tl.fromTo(
        ".footer-name-fill",
        { opacity: 0, yPercent: -22 },
        { opacity: 0.95, yPercent: 0, stagger: 0.025, duration: 0.1 },
        0.62
      );
      // The story's closing line: a violet gradient rule draws
      // itself over the footer's top border as the page ends,
      // a comet head riding its tip left -> right in step with
      // the name filling below it. Keyed 0.10 -> 0.97 on the
      // footer pass (pass distance = footer height, so at 0.10
      // the border is already ~42px desktop / ~29px mobile
      // above the viewport's bottom edge and the draw is
      // watched, not missed below the fold); it completes with
      // the name fill at 0.97 and holds to max scroll.
      // Scrolling up undraws it exactly. Travel is the footer
      // width minus the dot, so the head lands flush at the
      // right edge at every width. The head sits at top -3px
      // so its centre (4px into the 8px dot) registers on the
      // rule's centreline (1px), like every other comet in the
      // story rides its line; at the old top 6px it travelled
      // 9px below the rule it was meant to draw.
      const footerWidth = () => rootRef.current.offsetWidth - 8;
      tl.fromTo(".footer-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.87 }, 0.1)
        .fromTo(".footer-rule-comet", { x: 0, opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.1)
        .to(".footer-rule-comet", { x: footerWidth, duration: 0.87 }, 0.1)
        .to(".footer-rule-comet", { opacity: 0, duration: 0.06 }, 0.91);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative w-full overflow-hidden border-t border-[#ede9f7]/12 px-[var(--story-gutter)] pb-10 pt-14">
      {/* Closing rule over the top border. Static full line
          under reduced-motion/no-JS; with motion it draws with
          scroll (see timeline above). */}
      <span aria-hidden="true" className="footer-rule pointer-events-none absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)] opacity-80" />
      <span aria-hidden="true" className="footer-rule-comet pointer-events-none absolute left-0 top-[-3px] h-2 w-2 opacity-0">
        <span className="absolute -inset-[6px] rounded-full bg-[var(--story-accent-dim)]" />
        <span className="absolute inset-0 rounded-full bg-[var(--story-accent)]" />
      </span>
      <div className="footer-links story-label flex flex-wrap items-center justify-between gap-6 text-[#ede9f7]/75">
        <p className="footer-link-item">© {new Date().getFullYear()} {portfolioProfile.name}</p>
        <nav aria-label="Social and resume" className="flex flex-wrap gap-x-7 gap-y-1">
          {socials.map((social) => {
            const isMail = social.href.startsWith("mailto:");
            return (
              <a
                key={social.label}
                href={social.href}
                {...(isMail ? {} : { target: "_blank", rel: "noreferrer" })}
                aria-label={isMail ? social.label : `${social.label} (opens in a new tab)`}
                className="footer-link-item -my-[2px] py-[10px] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            );
          })}
          <Link href="/resume" className="footer-link-item -my-[2px] py-[10px] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
            Resume
          </Link>
        </nav>
        <a href="#main" className="footer-link-item story-flush-end -my-[2px] py-[10px] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>

      <p
        aria-hidden="true"
        className="footer-name story-display pointer-events-none mt-10 whitespace-nowrap text-center font-display font-black uppercase leading-[0.85]"
        style={{ fontSize: "10.5vw" }}
      >
        {"Israr Ahmad".split("").map((letter, index) => (
          <span key={index} className="relative inline-block">
            <span className="text-outline opacity-50">{letter === " " ? "\u00A0" : letter}</span>
            <span className="footer-name-fill absolute left-0 top-0 text-[var(--story-accent-soft)] opacity-0">
              {letter === " " ? "\u00A0" : letter}
            </span>
          </span>
        ))}
      </p>
    </footer>
  );
}
