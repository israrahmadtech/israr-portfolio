"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socialLinks } from "../../data/portfolio";

/**
 * Act 4 — Finale, a closing scene (no pin, ~112vh).
 * A giant outlined HELLO crosses behind while the headline lines
 * swing in from opposite sides, grow, and separate; the email —
 * the call to action itself — travels in and its underline draws
 * with scroll. Labels only, no prose. All scroll progress, both
 * directions; scrolling up un-builds the finale.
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
      const pass = { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: 0.8 };

      // Giant outlined HELLO crosses the whole finale behind type.
      gsap.fromTo(".cta-bg-word",
        { xPercent: 2, opacity: 0.32 },
        { xPercent: -24, opacity: 0.32, ease: "none", scrollTrigger: pass });

      // Headline builds over the runway: lines swing in rotated
      // from opposite sides, settle, then separate and grow.
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
        .fromTo(".cta-line-a",
          { x: "-5vw", yPercent: 16, rotate: -2, opacity: 0.3 },
          { x: "0vw", yPercent: 0, rotate: 0, opacity: 1, duration: 0.45 }, 0)
        .fromTo(".cta-line-b",
          { x: "6vw", yPercent: -12, rotate: 1.5, opacity: 0.3 },
          { x: "0vw", yPercent: 0, rotate: 0, opacity: 1, duration: 0.45 }, 0)
        .to(".cta-line-a", { x: "2vw", yPercent: -8, rotate: 0.5, opacity: 1, duration: 0.55 }, 0.45)
        .to(".cta-line-b", { x: "-2.5vw", yPercent: 9, rotate: -0.5, opacity: 1, duration: 0.55 }, 0.45)
        .fromTo(".cta-headline",
          { scale: 0.96, transformOrigin: "left center" },
          { scale: 1.02, duration: 1 }, 0);
      // "idea" grows out of the line as the scene resolves.
      gsap.fromTo(".cta-idea",
        { scale: 0.92, rotate: -2, transformOrigin: "left bottom" },
        { scale: 1.06, rotate: 0, ease: "none", scrollTrigger: pass });

      // Eyebrow arrives, then keeps travelling.
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
        .fromTo(".cta-eyebrow", { x: -32, opacity: 0 }, { x: 0, opacity: 1, duration: 0.2 }, 0)
        .to(".cta-eyebrow", { x: "3vw", duration: 0.8 }, 0.2);

      // Email travels in and keeps moving; underline draws itself.
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
        .fromTo(".cta-email",
          { x: "-4vw", y: 44, scale: 0.97, opacity: 0.35 },
          { x: "0vw", y: 0, scale: 1, opacity: 1, duration: 0.5 })
        .to(".cta-email", { x: "2vw", y: -26, scale: 1.01, opacity: 1, duration: 0.5 });
      gsap.fromTo(".cta-underline",
        { scaleX: 0 },
        {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: ".cta-email", start: "top bottom", end: "top 30%", scrub: 0.6 },
        });

      // Glow peaks behind the email, dissolves into the footer.
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: pass })
        .fromTo(".cta-glow", { opacity: 0.08, scale: 0.7 }, { opacity: 0.6, scale: 1.15, duration: 0.5 }, 0)
        .to(".cta-glow", { opacity: 0.2, scale: 1.4, duration: 0.5 }, 0.5);

      gsap.fromTo(".cta-meta",
        { y: 40, opacity: 0.35 },
        {
          y: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: ".cta-meta", start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const email = socialLinks.email.replace("mailto:", "");

  return (
    <section ref={rootRef} className="relative flex min-h-[98svh] w-full flex-col justify-center overflow-hidden bg-gradient-to-b from-[#0a0812] via-[#140e26] to-[#0a0812] px-[var(--story-gutter)] py-[var(--story-section-y)] md:min-h-[112vh]">
      <p
        aria-hidden="true"
        className="cta-bg-word text-outline pointer-events-none absolute left-0 top-[4%] whitespace-nowrap font-display text-[19vw] font-black uppercase leading-none opacity-30"
      >
        Hello
      </p>
      <div
        aria-hidden="true"
        className="cta-glow pointer-events-none absolute -right-[15vw] top-1/3 h-[55vw] w-[55vw] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, var(--story-accent-dim) 0%, transparent 65%)" }}
      />
      <p className="cta-eyebrow story-eyebrow relative text-[#ede9f7]/70">
        <span className="text-[var(--story-accent)]">03</span> — Next
      </p>

      <h2 className="cta-headline relative mt-10 font-display font-black uppercase leading-[0.88] text-[#ede9f7]" style={{ fontSize: "clamp(2.3rem, 10vw, 9.5rem)" }}>
        <span className="cta-line-a block">Have an</span>
        <span className="cta-line-b block pl-[12vw]">
          <span className="cta-idea inline-block font-serif font-normal normal-case italic text-[var(--story-accent)]">idea</span> in mind?
        </span>
      </h2>

      <a
        href={socialLinks.email}
        className="cta-email group relative mt-[8vh] block w-fit max-w-full break-all font-display font-extrabold leading-none tracking-tight text-[#ede9f7] transition-colors hover:text-[var(--story-accent)] focus-visible:text-[var(--story-accent)]"
        style={{ fontSize: "clamp(1.5rem, 5.2vw, 5rem)" }}
      >
        {email}
        <span className="cta-underline mt-3 block h-[3px] w-full origin-left bg-gradient-to-r from-[var(--story-accent-deep)] via-[var(--story-accent)] to-[var(--story-accent-soft)]" />
      </a>

      <div className="cta-meta relative mt-[6vh] flex flex-wrap gap-x-14 gap-y-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ede9f7]/75">
        <p>
          <span className="pulse-dot mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
          Open to work
        </p>
        <p>Peshawar{time ? ` — ${time} PKT` : ""}</p>
        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="py-2 text-[#ede9f7] transition-colors hover:text-[var(--story-accent-soft)] focus-visible:text-[var(--story-accent-soft)]">
          WhatsApp ↗
        </a>
      </div>
    </section>
  );
}
