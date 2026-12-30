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
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const email = socialLinks.email.replace("mailto:", "");

  return (
    <section ref={rootRef} className="relative w-full overflow-hidden bg-[#100e0a] px-[5vw] py-[18vh]">
      <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ece7dd]/50">
        <span className="text-[var(--story-accent)]">03</span> — Next
      </p>

      <h2 className="mt-10 font-display font-black uppercase leading-[0.88] text-[#ece7dd]" style={{ fontSize: "clamp(3rem, 10.5vw, 10rem)" }}>
        <span className="block overflow-hidden">
          <span className="cta-line-inner block">Have an</span>
        </span>
        <span className="block overflow-hidden pl-[12vw]">
          <span className="cta-line-inner block">
            <span className="font-serif font-normal normal-case italic text-[var(--story-accent)]">idea</span> in mind?
          </span>
        </span>
      </h2>

      <a
        href={socialLinks.email}
        className="cta-email group mt-[8vh] block w-fit max-w-full break-all font-display font-extrabold leading-none tracking-tight text-[#ece7dd] transition-colors hover:text-[var(--story-accent)]"
        style={{ fontSize: "clamp(1.5rem, 5.2vw, 5rem)" }}
      >
        {email}
        <span className="mt-3 block h-[3px] w-full origin-left bg-[var(--story-accent)] transition-transform duration-500 group-hover:scale-x-[0.35]" />
      </a>

      <div className="mt-[8vh] flex flex-wrap gap-x-14 gap-y-4 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ece7dd]/55">
        <p>
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--story-accent)] align-middle" />
          Available for new projects
        </p>
        <p>Peshawar, Pakistan{time ? ` — ${time} PKT` : ""}</p>
        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="text-[#ece7dd] transition-opacity hover:opacity-60">
          WhatsApp ↗
        </a>
      </div>
    </section>
  );
}
