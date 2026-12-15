"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  IconArrowDown,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { socialLinks } from "../../data/portfolio";

/*
  Agency-style homepage: one continuous scroll story.
  GSAP + ScrollTrigger only - no Three.js / WebGL, so it stays light.
  All initial hidden states are set by GSAP (never in CSS), so the
  content is fully visible if JavaScript or GSAP fails to load.
*/

const projects = [
  {
    index: "01",
    title: "CetCars",
    kind: "Car Rental SaaS",
    outcome:
      "A complete car rental platform built from scratch - bookings, Admin and Super Admin panels, contract PDFs and role-based access.",
    stack: ["React", "Supabase", "Tailwind CSS", "REST APIs"],
    href: "https://cetcars.com",
    domain: "cetcars.com",
    glow: "from-[#8e51ff] via-[#5e0ec0] to-[#1a112a]",
  },
  {
    index: "02",
    title: "Penitans",
    kind: "Spiritual & Wellness Platform",
    outcome:
      "A production wellness platform in React and TypeScript - 100+ frontend bugs fixed and the experience polished end to end.",
    stack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    href: "https://penitans.com",
    domain: "penitans.com",
    glow: "from-[#b388ff] via-[#8e51ff] to-[#2b1d46]",
  },
  {
    index: "03",
    title: "Local Caregiver",
    kind: "Caregiver Marketplace",
    outcome:
      "A complete UI redesign of a caregiver marketplace - modern, fast and conversion-focused with React, Vite and TypeScript.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS v4"],
    href: "https://localcaregiver.net",
    domain: "localcaregiver.net",
    glow: "from-[#7c3aed] via-[#4c1d95] to-[#100a1b]",
  },
];

const services = [
  {
    index: "01",
    title: "Frontend Development",
    text: "React and Next.js interfaces that feel fast, look sharp and hold up in production - SaaS platforms, dashboards and marketing sites.",
    tags: "React - Next.js - TypeScript - Tailwind CSS",
  },
  {
    index: "02",
    title: "MERN Full Stack",
    text: "Complete product flows with Node, Express and MongoDB - JWT auth, REST APIs, real-time features with Socket.IO and Redis.",
    tags: "Node.js - Express - MongoDB - Socket.IO",
  },
  {
    index: "03",
    title: "Motion & Performance",
    text: "Scroll-based GSAP storytelling, micro-interactions and rendering optimisation - presentation that sells, without the lag.",
    tags: "GSAP - ScrollTrigger - Core Web Vitals",
  },
];

const proof = [
  { value: 3, suffix: "+", label: "Years building React & Next.js apps" },
  { value: 3, suffix: "", label: "Live products shipped to production" },
  { value: 100, suffix: "+", label: "Frontend bugs fixed on Penitans" },
  { value: 17, suffix: "", label: "Month SMIT Web & Mobile program, certified" },
];

const testimonials = [
  {
    quote:
      "Israr built my brand's website and the outcome was exceptional. His professionalism, work ethic and attention to detail truly stood out - he delivered quality work on time and kept me in the loop throughout.",
    name: "Gohar Zaman",
    title: "Owner, Shark Nutrition",
    image: "/GoharZamanImg.JPEG",
  },
  {
    quote:
      "Outstanding work. Building everything from scratch without following tutorials truly stands out - authentication, protected routes, a full admin panel and a fully responsive UI.",
    name: "Rafi Ullah",
    title: "Full Stack Developer",
    image: "/testimonial02.jpg",
  },
];

const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "MongoDB",
  "GSAP",
  "Supabase",
];

function MaskedLine({ children, className = "" }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <span data-hero-line className={`block will-change-transform ${className}`}>
        {children}
      </span>
    </span>
  );
}

function SectionLabel({ index, title }) {
  return (
    <div data-reveal className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#b388ff]">
      <span>{index}</span>
      <span className="h-px w-16 bg-[#8e51ff]/60" />
      <span>{title}</span>
    </div>
  );
}

