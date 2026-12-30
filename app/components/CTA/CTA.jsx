"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socialLinks } from "../../data/portfolio";

/**
 * Act 4 — Finale at hero scale. The email itself is the call to
 * action, set as giant type, with availability and local time.
 */
export default function CallToAction() {
  const rootRef = useRef(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-line-inner",
        { yPercent: 115 },
        {
          yPercent: 0,
          ease: "none",
          stagger: 0.15,
          scrollTrigger: { trigger: rootRef.current, start: "top 82%", end: "top 38%", scrub: 0.6 },
        }
      );
      gsap.fromTo(
        ".cta-email",
        { xPercent: 4, opacity: 0.25 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "top 22%", scrub: 0.6 },
        }
      );
      // The finale keeps moving for the whole pass, not just on entry:
      // headline lines drift against each other, the violet glow swells
      // behind the email, and the meta row settles in — all scrubbed,
      // so scrolling back up reverses every bit of it.
      const pass = () => ({ trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.8 });
      gsap.fromTo(".cta-line-a", { x: "-1.5vw" }, { x: "1.5vw", ease: "none", scrollTrigger: pass() });
      gsap.fromTo(".cta-line-b", { x: "2vw" }, { x: "-2vw", ease: "none", scrollTrigger: pass() });
      gsap.fromTo(
        ".cta-glow",
        { opacity: 0.15, scale: 0.8 },
        { opacity: 0.55, scale: 1.15, ease: "none", scrollTrigger: pass() }
      );
      gsap.fromTo(
        ".cta-meta",
        { y: 28, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: rootRef.current, start: "top 55%", end: "bottom bottom", scrub: 0.6 },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const email = socialLinks.email.replace("mailto:", "");

  return (
    <section ref={rootRef} className="relative w-full overflow-hidden bg-gradient-to-b from-[#0a0812] via-[#140e26] to-[#0a0812] px-[var(--story-gutter)] py-[var(--story-section-y)]">
      <div
        aria-hidden="true"
        className="cta-glow pointer-events-none absolute -right-[15vw] top-1/3 h-[55vw] w-[55vw] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, var(--story-accent-dim) 0%, transparent 65%)" }}
      />
      <p className="story-eyebrow relative text-[#ede9f7]/50">
        <span className="text-[var(--story-accent)]">03</span> — Next
      </p>

      <h2 className="relative mt-10 font-display font-black uppercase leading-[0.88] text-[#ede9f7]" style={{ fontSize: "clamp(2.2rem, 10.5vw, 10rem)" }}>
        <span className="cta-line-a block overflow-hidden">
          <span className="cta-line-inner block">Have an</span>
        </span>
        <span className="cta-line-b block overflow-hidden pl-[12vw]">
          <span className="cta-line-inner block">
            <span className="font-serif font-normal normal-case italic text-[var(--story-accent)]">idea</span> in mind?
          </span>
        </span>
      </h2>

      <a
        href={socialLinks.email}
        className="cta-email group relative mt-[8vh] block w-fit max-w-full break-all font-display font-extrabold leading-none tracking-tight text-[#ede9f7] transition-colors hover:text-[var(--story-accent)] focus-visible:text-[var(--story-accent)]"
        style={{ fontSize: "clamp(1.5rem, 5.2vw, 5rem)" }}
      >
        {email}
        <span className="mt-3 block h-[3px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)] transition-transform duration-500 group-hover:scale-x-[0.35] group-focus-visible:scale-x-[0.35]" />
      </a>

      <div className="cta-meta relative mt-[8vh] flex flex-wrap gap-x-14 gap-y-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/55">
        <p>
          <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
          Available for new projects
        </p>
        <p>Peshawar, Pakistan{time ? ` — ${time} PKT` : ""}</p>
        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="py-2 text-[#ede9f7] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          WhatsApp ↗
        </a>
      </div>
    </section>
  );
}
