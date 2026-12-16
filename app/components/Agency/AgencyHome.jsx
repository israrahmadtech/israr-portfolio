"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { socialLinks } from "../../data/portfolio";

/*
  Pinned scrollytelling stage homepage - v4 continuous-motion pass.
  GSAP ScrollTrigger + CSS 3D + 2D canvas only, no Three.js / WebGL.
  Lenis provides inertia scrolling, synced to ScrollTrigger.

  Dead-scroll rule (the v4 fix): every pinned timeline is short,
  has NO holds or empty padding, and every tween overlaps its
  neighbours so something visibly moves on every scroll increment.
  No stage ever ends blank: each stage's final frame is a complete
  composition that scrolls away naturally into the next stage.
  Initial hidden states are set by GSAP, never CSS, so content
  stays readable without JS; prefers-reduced-motion disables the
  stage show.
*/

const SCRUB = 0.35;

const ringCards = [
  { index: "01", category: "Live Product - SaaS", title: "CetCars", meta: "Car rental platform, Admin + Super Admin, contract PDFs", href: "https://cetcars.com", domain: "cetcars.com", glow: "from-[#8e51ff] via-[#5e0ec0] to-[#1a112a]" },
  { index: "02", category: "Live Product - Wellness", title: "Penitans", meta: "React + TypeScript platform, 100+ bugs fixed", href: "https://penitans.com", domain: "penitans.com", glow: "from-[#b388ff] via-[#8e51ff] to-[#2b1d46]" },
  { index: "03", category: "Live Product - Marketplace", title: "Local Caregiver", meta: "Complete UI redesign, React + Vite + TypeScript", href: "https://localcaregiver.net", domain: "localcaregiver.net", glow: "from-[#7c3aed] via-[#4c1d95] to-[#100a1b]" },
  { index: "04", category: "Core Stack", title: "React", meta: "Component architecture, hooks, performance", glow: "from-[#5e0ec0] via-[#342357] to-[#100a1b]" },
  { index: "05", category: "Core Stack", title: "Next.js", meta: "App Router, SSR, production delivery", glow: "from-[#8e51ff] via-[#2b1d46] to-[#0a0611]" },
  { index: "06", category: "Core Stack", title: "TypeScript", meta: "Typed, maintainable frontend codebases", glow: "from-[#b388ff] via-[#5e0ec0] to-[#1a112a]" },
  { index: "07", category: "Motion", title: "GSAP", meta: "Scroll storytelling without the lag", glow: "from-[#7c3aed] via-[#8e51ff] to-[#2b1d46]" },
  { index: "08", category: "Full Stack", title: "MERN", meta: "Node, Express, MongoDB, Socket.IO, Redis", glow: "from-[#5e0ec0] via-[#8e51ff] to-[#100a1b]" },
];

const projects = [
  {
    index: "01",
    title: "CetCars",
    kind: "Car Rental SaaS",
    outcome: "Built from scratch - bookings, Admin and Super Admin panels, contract PDFs, role-based access.",
    stack: ["React", "Supabase", "Tailwind CSS", "REST APIs"],
    href: "https://cetcars.com",
    domain: "cetcars.com",
    glow: "from-[#8e51ff] via-[#5e0ec0] to-[#1a112a]",
  },
  {
    index: "02",
    title: "Penitans",
    kind: "Spiritual & Wellness Platform",
    outcome: "Production React and TypeScript platform - 100+ frontend bugs fixed, polished end to end.",
    stack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    href: "https://penitans.com",
    domain: "penitans.com",
    glow: "from-[#b388ff] via-[#8e51ff] to-[#2b1d46]",
  },
  {
    index: "03",
    title: "Local Caregiver",
    kind: "Caregiver Marketplace",
    outcome: "Complete UI redesign - modern, fast, conversion-focused with React, Vite and TypeScript.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS v4"],
    href: "https://localcaregiver.net",
    domain: "localcaregiver.net",
    glow: "from-[#7c3aed] via-[#4c1d95] to-[#100a1b]",
  },
];

const personCards = [
  { index: "01", label: "Currently", title: "Apptex", text: "Frontend Developer at Apptex Software Solutions, shipping client products." },
  { index: "02", label: "Experience", title: "3+ Years", text: "Building React and Next.js apps since 2023 - SaaS, dashboards, marketplaces." },
  { index: "03", label: "Certified", title: "SMIT", text: "17-month Web & Mobile program certified. BS Software Engineering in progress, 2029." },
];

const practices = [
  {
    index: "01",
    title: "Frontend",
    text: "React and Next.js interfaces that feel fast, look sharp and hold up in production.",
    tags: "React - Next.js - TypeScript - Tailwind",
    chips: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    index: "02",
    title: "Motion",
    text: "Scroll-based GSAP storytelling and micro-interactions - presentation that sells, without lag.",
    tags: "GSAP - ScrollTrigger - Lenis - Canvas",
    chips: ["GSAP", "ScrollTrigger", "Lenis", "Canvas"],
  },
  {
    index: "03",
    title: "Full Stack",
    text: "Complete product flows with Node, Express and MongoDB - auth, APIs, real-time features.",
    tags: "Node - Express - MongoDB - Socket.IO",
    chips: ["Node.js", "Express", "MongoDB", "JWT"],
  },
];