export default function AgencyHome() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ---------- page progress + ambient glow ---------- */
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 },
          }
        );
        gsap.to("[data-glow-a]", {
          yPercent: 140,
          xPercent: -25,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 1.2 },
        });
        gsap.to("[data-glow-b]", {
          yPercent: -120,
          xPercent: 30,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 1.2 },
        });

        /* ---------- hero intro ---------- */
        const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
        intro
          .from("[data-hero-line]", { yPercent: 115, duration: 1.15, stagger: 0.12 }, 0.1)
          .from("[data-hero-fade]", { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.55)
          .from(
            "[data-hero-visual]",
            { clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)", duration: 1.2, ease: "power3.inOut" },
            0.35
          )
          .from("[data-hero-img]", { scale: 1.35, duration: 1.4, ease: "power3.out" }, 0.35);

        /* hero content drifts away as the story starts */
        gsap.to("[data-hero-content]", {
          yPercent: -12,
          autoAlpha: 0.15,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-img]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });

        /* ---------- marquee: endless, reacts to scroll velocity ---------- */
        const marquee = gsap.to("[data-marquee-track]", {
          xPercent: -50,
          ease: "none",
          duration: 22,
          repeat: -1,
        });
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const velocity = gsap.utils.clamp(-4, 4, self.getVelocity() / -350);
            gsap.to(marquee, {
              timeScale: velocity === 0 ? 1 : velocity,
              duration: 0.4,
              overwrite: true,
              onComplete: () => gsap.to(marquee, { timeScale: 1, duration: 0.8 }),
            });
          },
        });

        /* ---------- generic reveals ---------- */
        gsap.utils.toArray("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 44,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        /* big section titles slide horizontally with scroll */
        gsap.utils.toArray("[data-slide-title]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: 4 },
            {
              xPercent: -4,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
            }
          );
        });

        /* ---------- selected work panels ---------- */
        const panels = gsap.utils.toArray("[data-project-panel]");
        panels.forEach((panel, i) => {
          const visual = panel.querySelector("[data-project-visual]");
          const inner = panel.querySelector("[data-project-inner]");
          const copy = panel.querySelectorAll("[data-project-copy]");

          gsap.from(visual, {
            clipPath: "inset(12% 6% 12% 6% round 32px)",
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top bottom", end: "top 35%", scrub: 1 },
          });
          gsap.fromTo(
            inner,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: 1 },
            }
          );
          gsap.from(copy, {
            y: 50,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 72%" },
          });

          /* stacking: previous panel recedes as the next covers it (desktop) */
          if (i < panels.length - 1) {
            mm.add("(min-width: 1024px)", () => {
              gsap.to(panel, {
                scale: 0.93,
                autoAlpha: 0.45,
                transformOrigin: "center top",
                ease: "none",
                scrollTrigger: {
                  trigger: panels[i + 1],
                  start: "top bottom",
                  end: "top top+=120",
                  scrub: true,
                },
              });
            });
          }
        });

        /* ---------- services rows ---------- */
        gsap.utils.toArray("[data-service-row]").forEach((row) => {
          gsap.from(row, {
            y: 70,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 88%" },
          });
          gsap.from(row.querySelector("[data-service-title]"), {
            xPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top bottom", end: "top 40%", scrub: 1 },
          });
        });

        /* ---------- proof counters ---------- */
        gsap.utils.toArray("[data-counter]").forEach((el) => {
          const target = Number(el.dataset.counter);
          el.textContent = "0";
          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
            onUpdate: () => {
              el.textContent = Math.round(state.value).toString();
            },
          });
        });

        /* ---------- testimonials: words light up with scroll ---------- */
        gsap.utils.toArray("[data-quote]").forEach((quote) => {
          gsap.fromTo(
            quote.querySelectorAll("[data-word]"),
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.05,
              ease: "none",
              scrollTrigger: { trigger: quote, start: "top 82%", end: "bottom 45%", scrub: 1 },
            }
          );
        });

        /* ---------- contact finale ---------- */
        gsap.from("[data-finale-line]", {
          yPercent: 115,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-finale]", start: "top 75%" },
        });

        /* ---------- magnetic buttons (fine pointers only) ---------- */
        mm.add("(pointer: fine)", () => {
          gsap.utils.toArray("[data-magnetic]").forEach((btn) => {
            const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
            const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
            const move = (e) => {
              const rect = btn.getBoundingClientRect();
              xTo((e.clientX - rect.left - rect.width / 2) * 0.3);
              yTo((e.clientY - rect.top - rect.height / 2) * 0.3);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            btn.addEventListener("mousemove", move);
            btn.addEventListener("mouseleave", leave);
            return () => {
              btn.removeEventListener("mousemove", move);
              btn.removeEventListener("mouseleave", leave);
            };
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-x-clip bg-[#0a0611] text-white">
      {/* scroll progress */}
      <div
        data-progress
        className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#8e51ff] to-[#b388ff]"
      />

      {/* ambient purple glow, CSS only, drifts with scroll */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-glow-a
          className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-[#8e51ff]/25 blur-[140px]"
        />
        <div
          data-glow-b
          className="absolute bottom-[-10%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-[#5e0ec0]/30 blur-[150px]"
        />
      </div>

      {/* ================= HERO ================= */}
      <section data-hero className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-center px-5 pb-16 pt-14 sm:px-10 lg:px-16">
        <div data-hero-content className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p data-hero-fade className="mb-8 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#b388ff]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8e51ff] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#b388ff]" />
              </span>
              Israr Ahmad - Peshawar, Pakistan - Available immediately
            </p>

            <h1 className="text-[15vw] font-black uppercase leading-[0.92] tracking-tight sm:text-[12vw] lg:text-[8.5rem] xl:text-[10rem]">
              <MaskedLine>Frontend</MaskedLine>
              <MaskedLine className="text-outline-purple">Developer</MaskedLine>
              <MaskedLine>
                <span className="bg-gradient-to-r from-[#b388ff] via-[#8e51ff] to-[#5e0ec0] bg-clip-text normal-case italic text-transparent">
                  React &amp; Next.js
                </span>
              </MaskedLine>
            </h1>

            <p data-hero-fade className="mt-9 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              3+ years building production web apps - SaaS platforms, admin dashboards and
              marketplaces that are live today. Currently at Apptex Software Solutions.
            </p>

            <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-4">
              <a
                data-magnetic
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-[#8e51ff] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_0_40px_#8e51ff66] transition-colors hover:bg-[#7c3aed]"
              >
                View Work
                <IconArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                data-magnetic
                href="/IsrarAhmadResume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              data-hero-visual
              className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-[#8e51ff]/40 bg-gradient-to-b from-[#2b1d46] to-[#100a1b]"
            >
              <Image
                data-hero-img
                src="/israr7.png"
                alt="Israr Ahmad, Frontend Developer"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 32vw"
                className="scale-110 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0611]/70 via-transparent to-transparent" />
            </div>
            <div
              data-hero-fade
              className="absolute -bottom-6 -left-4 rounded-2xl border border-[#8e51ff]/40 bg-[#1a112a]/90 px-5 py-4 backdrop-blur sm:-left-10"
            >
              <p className="text-2xl font-black text-white">3+ Years</p>
              <p className="text-xs uppercase tracking-widest text-[#b388ff]">Live products shipped</p>
            </div>
          </div>
        </div>

        <div data-hero-fade className="relative z-10 mx-auto mt-20 flex w-full max-w-[1500px] items-center justify-between border-t border-white/10 pt-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
          <span>Scroll to explore</span>
          <span className="hidden sm:block">CetCars - Penitans - Local Caregiver</span>
          <IconArrowDown className="h-4 w-4 animate-bounce text-[#b388ff]" />
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <section aria-hidden className="relative overflow-hidden border-y border-[#8e51ff]/25 py-5">
        <div data-marquee-track className="flex w-max items-center gap-10 pr-10 will-change-transform">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-4xl font-black uppercase tracking-tight sm:text-6xl">
              <span className={i % 2 ? "text-outline-purple" : "text-white"}>{item}</span>
              <span className="h-3 w-3 rotate-45 bg-[#8e51ff]" />
            </span>
          ))}
        </div>
      </section>

      {/* ================= SELECTED WORK ================= */}
      <section id="work" className="relative px-5 py-28 sm:px-10 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel index="01" title="Selected Work" />
          <h2
            data-slide-title
            className="mt-8 whitespace-nowrap text-[13vw] font-black uppercase leading-none tracking-tight lg:text-[9rem]"
          >
            Live <span className="text-outline-purple">Products</span>
          </h2>
          <p data-reveal className="mt-6 max-w-lg text-white/65">
            Not tutorials. Real platforms, real users - built, shipped and running in production.
          </p>

          <div className="mt-20 space-y-10 lg:space-y-16">
            {projects.map((project) => (
              <article
                key={project.title}
                data-project-panel
                className="group relative overflow-hidden rounded-[2rem] border border-[#8e51ff]/25 bg-[#100a1b] lg:sticky lg:top-24"
              >
                <div className="grid lg:grid-cols-2">
                  <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:p-16">
                    <div>
                      <p data-project-copy className="text-sm font-bold tracking-[0.35em] text-[#b388ff]">
                        {project.index} - {project.kind}
                      </p>
                      <h3 data-project-copy className="mt-5 text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">
                        {project.title}
                      </h3>
                      <p data-project-copy className="mt-6 max-w-md text-base leading-relaxed text-white/70">
                        {project.outcome}
                      </p>
                    </div>
                    <div>
                      <ul data-project-copy className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-[#8e51ff]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#d6bcfa]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <a
                        data-project-copy
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:text-[#b388ff]"
                      >
                        Visit {project.domain}
                        <IconArrowUpRight className="h-5 w-5 text-[#8e51ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>

                  <div data-project-visual className="relative min-h-[320px] overflow-hidden lg:min-h-[560px]">
                    <div
                      data-project-inner
                      className={`absolute inset-[-10%_0] bg-gradient-to-br ${project.glow} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    >
                      {/* CSS browser mock - no heavy images, no WebGL */}
                      <div className="absolute inset-x-8 top-14 bottom-0 overflow-hidden rounded-t-2xl border border-white/20 bg-[#0a0611]/85 shadow-2xl sm:inset-x-14">
                        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#8e51ff]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                          <span className="ml-4 rounded-md bg-white/10 px-3 py-1 text-[11px] tracking-wider text-white/70">
                            {project.domain}
                          </span>
                        </div>
                        <div className="space-y-5 p-6 sm:p-8">
                          <p className="text-3xl font-black uppercase leading-none text-white sm:text-5xl">
                            {project.title}
                          </p>
                          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b388ff]">
                            {project.kind}
                          </p>
                          <div className="space-y-2.5 pt-2">
                            <div className="h-2.5 w-3/4 rounded-full bg-white/25" />
                            <div className="h-2.5 w-1/2 rounded-full bg-white/15" />
                          </div>
                          <div className="grid grid-cols-3 gap-3 pt-3">
                            <div className="h-20 rounded-xl bg-[#8e51ff]/35" />
                            <div className="h-20 rounded-xl bg-white/10" />
                            <div className="h-20 rounded-xl bg-white/10" />
                          </div>
                          <div className="h-10 w-36 rounded-full bg-[#8e51ff]" />
                        </div>
                      </div>
                      <span className="absolute bottom-6 right-8 text-7xl font-black text-white/15 sm:text-8xl">
                        {project.index}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div data-reveal className="mt-14 flex justify-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]"
            >
              All Projects
              <IconArrowUpRight className="h-4 w-4 text-[#8e51ff]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHAT I DO ================= */}
      <section className="relative px-5 py-28 sm:px-10 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel index="02" title="What I Do" />
          <h2
            data-slide-title
            className="mt-8 whitespace-nowrap text-[13vw] font-black uppercase leading-none tracking-tight lg:text-[9rem]"
          >
            Built to <span className="text-outline-purple">Ship</span>
          </h2>

          <div className="mt-20">
            {services.map((service) => (
              <article
                key={service.title}
                data-service-row
                className="group relative overflow-hidden border-t border-white/12 py-12 transition-colors last:border-b lg:py-16"
              >
                <div className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-r from-[#8e51ff]/25 to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <div className="relative grid items-start gap-6 lg:grid-cols-[90px_1.4fr_1fr] lg:gap-10">
                  <span className="text-sm font-bold tracking-[0.35em] text-[#b388ff]">{service.index}</span>
                  <h3
                    data-service-title
                    className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                  >
                    {service.title}
                  </h3>
                  <div>
                    <p className="max-w-md leading-relaxed text-white/70">{service.text}</p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#b388ff]">
                      {service.tags}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROOF ================= */}
      <section className="relative border-y border-[#8e51ff]/25 bg-[#100a1b]/80 px-5 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1500px] gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} data-reveal>
              <p className="text-6xl font-black tracking-tight lg:text-7xl">
                <span data-counter={item.value}>{item.value}</span>
                <span className="text-[#8e51ff]">{item.suffix}</span>
              </p>
              <p className="mt-3 max-w-[220px] text-sm leading-relaxed text-white/65">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="relative px-5 py-28 sm:px-10 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel index="03" title="Kind Words" />
          <div className="mt-16 space-y-24 lg:space-y-32">
            {testimonials.map((t) => (
              <figure key={t.name} className="max-w-5xl">
                <blockquote
                  data-quote
                  className="text-3xl font-bold leading-snug tracking-tight sm:text-5xl lg:text-6xl"
                >
                  {t.quote.split(" ").map((word, i) => (
                    <span key={i} data-word>
                      {word}{" "}
                    </span>
                  ))}
                </blockquote>
                <figcaption data-reveal className="mt-8 flex items-center gap-4">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full border-2 border-[#8e51ff]/60 object-cover"
                  />
                  <span>
                    <span className="block font-bold">{t.name}</span>
                    <span className="block text-sm text-[#b388ff]">{t.title}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT FINALE ================= */}
      <section data-finale className="relative overflow-hidden px-5 pb-32 pt-28 text-center sm:px-10 lg:px-16 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/25 blur-[140px]"
        />
        <div className="relative mx-auto max-w-[1500px]">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.35em] text-[#b388ff]">
            04 - Have a role or a product in mind?
          </p>
          <h2 className="mt-8 text-[14vw] font-black uppercase leading-[0.92] tracking-tight lg:text-[10rem]">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-finale-line className="block">Let&apos;s Build</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-finale-line className="text-outline-purple block">Something Live</span>
            </span>
          </h2>

          <div data-reveal className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              data-magnetic
              href={socialLinks.email}
              className="inline-flex items-center gap-2 rounded-full bg-[#8e51ff] px-9 py-4 text-sm font-bold uppercase tracking-widest shadow-[0_0_40px_#8e51ff66] transition-colors hover:bg-[#7c3aed]"
            >
              <IconMail className="h-4 w-4" />
              israrahmadtech@gmail.com
            </a>
            <Link
              data-magnetic
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-9 py-4 text-sm font-bold uppercase tracking-widest transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]"
            >
              Contact Page
              <IconArrowUpRight className="h-4 w-4 text-[#8e51ff]" />
            </Link>
          </div>

          <div data-reveal className="mt-12 flex items-center justify-center gap-4">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]"
            >
              <IconBrandLinkedin className="h-5 w-5" />
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]"
            >
              <IconBrandGithub className="h-5 w-5" />
            </a>
          </div>

          <p data-reveal className="mt-14 text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
            Available immediately - Can work US hours - Open to relocation
          </p>
        </div>
      </section>
    </div>
  );
}