function MonoLabel({ children, className = "" }) {
  return (
    <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a7ff] ${className}`}>
      {children}
    </p>
  );
}

export default function AgencyHome() {
  const rootRef = useRef(null);
  const ringStateRef = useRef({ scroll: 0, extra: 0 });
  const ringApplyRef = useRef(null);
  const practiceTriggerRef = useRef(null);
  const lenisRef = useRef(null);

  const rotateRing = (dir) => {
    const state = ringStateRef.current;
    gsap.to(state, {
      extra: state.extra + dir * -45,
      duration: 0.9,
      ease: "power3.inOut",
      overwrite: "auto",
      onUpdate: () => ringApplyRef.current && ringApplyRef.current(),
    });
  };

  const goPractice = (i) => {
    const trigger = practiceTriggerRef.current;
    if (!trigger) return;
    const pos = trigger.start + ((i + 0.5) / 3) * (trigger.end - trigger.start);
    if (lenisRef.current) lenisRef.current.scrollTo(pos, { duration: 1.2 });
    else window.scrollTo({ top: pos, behavior: "smooth" });
  };

  const liquidMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const backToTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return undefined;
    const q = (sel) => root.querySelector(sel);
    const qa = (sel) => gsap.utils.toArray(root.querySelectorAll(sel));
    const cleanups = [];

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const preloader = q("[data-preloader]");
    if (reduced) {
      if (preloader) preloader.style.display = "none";
      return undefined;
    }

    /* ---------- Lenis inertia scrolling, synced to ScrollTrigger ---------- */
    if (window.matchMedia("(pointer: fine)").matches) {
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      const anchorClick = (e) => {
        const anchor = e.target.closest('a[href^="#"], a[href^="/#"]');
        if (!anchor) return;
        const id = anchor.getAttribute("href").split("#")[1];
        const target = id && document.getElementById(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { duration: 1.4 });
        }
      };
      document.addEventListener("click", anchorClick);
      cleanups.push(() => {
        document.removeEventListener("click", anchorClick);
        gsap.ticker.remove(raf);
        lenis.destroy();
        lenisRef.current = null;
      });
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* ---------- short preloader. Hero initial states are SET
         immediately (below) so the curtain never reveals sliced
         mid-animation text; intro starts as the curtain lifts. --- */
      let introDelay = 0;
      if (preloader) {
        let seen = false;
        try {
          seen = window.sessionStorage.getItem("agency-preloader-seen") === "1";
          window.sessionStorage.setItem("agency-preloader-seen", "1");
        } catch {
          seen = false;
        }
        if (seen) {
          gsap.set(preloader, { display: "none" });
        } else {
          introDelay = 0.95;
          const counterEl = preloader.querySelector("[data-preloader-count]");
          const barEl = preloader.querySelector("[data-preloader-bar]");
          const state = { value: 0 };
          gsap.to(state, {
            value: 100,
            duration: 0.8,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterEl) counterEl.textContent = String(Math.round(state.value)).padStart(3, "0");
              if (barEl) barEl.style.transform = `scaleX(${state.value / 100})`;
            },
          });
          gsap.to(preloader, {
            yPercent: -100,
            duration: 0.55,
            ease: "power4.inOut",
            delay: 0.85,
            onComplete: () => gsap.set(preloader, { display: "none" }),
          });
          preloader.addEventListener("click", () => {
            gsap.killTweensOf(preloader);
            gsap.to(preloader, {
              yPercent: -100,
              duration: 0.4,
              ease: "power3.inOut",
              onComplete: () => gsap.set(preloader, { display: "none" }),
            });
          });
        }
      }

      /* ---------- HERO STAGE: 3D ring, pinned, gentle dolly ---------- */
      const ringState = ringStateRef.current;
      const heroCounter = q("[data-hero-counter]");
      const heroTitle = q("[data-hero-card-title]");
      const heroCategory = q("[data-hero-card-category]");
      let heroIndex = -1;
      const updateHeroMeta = () => {
        const total = ringState.scroll + ringState.extra;
        const idx = ((Math.round(-total / 45) % 8) + 8) % 8;
        if (idx === heroIndex) return;
        heroIndex = idx;
        const card = ringCards[idx];
        if (heroCounter) heroCounter.textContent = `${card.index} / 08`;
        if (heroTitle) heroTitle.textContent = card.title;
        if (heroCategory) heroCategory.textContent = card.category;
        gsap.fromTo([heroTitle, heroCategory], { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out", overwrite: true });
      };
      const applyRing = () => {
        gsap.set("[data-ring]", { rotationY: ringState.scroll + ringState.extra });
        updateHeroMeta();
      };
      ringApplyRef.current = applyRing;
      applyRing();

      gsap.set("[data-hero-line]", { yPercent: 115 });
      gsap.set("[data-hero-fade]", { y: 24, autoAlpha: 0 });
      gsap.set("[data-ring-scene]", { autoAlpha: 0, scale: 0.9 });
      gsap.timeline({ defaults: { ease: "power4.out" }, delay: introDelay })
        .to("[data-hero-line]", { yPercent: 0, duration: 1, stagger: 0.1 }, 0)
        .to("[data-hero-fade]", { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.08 }, 0.35)
        .to("[data-ring-scene]", { autoAlpha: 1, scale: 1, duration: 1.1, ease: "power3.out" }, 0.2);

      /* Pin budget +=100%. Ring rotates -180deg (one card per
         0.25-viewport step), gentle camera, headline stays. */
      gsap.timeline({
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: SCRUB,
          anticipatePin: 1,
        },
      })
        .to(ringState, { scroll: -180, ease: "none", duration: 1, onUpdate: applyRing }, 0)
        .fromTo("[data-hero-bgtype]", { xPercent: 3, autoAlpha: 1 }, { xPercent: -3, autoAlpha: 0.35, ease: "none", duration: 1 }, 0)
        .to("[data-hero-camera]", { scale: 1.07, y: 12, ease: "power1.inOut", duration: 0.55 }, 0.45)
        .to("[data-hero-ui-top]", { y: -14, autoAlpha: 0.85, ease: "none", duration: 0.3 }, 0.7)
        .to("[data-hero-ui-bottom]", { y: -20, autoAlpha: 0, ease: "none", duration: 0.22 }, 0.78);

      /* ---------- PARTICLE TEXT: BEHIND THE CODE ---------- */
      const canvas = q("[data-particle-canvas]");
      if (canvas) {
        const ctx2d = canvas.getContext("2d");
        const progress = { p: 0 };
        let particles = [];
        let cw = 0;
        let ch = 0;
        const smooth = (a, b, x) => {
          const t = gsap.utils.clamp(0, 1, (x - a) / (b - a));
          return t * t * (3 - 2 * t);
        };
        const buildParticles = () => {
          const rect = canvas.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          cw = Math.max(320, Math.floor(rect.width));
          ch = Math.max(320, Math.floor(rect.height));
          canvas.width = cw * dpr;
          canvas.height = ch * dpr;
          ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
          const off = document.createElement("canvas");
          off.width = 1100;
          off.height = 460;
          const octx = off.getContext("2d");
          octx.fillStyle = "#fff";
          octx.textAlign = "center";
          octx.font = "900 190px Arial, sans-serif";
          octx.fillText("BEHIND", 550, 185);
          octx.fillText("THE CODE", 550, 395);
          const data = octx.getImageData(0, 0, off.width, off.height).data;
          const points = [];
          const step = 5;
          for (let y = 0; y < off.height; y += step) {
            for (let x = 0; x < off.width; x += step) {
              if (data[(y * off.width + x) * 4 + 3] > 128) points.push([x, y]);
            }
          }
          const cap = window.innerWidth < 768 ? 900 : 2600;
          const stride = Math.max(1, Math.ceil(points.length / cap));
          const scale = Math.min((cw * 0.9) / off.width, (ch * 0.66) / off.height);
          const ox = (cw - off.width * scale) / 2;
          const oy = (ch - off.height * scale) / 2 - ch * 0.03;
          particles = [];
          for (let i = 0; i < points.length; i += stride) {
            const [px, py] = points[i];
            particles.push({
              tx: ox + px * scale,
              ty: oy + py * scale,
              sx: ox + px * scale + (Math.random() - 0.5) * cw * 0.55,
              sy: oy + py * scale + (Math.random() - 0.5) * ch * 0.55,
              ex: ox + px * scale + (Math.random() - 0.5) * cw * 0.4,
              ey: oy + py * scale + (Math.random() - 0.5) * ch * 0.4,
              r: 2 + Math.random() * 1.7,
              color: Math.random() > 0.25 ? "rgba(216,180,254," : "rgba(255,255,255,",
            });
          }
        };
        const drawParticles = () => {
          const p = progress.p;
          /* coalesce across most of the stage, scatter overlaps the
             solid heading crossfade - movement at every increment */
          const coalesce = Math.pow(smooth(0, 0.62, p), 0.75);
          const scatter = smooth(0.66, 1, p);
          ctx2d.clearRect(0, 0, cw, ch);
          for (const pt of particles) {
            let x = pt.sx + (pt.tx - pt.sx) * coalesce;
            let y = pt.sy + (pt.ty - pt.sy) * coalesce;
            x += (pt.ex - x) * scatter;
            y += (pt.ey - y) * scatter;
            const alpha = (0.75 + coalesce * 0.25) * (1 - scatter * 0.7);
            ctx2d.fillStyle = `${pt.color}${alpha.toFixed(3)})`;
            ctx2d.beginPath();
            ctx2d.arc(x, y, pt.r, 0, Math.PI * 2);
            ctx2d.fill();
          }
        };
        buildParticles();
        drawParticles();
        let resizeTimer;
        const onResize = () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            buildParticles();
            drawParticles();
          }, 200);
        };
        window.addEventListener("resize", onResize);
        cleanups.push(() => window.removeEventListener("resize", onResize));

        gsap.set("[data-particle-heading]", { autoAlpha: 0, scale: 0.96 });
        gsap.timeline({
          scrollTrigger: {
            trigger: "[data-particle-stage]",
            start: "top top",
            end: "+=90%",
            pin: true,
            scrub: SCRUB,
            anticipatePin: 1,
          },
        })
          .to(progress, { p: 1, ease: "none", duration: 1, onUpdate: drawParticles }, 0)
          .fromTo("[data-particle-glow]", { xPercent: -18 }, { xPercent: 18, ease: "none", duration: 1 }, 0)
          .to("[data-particle-heading]", { autoAlpha: 1, scale: 1, ease: "none", duration: 0.3 }, 0.56)
          .to(canvas, { autoAlpha: 0.55, ease: "none", duration: 0.34 }, 0.66)
          .fromTo("[data-particle-caption]", { y: 26 }, { y: -18, ease: "none", duration: 1 }, 0);
      }

      /* ---------- PERSON STAGE with integrated purple wipe ----------
         One pin instead of two: the wipe panel covers the stage at
         entry and clips away while the portrait is already
         revealing underneath. No separate wipe viewport. */
      gsap.timeline({
        scrollTrigger: {
          trigger: "[data-person]",
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: SCRUB,
          anticipatePin: 1,
        },
      })
        .fromTo("[data-wipe-panel]", { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", ease: "none", duration: 0.18 }, 0)
        .fromTo("[data-wipe-title]", { yPercent: 0, autoAlpha: 1 }, { yPercent: -34, autoAlpha: 0, ease: "none", duration: 0.16 }, 0.02)
        .fromTo("[data-person-portrait]", { clipPath: "inset(0% 27% 0% 27% round 999px 999px 28px 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)", ease: "none", duration: 0.36 }, 0)
        .fromTo("[data-person-img]", { scale: 1.18 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .fromTo("[data-person-copy]", { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "none", duration: 0.3 }, 0.16)
        .to("[data-person-copy]", { y: -16, ease: "none", duration: 0.4 }, 0.6)
        .fromTo(
          "[data-person-card]",
          { rotationY: (i) => (i === 1 ? 62 : i === 0 ? 52 : -52), y: 90, autoAlpha: 0, transformPerspective: 1200 },
          { rotationY: 0, y: 0, rotationZ: (i) => (i === 0 ? -2 : i === 2 ? 2 : 0), autoAlpha: 1, ease: "none", stagger: 0.05, duration: 0.32 },
          0.4
        )
        .to("[data-person-card]", { y: -34, rotationZ: (i) => (i === 0 ? -4 : i === 2 ? 4 : 0), scale: 1.03, ease: "none", duration: 0.28 }, 0.72)
        .fromTo("[data-person-glow]", { xPercent: 14 }, { xPercent: -14, ease: "none", duration: 1 }, 0);

      /* ---------- PRACTICE / ORBIT STAGE ---------- */
      const practicePanels = qa("[data-practice-panel]");
      const practiceTabs = qa("[data-practice-tab]");
      const chipSets = qa("[data-orbit-set]");
      gsap.set(practicePanels.slice(1), { autoAlpha: 0, y: 36, scale: 0.97 });
      gsap.set(chipSets.slice(1), { autoAlpha: 0, scale: 0.7 });
      /* chips counter-rotate by their own base angle plus the orbit
         rotation, so chip text is upright at every scroll position */
      qa("[data-orbit-chip-inner]").forEach((chip) => {
        gsap.set(chip, { xPercent: -50, yPercent: -50, rotation: -Number(chip.dataset.angle || 0) });
      });
      let practiceIndex = -1;
      const practiceTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-practice]",
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: SCRUB,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = self.progress > 0.67 ? 2 : self.progress > 0.34 ? 1 : 0;
            if (idx === practiceIndex) return;
            practiceIndex = idx;
            practiceTabs.forEach((tab, i) => tab.classList.toggle("practice-tab-active", i === idx));
          },
        },
      });
      practiceTriggerRef.current = practiceTl.scrollTrigger;
      practiceTl
        .to("[data-orbit]", { rotation: 270, ease: "none", duration: 1 }, 0)
        .to("[data-orbit-chip-inner]", { rotation: "-=270", ease: "none", duration: 1 }, 0)
        .fromTo("[data-practice-glow]", { xPercent: -16 }, { xPercent: 16, ease: "none", duration: 1 }, 0)
        .fromTo(practicePanels[0], { y: 26, scale: 0.94 }, { y: -12, scale: 1.04, ease: "none", duration: 0.24 }, 0)
        .to(practicePanels[0], { autoAlpha: 0, y: -48, scale: 0.96, ease: "none", duration: 0.1 }, 0.24)
        .to(chipSets[0], { autoAlpha: 0, scale: 0.82, ease: "none", duration: 0.1 }, 0.24)
        .to(practicePanels[1], { autoAlpha: 1, y: 0, scale: 1, ease: "none", duration: 0.1 }, 0.34)
        .to(chipSets[1], { autoAlpha: 1, scale: 1, ease: "none", duration: 0.1 }, 0.34)
        .to(practicePanels[1], { y: -14, scale: 1.04, ease: "none", duration: 0.13 }, 0.44)
        .to(practicePanels[1], { autoAlpha: 0, y: -48, scale: 0.96, ease: "none", duration: 0.1 }, 0.57)
        .to(chipSets[1], { autoAlpha: 0, scale: 0.82, ease: "none", duration: 0.1 }, 0.57)
        .to(practicePanels[2], { autoAlpha: 1, y: 0, scale: 1, ease: "none", duration: 0.1 }, 0.67)
        .to(chipSets[2], { autoAlpha: 1, scale: 1, ease: "none", duration: 0.1 }, 0.67)
        .to(practicePanels[2], { scale: 1.09, y: -18, ease: "none", duration: 0.23 }, 0.77);

      /* ---------- SELECTED WORK CORRIDOR (desktop) ----------
         Equal-scale in-place cards, see renderCorridor below. */
      mm.add("(min-width: 1024px)", () => {
        const corridorCards = qa("[data-corridor-card]");
        const workCounter = q("[data-work-counter]");
        const workTitle = q("[data-work-title]");
        const workCategory = q("[data-work-category]");
        /* Equal-scale in-place corridor (v6): the old perspective
           ramp never moved card depth, so projects 2-3 stayed
           miniature. Now phase t runs 0 -> 2 across the pin and
           card i is centred at t = i at scale exactly 1.0, full
           opacity, clickable. Cards crossfade only in the
           |d| 0.32-0.5 band with a large side offset + rotationY,
           and are fully invisible outside it: no ghost overlap,
           all three present at identical readable size. */
        const phase = { t: 0 };
        let workIndex = -1;
        const renderCorridor = () => {
          corridorCards.forEach((card, i) => {
            const d = phase.t - i; // 0 when this card is centred
            const ad = Math.abs(d);
            const fade = gsap.utils.clamp(0, 1, (0.5 - ad) / 0.18);
            const drift = gsap.utils.clamp(-1, 1, d / 0.5);
            gsap.set(card, {
              xPercent: -50 - drift * 34,
              yPercent: -50 + drift * drift * 4,
              scale: 1 - Math.min(ad, 0.5) * 0.16,
              rotationY: drift * 16,
              autoAlpha: fade,
              transformPerspective: 1400,
            });
            card.style.pointerEvents = ad < 0.3 ? "auto" : "none";
            card.style.zIndex = String(20 - Math.round(ad * 10));
            card.style.visibility = fade <= 0 ? "hidden" : "visible";
          });
          const idx = gsap.utils.clamp(0, 2, Math.round(phase.t));
          if (idx !== workIndex) {
            workIndex = idx;
            const project = projects[idx];
            if (workCounter) workCounter.textContent = `${project.index} / 03`;
            if (workTitle) workTitle.textContent = project.title;
            if (workCategory) workCategory.textContent = project.kind;
            gsap.fromTo([workTitle, workCategory], { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out", overwrite: true });
          }
        };
        renderCorridor();
        gsap.timeline({
          scrollTrigger: {
            trigger: "[data-corridor]",
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: SCRUB,
            anticipatePin: 1,
          },
        })
          .to(phase, { t: 2, ease: "none", duration: 1, onUpdate: renderCorridor }, 0)
          .fromTo("[data-corridor-heading]", { xPercent: 5, y: 10, autoAlpha: 1 }, { xPercent: -5, y: -14, autoAlpha: 0.4, ease: "none", duration: 1 }, 0)
          .fromTo("[data-corridor-glow]", { xPercent: -22, yPercent: -8 }, { xPercent: 22, yPercent: 8, ease: "none", duration: 1 }, 0)
          .fromTo("[data-corridor-meta]", { y: 16 }, { y: -10, ease: "none", duration: 1 }, 0);
      });

      /* mobile work: stacked scrub panels, continuous parallax */
      mm.add("(max-width: 1023px)", () => {
        qa("[data-mobile-panel]").forEach((panel) => {
          gsap.fromTo(
            panel,
            { y: 80, autoAlpha: 0.35, scale: 0.95 },
            {
              y: -20,
              autoAlpha: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: "top 25%", scrub: SCRUB },
            }
          );
        });
      });

      /* ---------- FINALE ---------- */
      gsap.set("[data-finale-line]", { yPercent: 115 });
      gsap.to("[data-finale-line]", {
        yPercent: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: { trigger: "[data-finale]", start: "top 78%" },
      });
      qa("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
        });
      });

      /* ---------- progress bar: created LAST, refreshPriority -1
         so it refreshes after every pin spacer exists; end is the
         true max scroll including spacers. Creating it first was
         the v4 bug: it measured the unpinned page height and hit
         100% halfway through. ---------- */
      gsap.fromTo(
        "[data-progress]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: () => ScrollTrigger.maxScroll(window),
            scrub: 0.15,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        }
      );
      ScrollTrigger.refresh();

      /* magnetic buttons, fine pointers only */
      mm.add("(pointer: fine)", () => {
        qa("[data-magnetic]").forEach((btn) => {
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
          cleanups.push(() => {
            btn.removeEventListener("mousemove", move);
            btn.removeEventListener("mouseleave", leave);
          });
        });
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-x-clip bg-[#0a0611] text-white">
      {/* scroll progress */}
      <div data-progress className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#8e51ff] to-[#c9a7ff]" />

      {/* short preloader: CSS auto-hides even without JS, click skips */}
      <div data-preloader className="agency-preloader fixed inset-0 z-[80] flex cursor-pointer flex-col justify-between bg-[#0a0611] px-5 py-8 sm:px-10 lg:px-16" aria-hidden>
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.35em] text-white/70">
          <span>Israr Ahmad - Portfolio</span>
          <span className="hidden sm:block">Frontend - React - Next.js</span>
          <span>Click to skip</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#c9a7ff]">Loading live products</p>
            <p className="mt-2 text-[20vw] font-black leading-none tracking-tight sm:text-[14vw] lg:text-[9rem]">
              <span data-preloader-count>000</span>
              <span className="text-[#8e51ff]">%</span>
            </p>
          </div>
          <p className="hidden pb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-white/60 md:block">
            CetCars / Penitans / Local Caregiver
          </p>
        </div>
        <div className="h-[3px] w-full overflow-hidden bg-white/10">
          <div data-preloader-bar className="h-full w-full origin-left scale-x-0 bg-[#8e51ff]" />
        </div>
      </div>

      {/* ================= HERO STAGE: 3D RING =================
          Whole composition fits 100svh at rest: title, ring,
          counter, prev/next and scroll cue all visible. */}
      <section id="hero" data-hero className="relative flex h-[100svh] flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/20 blur-[150px]" />
        <h1 aria-hidden data-hero-bgtype className="pointer-events-none absolute inset-x-0 top-[34%] z-0 whitespace-nowrap text-center text-[12vw] font-black uppercase leading-none tracking-tight text-white/[0.12]">
          Frontend
        </h1>

        <div data-hero-ui-top className="relative z-20 px-5 pt-24 sm:px-10 lg:px-16">
          <p data-hero-fade className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[#c9a7ff]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8e51ff] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c9a7ff]" />
            </span>
            Israr Ahmad - Peshawar - Available immediately
          </p>
          <div className="mt-3 text-[11vw] font-black uppercase leading-[0.92] tracking-tight sm:text-[7vw] lg:text-[3.6rem]">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-hero-line className="block">Frontend</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-hero-line className="text-outline-purple block">Developer</span>
            </span>
          </div>
          <p data-hero-fade className="mt-2 max-w-[430px] text-sm leading-relaxed text-white/90">
            3+ years building production React and Next.js apps. Scroll - the ring is the portfolio.
          </p>
        </div>

        {/* ring scene */}
        <div data-ring-scene className="ring-scene relative z-10 flex h-[290px] shrink-0 items-center justify-center sm:h-[310px]">
          <div data-hero-camera className="preserve-3d relative">
            <div data-ring className="preserve-3d relative h-[235px] w-[175px] sm:h-[250px] sm:w-[190px]">
              {ringCards.map((card, i) => (
                <article
                  key={card.title}
                  className="ring-card absolute inset-0 overflow-hidden rounded-[1.6rem] border border-[#8e51ff]/50 bg-[#100a1b]"
                  style={{ "--i": i }}
                >
                  <div className={`flex h-full flex-col justify-between bg-gradient-to-br ${card.glow} p-5`}>
                    <div className="relative z-10 flex items-center justify-between gap-3 whitespace-nowrap font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/95">
                      <span className="shrink-0">{card.index} / 08</span>
                      <span className="truncate text-right">{card.domain || "Stack"}</span>
                    </div>
                    <p aria-hidden className="pointer-events-none absolute right-1 top-12 z-0 text-6xl font-black leading-none text-white/10">{card.index}</p>
                    <div className="relative z-10">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#e6d5ff]">{card.category}</p>
                      <h2 className="mt-1.5 text-[1.45rem] font-black uppercase leading-[0.95] tracking-tight">{card.title}</h2>
                      <p className="mt-1.5 text-[12px] leading-snug text-white/90">{card.meta}</p>
                      {card.href && (
                        <a href={card.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-white underline decoration-[#c9a7ff] underline-offset-4">
                          Visit live <IconArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* hero bottom furniture - inside the viewport at rest */}
        <div data-hero-ui-bottom className="relative z-20 flex items-end justify-between gap-6 px-5 pb-5 sm:px-10 lg:px-16">
          <div>
            <p data-hero-card-category className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#d8b4fe]">Live Product - SaaS</p>
            <p data-hero-card-title className="mt-1 text-3xl font-black uppercase tracking-tight text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.8)]">CetCars</p>
            <p className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/65">
              Scroll to rotate <IconArrowDown className="h-3.5 w-3.5 animate-bounce text-[#c9a7ff]" />
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span data-hero-counter className="font-mono text-sm tracking-[0.3em] text-white/80">01 / 08</span>
            <button type="button" aria-label="Previous card" onClick={() => rotateRing(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
              <IconArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next card" onClick={() => rotateRing(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
              <IconArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= PARTICLE TEXT STAGE ================= */}
      <section data-particle-stage className="relative flex h-[100svh] items-center justify-center overflow-hidden">
        <div aria-hidden data-particle-glow className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/18 blur-[140px]" />
        <canvas data-particle-canvas className="absolute inset-0 h-full w-full" aria-hidden />
        <MonoLabel className="absolute left-5 top-28 z-10 sm:left-10 lg:left-16">01 - The Story</MonoLabel>
        <div className="relative z-10 px-5 text-center">
          <h2 data-particle-heading className="text-[13vw] font-black uppercase leading-[0.92] tracking-tight lg:text-[9rem]">
            Behind
            <br />
            <span className="text-outline-purple">The Code</span>
          </h2>
        </div>
        <p data-particle-caption className="absolute inset-x-0 bottom-10 z-10 mx-auto max-w-md px-5 text-center text-white/85">
          Real products, real users - built, shipped and running in production.
        </p>
      </section>

      {/* ================= PERSON STAGE + PURPLE WIPE ================= */}
      <section id="about" data-person className="relative flex h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-24 sm:px-10 lg:px-16">
        <div aria-hidden data-person-glow className="pointer-events-none absolute left-1/3 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/18 blur-[140px]" />
        <div className="relative z-10 flex items-center justify-between">
          <MonoLabel>02 - The Person</MonoLabel>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.35em] text-white/65 sm:block">Peshawar, Pakistan</span>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-6 lg:grid-cols-[340px_1fr] lg:gap-14">
          {/* portrait - head-safe crop, fits with the fan */}
          <div className="mx-auto w-full max-w-[230px] sm:max-w-[260px] lg:max-w-[340px]">
            <div data-person-portrait className="relative aspect-[3/4] max-h-[56svh] w-full overflow-hidden rounded-t-[999px] rounded-b-3xl border border-[#8e51ff]/45 bg-gradient-to-b from-[#2b1d46] to-[#100a1b]">
              <Image data-person-img src="/israr7.png" alt="Israr Ahmad, Frontend Developer" fill sizes="(max-width: 1024px) 60vw, 360px" className="h-full w-full object-cover object-[center_15%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0611]/60 via-transparent to-transparent" />
            </div>
          </div>

          <div>
            <div data-person-copy className="text-center lg:text-left">
              <h2 className="whitespace-nowrap text-[11vw] font-black uppercase leading-none tracking-tight sm:text-6xl lg:text-7xl">
                Israr <span className="text-outline-purple">Ahmad</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/90 lg:mx-0">
                Frontend Developer currently at Apptex, building live SaaS, wellness and marketplace
                products with React, Next.js and TypeScript - and the MERN stack behind them.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 items-stretch gap-3 [perspective:1200px] sm:gap-4">
              {personCards.map((card) => (
                <article key={card.title} data-person-card className="h-full rounded-3xl border border-[#8e51ff]/50 bg-gradient-to-b from-[#2b1d46] to-[#1a112a] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] will-change-transform sm:p-7">
                  <p className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-[#c9a7ff] sm:text-[10px]">
                    <span>{card.index} / 03</span>
                    <span className="hidden sm:inline">{card.label}</span>
                  </p>
                  <h3 className="mt-3 text-xl font-black uppercase tracking-tight sm:text-3xl">{card.title}</h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-white/85 sm:block">{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* purple wipe panel: covers stage at entry, clips away
            while the portrait reveals underneath */}
        <div data-wipe-panel aria-hidden className="absolute inset-0 z-30 bg-gradient-to-br from-[#a06bff] via-[#8e51ff] to-[#5e0ec0]">
          <div className="flex h-full flex-col justify-between px-5 pb-10 pt-24 sm:px-10 lg:px-16">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-white/90">02 - The Person</p>
            <div data-wipe-title className="grid items-end gap-6 lg:grid-cols-2">
              <h2 className="text-[14vw] font-black uppercase leading-[0.9] tracking-tight lg:text-[9rem]">
                Meet
                <br />
                Israr
              </h2>
              <p className="max-w-md pb-3 text-lg leading-relaxed text-white/90 lg:justify-self-end">
                The developer behind CetCars, Penitans and Local Caregiver -
                three live products, one scroll away from the person who shipped them.
              </p>
            </div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-white/90">Keep scrolling</p>
          </div>
        </div>
      </section>

      {/* ================= PRACTICE / ORBIT STAGE ================= */}
      <section id="services" data-practice className="relative flex h-[100svh] flex-col overflow-hidden px-5 pb-5 pt-24 sm:px-10 lg:px-16">
        <div aria-hidden data-practice-glow className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/18 blur-[140px]" />
        <div className="relative z-20 flex items-center justify-between">
          <MonoLabel>03 - Practice</MonoLabel>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.35em] text-white/65 sm:block">What I Do</span>
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center">
          {/* orbit ring + per-tab satellite chips, diameter fits
              the viewport height with header/tab safe zones */}
          <div aria-hidden className="orbit-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8e51ff]/30" />
          <div data-orbit aria-hidden className="orbit-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {practices.map((practice, setIndex) => (
              <div key={practice.title} data-orbit-set className="absolute inset-0">
                {practice.chips.map((name, i) => {
                  const angle = 45 + i * 90;
                  return (
                    <span
                      key={name}
                      className="absolute left-1/2 top-1/2"
                      style={{ transform: `rotate(${angle}deg) translateY(calc(var(--orbit-r) * -1))` }}
                    >
                      <span
                        data-orbit-chip-inner
                        data-angle={angle}
                        className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#8e51ff]/60 bg-[#1a112a] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#e6d5ff]"
                      >
                        {name}
                      </span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>

          {/* central crossfading panel */}
          <div className="relative h-[300px] w-full max-w-lg text-center">
            {practices.map((practice) => (
              <article key={practice.title} data-practice-panel className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#c9a7ff]">{practice.index} / 03</p>
                <h2 className="mt-4 text-5xl font-black uppercase leading-none tracking-tight sm:text-6xl lg:text-7xl">{practice.title}</h2>
                <p className="mt-5 max-w-md px-4 leading-relaxed text-white/90">{practice.text}</p>
                <p className="mx-auto mt-6 max-w-sm font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d8b4fe]">{practice.tags}</p>
              </article>
            ))}
          </div>
        </div>

        {/* bottom tab strip */}
        <div className="relative z-20 mx-auto flex w-full max-w-3xl bg-[#0a0611]/85 backdrop-blur items-stretch justify-center gap-2">
          {practices.map((practice, i) => (
            <button
              key={practice.title}
              type="button"
              data-practice-tab
              onClick={() => goPractice(i)}
              className={`flex-1 border-t-2 border-white/20 px-3 py-3 text-left font-mono text-[11px] uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-white ${i === 0 ? "practice-tab-active" : ""}`}
            >
              {practice.index} - {practice.title}
            </button>
          ))}
        </div>
      </section>

      {/* ================= WORK CORRIDOR (desktop) ================= */}
      <section id="work" data-corridor className="relative hidden h-[100svh] overflow-hidden lg:block">
        <div aria-hidden data-corridor-glow className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/20 blur-[140px]" />
        <div className="corridor-scene absolute inset-0">
          <div className="preserve-3d absolute inset-0">
            <h2 aria-hidden data-corridor-heading className="pointer-events-none absolute inset-x-0 top-[13%] z-0 whitespace-nowrap text-center text-[8vw] font-black uppercase leading-none tracking-tight text-white/[0.10]">
              Live Products
            </h2>
            {projects.map((project) => (
              <article
                key={project.title}
                data-corridor-card
                className="absolute left-1/2 top-1/2 z-10 w-[min(640px,52vw)] overflow-hidden rounded-[2rem] border border-[#8e51ff]/45 bg-[#100a1b] shadow-[0_40px_120px_rgba(0,0,0,0.6)] will-change-transform"
              >
                <div className={`bg-gradient-to-br ${project.glow} p-10`}>
                  <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/85">
                    <span>{project.index} / 03 - {project.kind}</span>
                    <span>{project.domain}</span>
                  </p>
                  <h3 className="mt-7 text-6xl font-black uppercase leading-none tracking-tight">{project.title}</h3>
                  <p className="mt-5 max-w-md leading-relaxed text-white/90">{project.outcome}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech} className="rounded-full border border-white/40 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <a href={project.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#2b1d46] transition-transform hover:scale-[1.03]">
                    Visit live site <IconArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="absolute left-16 top-28 z-20">
          <MonoLabel>04 - Selected Work</MonoLabel>
        </div>
        <div data-corridor-meta className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-16 pb-8">
          <div>
            <p data-work-category className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#c9a7ff]">Car Rental SaaS</p>
            <p data-work-title className="mt-1.5 text-4xl font-black uppercase tracking-tight">CetCars</p>
          </div>
          <div className="text-right">
            <p data-work-counter className="font-mono text-sm tracking-[0.3em] text-white/80">01 / 03</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/65">Scroll through the corridor</p>
          </div>
        </div>
      </section>

      {/* ================= WORK (mobile stacked) ================= */}
      <section className="relative px-5 py-24 sm:px-10 lg:hidden">
        <MonoLabel>04 - Selected Work</MonoLabel>
        <h2 className="mt-6 text-[13vw] font-black uppercase leading-none tracking-tight sm:text-7xl">
          Live <span className="text-outline-purple">Products</span>
        </h2>
        <div className="mt-12 space-y-8">
          {projects.map((project) => (
            <article key={project.title} data-mobile-panel className="overflow-hidden rounded-[2rem] border border-[#8e51ff]/40 bg-[#100a1b] will-change-transform">
              <div className={`bg-gradient-to-br ${project.glow} p-8`}>
                <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/85">
                  <span>{project.index} / 03</span>
                  <span>{project.domain}</span>
                </p>
                <h3 className="mt-7 text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl">{project.title}</h3>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#e6d5ff]">{project.kind}</p>
                <p className="mt-5 leading-relaxed text-white/90">{project.outcome}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-full border border-white/40 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
                      {tech}
                    </li>
                  ))}
                </ul>
                <a href={project.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#2b1d46]">
                  Visit live site <IconArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.25em] transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
            All Projects <IconArrowUpRight className="h-4 w-4 text-[#8e51ff]" />
          </Link>
        </div>
      </section>

      {/* ================= FINALE ================= */}
      <section id="contact" data-finale className="relative z-10 flex min-h-[94svh] bg-[#0a0611] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-28 text-center sm:px-10 lg:px-16">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/25 blur-[150px]" />
        <div className="relative">
          <MonoLabel>05 - Have a role or a product in mind?</MonoLabel>
          <h2 className="mt-7 text-[13vw] font-black uppercase leading-[0.92] tracking-tight lg:text-[9rem]">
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
              onMouseMove={liquidMove}
              className="liquid-cta inline-flex items-center gap-2 rounded-full px-10 py-5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-white"
            >
              <IconMail className="relative z-10 h-4 w-4" />
              <span className="relative z-10">israrahmadtech@gmail.com</span>
            </a>
            <Link data-magnetic href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-10 py-5 font-mono text-xs font-bold uppercase tracking-[0.25em] transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
              Contact Page <IconArrowUpRight className="h-4 w-4 text-[#8e51ff]" />
            </Link>
          </div>

          <div data-reveal className="mt-10 flex items-center justify-center gap-4">
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
              <IconBrandLinkedin className="h-5 w-5" />
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
              <IconBrandGithub className="h-5 w-5" />
            </a>
            <button type="button" onClick={backToTop} aria-label="Back to top" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#8e51ff] hover:text-[#c9a7ff]">
              <IconArrowUp className="h-5 w-5" />
            </button>
          </div>

          <p data-reveal className="mt-12 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-white/65">
            Available immediately - Can work US hours - Open to relocation
          </p>
        </div>
      </section>
    </div>
  );
}
