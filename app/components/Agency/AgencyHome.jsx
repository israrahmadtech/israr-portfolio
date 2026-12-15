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
  Pinned scrollytelling stage homepage.
  GSAP ScrollTrigger + CSS 3D + 2D canvas only - no Three.js / WebGL.
  Lenis provides inertia scrolling, synced to ScrollTrigger.
  Initial hidden states are set by GSAP, never CSS, so content stays
  readable without JS; prefers-reduced-motion disables the stage show.
*/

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
  { index: "01", title: "Frontend", text: "React and Next.js interfaces that feel fast, look sharp and hold up in production.", tags: "React - Next.js - TypeScript - Tailwind" },
  { index: "02", title: "Motion", text: "Scroll-based GSAP storytelling and micro-interactions - presentation that sells, without lag.", tags: "GSAP - ScrollTrigger - Lenis - Canvas" },
  { index: "03", title: "Full Stack", text: "Complete product flows with Node, Express and MongoDB - auth, APIs, real-time features.", tags: "Node - Express - MongoDB - Socket.IO" },
];

const satellites = ["React", "Next.js", "TypeScript", "GSAP", "Node.js", "MongoDB"];

function MonoLabel({ children, className = "" }) {
  return (
    <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[#b388ff] ${className}`}>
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
    if (lenisRef.current) lenisRef.current.scrollTo(pos, { duration: 1.4 });
    else window.scrollTo({ top: pos, behavior: "smooth" });
  };

  const liquidMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const backToTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 });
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
      const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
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
          lenis.scrollTo(target, { duration: 1.6 });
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

      /* ---------- persistent frame: progress + stage counter ---------- */
      gsap.fromTo(
        "[data-progress]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 } }
      );
      const stageCounter = q("[data-stage-counter]");
      qa("[data-stage]").forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive && stageCounter) stageCounter.textContent = section.dataset.stage;
          },
        });
      });

      /* ---------- short preloader, curtain reveal into hero ---------- */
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
          introDelay = 1.05;
          const counterEl = preloader.querySelector("[data-preloader-count]");
          const barEl = preloader.querySelector("[data-preloader-bar]");
          const state = { value: 0 };
          gsap.to(state, {
            value: 100,
            duration: 0.95,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterEl) counterEl.textContent = String(Math.round(state.value)).padStart(3, "0");
              if (barEl) barEl.style.transform = `scaleX(${state.value / 100})`;
            },
          });
          gsap.to(preloader, {
            yPercent: -100,
            duration: 0.6,
            ease: "power4.inOut",
            delay: 1.0,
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

      /* ---------- HERO STAGE: 3D ring, pinned, camera dolly ---------- */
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
        gsap.fromTo([heroTitle, heroCategory], { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out", overwrite: true });
      };
      const applyRing = () => {
        gsap.set("[data-ring]", { rotationY: ringState.scroll + ringState.extra });
        updateHeroMeta();
      };
      ringApplyRef.current = applyRing;
      applyRing();

      gsap.timeline({ defaults: { ease: "power4.out" }, delay: introDelay })
        .from("[data-hero-line]", { yPercent: 115, duration: 1.1, stagger: 0.12 }, 0)
        .from("[data-hero-fade]", { y: 26, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.45)
        .from("[data-ring-scene]", { autoAlpha: 0, scale: 0.86, duration: 1.3, ease: "power3.out" }, 0.25);

      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
      heroTl
        .to(ringState, { scroll: -315, ease: "none", duration: 1, onUpdate: applyRing }, 0)
        .to("[data-hero-bgtype]", { scale: 1.3, autoAlpha: 0.2, ease: "none", duration: 1 }, 0)
        .to("[data-hero-camera]", { scale: 2.1, ease: "power1.in", duration: 0.5 }, 0.5)
        .to("[data-hero-ui]", { autoAlpha: 0, y: -50, ease: "none", duration: 0.22 }, 0.58)
        .to("[data-ring-scene]", { autoAlpha: 0, ease: "none", duration: 0.16 }, 0.84);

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
          /* sample the words offscreen */
          const off = document.createElement("canvas");
          off.width = 1000;
          off.height = 420;
          const octx = off.getContext("2d");
          octx.fillStyle = "#fff";
          octx.textAlign = "center";
          octx.font = "900 168px Arial, sans-serif";
          octx.fillText("BEHIND", 500, 168);
          octx.fillText("THE CODE", 500, 352);
          const data = octx.getImageData(0, 0, off.width, off.height).data;
          const points = [];
          const step = 7;
          for (let y = 0; y < off.height; y += step) {
            for (let x = 0; x < off.width; x += step) {
              if (data[(y * off.width + x) * 4 + 3] > 128) points.push([x, y]);
            }
          }
          const cap = window.innerWidth < 768 ? 380 : 900;
          const stride = Math.max(1, Math.ceil(points.length / cap));
          const scale = Math.min((cw * 0.88) / off.width, (ch * 0.62) / off.height);
          const ox = (cw - off.width * scale) / 2;
          const oy = (ch - off.height * scale) / 2;
          particles = [];
          for (let i = 0; i < points.length; i += stride) {
            const [px, py] = points[i];
            particles.push({
              tx: ox + px * scale,
              ty: oy + py * scale,
              sx: Math.random() * cw,
              sy: Math.random() * ch,
              ex: Math.random() * cw,
              ey: Math.random() * ch,
              r: 1.1 + Math.random() * 1.7,
              color: Math.random() > 0.35 ? "rgba(179,136,255," : "rgba(255,255,255,",
            });
          }
        };
        const drawParticles = () => {
          const p = progress.p;
          const coalesce = smooth(0.02, 0.45, p);
          const scatter = smooth(0.66, 0.98, p);
          ctx2d.clearRect(0, 0, cw, ch);
          for (const pt of particles) {
            let x = pt.sx + (pt.tx - pt.sx) * coalesce;
            let y = pt.sy + (pt.ty - pt.sy) * coalesce;
            x += (pt.ex - x) * scatter;
            y += (pt.ey - y) * scatter;
            const alpha = (0.25 + coalesce * 0.75) * (1 - scatter * 0.9);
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

        gsap.set("[data-particle-heading]", { autoAlpha: 0, scale: 0.94 });
        gsap.timeline({
          scrollTrigger: {
            trigger: "[data-particle-stage]",
            start: "top top",
            end: "+=170%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
          .to(progress, { p: 1, ease: "none", duration: 1, onUpdate: drawParticles }, 0)
          .to("[data-particle-heading]", { autoAlpha: 1, scale: 1, ease: "none", duration: 0.18 }, 0.68)
          .to(canvas, { autoAlpha: 0, ease: "none", duration: 0.14 }, 0.86);
      }

      /* ---------- PURPLE WIPE: colour is the transition ---------- */
      gsap.timeline({
        scrollTrigger: {
          trigger: "[data-wipe]",
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })
        .fromTo("[data-wipe-panel]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 0.42 }, 0)
        .fromTo("[data-wipe-title]", { xPercent: 8, autoAlpha: 0.15 }, { xPercent: 0, autoAlpha: 1, ease: "none", duration: 0.42 }, 0)
        .to("[data-wipe-light]", { autoAlpha: 1, ease: "none", duration: 0.25 }, 0.5)
        .to("[data-wipe-title]", { yPercent: -35, autoAlpha: 0, ease: "none", duration: 0.22 }, 0.68)
        .to("[data-wipe-panel]", { clipPath: "inset(0% 0% 100% 0%)", ease: "none", duration: 0.3 }, 0.7);

      /* ---------- PERSON STAGE: portrait + card fan ---------- */
      const personTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-person]",
          start: "top top",
          end: "+=190%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
      personTl
        .fromTo("[data-person-portrait]", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)", ease: "none", duration: 0.35 }, 0)
        .fromTo("[data-person-img]", { scale: 1.35 }, { scale: 1.05, ease: "none", duration: 0.5 }, 0)
        .fromTo("[data-person-name]", { xPercent: 4, autoAlpha: 0.25 }, { xPercent: -4, autoAlpha: 1, ease: "none", duration: 0.6 }, 0)
        .fromTo(
          "[data-person-card]",
          { rotationY: (i) => (i === 1 ? 70 : i === 0 ? 58 : -58), y: 160, autoAlpha: 0.2, transformPerspective: 1200 },
          { rotationY: 0, y: (i) => (i === 1 ? 0 : 40), rotationZ: (i) => (i === 0 ? -2 : i === 2 ? 2 : 0), autoAlpha: 1, ease: "none", stagger: 0.08, duration: 0.35 },
          0.42
        )
        .to("[data-person-card]", { y: (i) => (i === 1 ? -26 : 6), rotationZ: (i) => (i === 0 ? -4 : i === 2 ? 4 : 0), ease: "none", duration: 0.23 }, 0.77);

      /* ---------- PRACTICE / ORBIT STAGE ---------- */
      const practicePanels = qa("[data-practice-panel]");
      const practiceTabs = qa("[data-practice-tab]");
      gsap.set(practicePanels.slice(1), { autoAlpha: 0, y: 40 });
      let practiceIndex = -1;
      const practiceTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-practice]",
          start: "top top",
          end: "+=190%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(2, Math.floor(self.progress * 3));
            if (idx === practiceIndex) return;
            practiceIndex = idx;
            practiceTabs.forEach((tab, i) => tab.classList.toggle("practice-tab-active", i === idx));
          },
        },
      });
      practiceTriggerRef.current = practiceTl.scrollTrigger;
      practiceTl
        .to("[data-orbit]", { rotation: 140, ease: "none", duration: 1 }, 0)
        .to("[data-orbit-chip-inner]", { rotation: -140, ease: "none", duration: 1 }, 0)
        .to(practicePanels[0], { autoAlpha: 0, y: -40, ease: "none", duration: 0.12 }, 0.28)
        .to(practicePanels[1], { autoAlpha: 1, y: 0, ease: "none", duration: 0.12 }, 0.32)
        .to(practicePanels[1], { autoAlpha: 0, y: -40, ease: "none", duration: 0.12 }, 0.61)
        .to(practicePanels[2], { autoAlpha: 1, y: 0, ease: "none", duration: 0.12 }, 0.65);

      /* ---------- SELECTED WORK CORRIDOR (desktop) ---------- */
      mm.add("(min-width: 1024px)", () => {
        const corridorCards = qa("[data-corridor-card]");
        const depths = [0, -750, -1500, -2250, -3000];
        const offsets = [-16, 20, -18, 22, 0];
        corridorCards.forEach((card, i) => {
          gsap.set(card, { z: depths[i], xPercent: -50 + offsets[i], yPercent: -50, transformPerspective: 1100 });
        });
        gsap.set("[data-corridor-heading]", { z: -1600, transformPerspective: 1100 });
        const workCounter = q("[data-work-counter]");
        const workTitle = q("[data-work-title]");
        const workCategory = q("[data-work-category]");
        let workIndex = -1;
        const corridorTl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-corridor]",
            start: "top top",
            end: "+=320%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(2, Math.floor(self.progress * 3));
              if (idx !== workIndex) {
                workIndex = idx;
                const project = projects[idx];
                if (workCounter) workCounter.textContent = `${project.index} / 03`;
                if (workTitle) workTitle.textContent = project.title;
                if (workCategory) workCategory.textContent = project.kind;
                gsap.fromTo([workTitle, workCategory], { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out", overwrite: true });
              }
              /* only the centred main card is clickable */
              corridorCards.forEach((card) => {
                const main = Number(card.dataset.mainIndex);
                const active = Number.isInteger(main) && main === idx;
                card.style.pointerEvents = active ? "auto" : "none";
              });
            },
          },
        });
        corridorTl
          .to("[data-corridor-camera]", { z: 3050, ease: "none", duration: 1 }, 0)
          .to(corridorCards[0], { autoAlpha: 0, ease: "none", duration: 0.1 }, 0.2)
          .to(corridorCards[1], { autoAlpha: 0, ease: "none", duration: 0.1 }, 0.42)
          .to(corridorCards[2], { autoAlpha: 0, ease: "none", duration: 0.1 }, 0.64)
          .to(corridorCards[3], { autoAlpha: 0, ease: "none", duration: 0.1 }, 0.84)
          .to("[data-corridor-heading]", { autoAlpha: 0.15, ease: "none", duration: 0.3 }, 0.7);
      });

      /* mobile work: stacked scrub panels */
      mm.add("(max-width: 1023px)", () => {
        qa("[data-mobile-panel]").forEach((panel) => {
          gsap.from(panel, {
            y: 90,
            autoAlpha: 0.3,
            scale: 0.94,
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top bottom", end: "top 30%", scrub: 1 },
          });
        });
      });

      /* ---------- FINALE ---------- */
      gsap.from("[data-finale-line]", {
        yPercent: 115,
        duration: 1.1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: "[data-finale]", start: "top 72%" },
      });
      qa("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 44,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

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
      <div data-progress className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#8e51ff] to-[#b388ff]" />

      {/* short preloader: CSS auto-hides even without JS, click skips */}
      <div data-preloader className="agency-preloader fixed inset-0 z-[80] flex cursor-pointer flex-col justify-between bg-[#0a0611] px-5 py-8 sm:px-10 lg:px-16" aria-hidden>
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.35em] text-white/55">
          <span>Israr Ahmad - Portfolio</span>
          <span className="hidden sm:block">Frontend - React - Next.js</span>
          <span>Click to skip</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#b388ff]">Loading live products</p>
            <p className="mt-2 text-[20vw] font-black leading-none tracking-tight sm:text-[14vw] lg:text-[9rem]">
              <span data-preloader-count>000</span>
              <span className="text-[#8e51ff]">%</span>
            </p>
          </div>
          <p className="hidden pb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-white/45 md:block">
            CetCars / Penitans / Local Caregiver
          </p>
        </div>
        <div className="h-[3px] w-full overflow-hidden bg-white/10">
          <div data-preloader-bar className="h-full w-full origin-left scale-x-0 bg-[#8e51ff]" />
        </div>
      </div>

      {/* persistent corner furniture */}
      <div aria-hidden className="pointer-events-none fixed bottom-6 left-5 z-40 hidden font-mono text-[10px] uppercase tracking-[0.35em] text-white/45 lg:block" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
        Israr Ahmad - Portfolio - Peshawar PK
      </div>
      <div aria-hidden className="pointer-events-none fixed bottom-6 right-6 z-40 hidden text-right font-mono text-[10px] uppercase tracking-[0.35em] text-white/45 lg:block">
        <span data-stage-counter className="block text-[#b388ff]">00 - Intro</span>
        <span className="mt-1 block">Scroll story - GSAP</span>
      </div>

      {/* ================= HERO STAGE: 3D RING ================= */}
      <section id="hero" data-hero data-stage="00 - Intro" className="relative flex h-[100svh] flex-col overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/20 blur-[150px]" />
        <h1 aria-hidden data-hero-bgtype className="pointer-events-none absolute inset-x-0 top-[16%] z-0 text-center text-[17vw] font-black uppercase leading-none tracking-tight text-white/[0.07]">
          Frontend
        </h1>

        <div data-hero-ui className="relative z-20 px-5 pt-28 sm:px-10 lg:px-16">
          <p data-hero-fade className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.35em] text-[#b388ff]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8e51ff] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#b388ff]" />
            </span>
            Israr Ahmad - Peshawar - Available immediately
          </p>
          <div className="mt-5 text-[13vw] font-black uppercase leading-[0.92] tracking-tight sm:text-[10vw] lg:text-[7.5rem]">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-hero-line className="block">Frontend</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-hero-line className="text-outline-purple block">Developer</span>
            </span>
          </div>
          <p data-hero-fade className="mt-5 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
            3+ years building production React and Next.js apps. Scroll - the ring is the portfolio.
          </p>
        </div>

        {/* ring scene */}
        <div data-ring-scene className="ring-scene relative z-10 flex flex-1 items-center justify-center">
          <div data-hero-camera className="preserve-3d relative">
            <div data-ring className="preserve-3d relative h-[340px] w-[220px] sm:h-[400px] sm:w-[260px]">
              {ringCards.map((card, i) => (
                <article
                  key={card.title}
                  className="ring-card absolute inset-0 overflow-hidden rounded-[1.6rem] border border-[#8e51ff]/45 bg-[#100a1b]"
                  style={{ "--i": i }}
                >
                  <div className={`flex h-full flex-col justify-between bg-gradient-to-br ${card.glow} p-6`}>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/75">
                      <span>{card.index} / 08</span>
                      <span>{card.domain || "Stack"}</span>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#e6d5ff]">{card.category}</p>
                      <h2 className="mt-3 text-4xl font-black uppercase leading-[0.95] tracking-tight">{card.title}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-white/80">{card.meta}</p>
                      {card.href && (
                        <a href={card.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-white underline decoration-[#b388ff] underline-offset-4">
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

        {/* hero bottom furniture */}
        <div data-hero-ui className="relative z-20 flex items-end justify-between gap-6 px-5 pb-10 sm:px-10 lg:px-16">
          <div>
            <p data-hero-card-category className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#b388ff]">Live Product - SaaS</p>
            <p data-hero-card-title className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-5xl">CetCars</p>
            <p className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
              Scroll to rotate <IconArrowDown className="h-3.5 w-3.5 animate-bounce text-[#b388ff]" />
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span data-hero-counter className="font-mono text-sm tracking-[0.3em] text-white/70">01 / 08</span>
            <button type="button" aria-label="Previous card" onClick={() => rotateRing(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
              <IconArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next card" onClick={() => rotateRing(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
              <IconArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= PARTICLE TEXT STAGE ================= */}
      <section data-particle-stage data-stage="01 - Behind The Code" className="relative flex h-[100svh] items-center justify-center overflow-hidden">
        <canvas data-particle-canvas className="absolute inset-0 h-full w-full" aria-hidden />
        <div className="relative z-10 px-5 text-center">
          <MonoLabel>01 - The Story</MonoLabel>
          <h2 data-particle-heading className="mt-6 text-[14vw] font-black uppercase leading-[0.92] tracking-tight lg:text-[10rem]">
            Behind
            <br />
            <span className="text-outline-purple">The Code</span>
          </h2>
          <p className="mx-auto mt-8 max-w-md text-white/65">
            Real products, real users - built, shipped and running in production.
          </p>
        </div>
      </section>

      {/* ================= PURPLE WIPE ================= */}
      <section data-wipe aria-hidden className="relative h-[100svh] overflow-hidden">
        <div data-wipe-panel className="absolute inset-0 bg-gradient-to-br from-[#8e51ff] via-[#5e0ec0] to-[#2b1d46]">
          <div data-wipe-light className="absolute inset-0 bg-gradient-to-br from-[#b388ff] via-[#8e51ff] to-[#5e0ec0] opacity-0" />
          <div className="relative flex h-full flex-col justify-between px-5 py-28 sm:px-10 lg:px-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/75">02 - The Person</p>
            <h2 data-wipe-title className="text-[15vw] font-black uppercase leading-[0.9] tracking-tight lg:text-[11rem]">
              Meet
              <br />
              Israr
            </h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/75">Keep scrolling</p>
          </div>
        </div>
      </section>

      {/* ================= PERSON STAGE ================= */}
      <section id="about" data-person data-stage="02 - The Person" className="relative flex h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-28 sm:px-10 lg:px-16">
        <h2 aria-hidden data-person-name className="pointer-events-none absolute inset-x-0 top-[13%] z-0 whitespace-nowrap text-center text-[16vw] font-black uppercase leading-none tracking-tight text-white/[0.07]">
          Israr Ahmad
        </h2>
        <div className="relative z-10 flex items-center justify-between">
          <MonoLabel>02 - The Person</MonoLabel>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.35em] text-white/45 sm:block">Peshawar, Pakistan</span>
        </div>

        <div className="relative z-10 mx-auto mt-6 w-full max-w-[320px] flex-1 sm:max-w-[360px]">
          <div data-person-portrait className="relative h-full max-h-[52svh] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-[#8e51ff]/40 bg-gradient-to-b from-[#2b1d46] to-[#100a1b]">
            <Image data-person-img src="/israr7.png" alt="Israr Ahmad, Frontend Developer" fill sizes="(max-width: 1024px) 80vw, 360px" className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0611]/70 via-transparent to-transparent" />
          </div>
        </div>

        <div className="relative z-20 mx-auto grid w-full max-w-[1200px] gap-4 [perspective:1200px] sm:grid-cols-3">
          {personCards.map((card) => (
            <article key={card.title} data-person-card className="rounded-3xl border border-[#8e51ff]/35 bg-[#1a112a]/92 p-6 backdrop-blur will-change-transform">
              <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[#b388ff]">
                <span>{card.index} / 03</span>
                <span>{card.label}</span>
              </p>
              <h3 className="mt-4 text-3xl font-black uppercase tracking-tight">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= PRACTICE / ORBIT STAGE ================= */}
      <section id="services" data-practice data-stage="03 - Practice" className="relative flex h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-28 sm:px-10 lg:px-16">
        <div className="relative z-20 flex items-center justify-between">
          <MonoLabel>03 - Practice</MonoLabel>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.35em] text-white/45 sm:block">What I Do</span>
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center">
          {/* orbit ring + satellites */}
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[min(78vw,560px)] w-[min(78vw,560px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8e51ff]/25" />
          <div data-orbit aria-hidden className="absolute left-1/2 top-1/2 h-[min(78vw,560px)] w-[min(78vw,560px)] -translate-x-1/2 -translate-y-1/2">
            {satellites.map((name, i) => (
              <span
                key={name}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `rotate(${i * 60}deg) translateY(calc(min(78vw, 560px) / -2))` }}
              >
                <span data-orbit-chip-inner className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#8e51ff]/50 bg-[#1a112a] px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#d6bcfa]">
                  {name}
                </span>
              </span>
            ))}
          </div>

          {/* central crossfading panel */}
          <div className="relative h-[320px] w-full max-w-xl text-center">
            {practices.map((practice) => (
              <article key={practice.title} data-practice-panel className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#b388ff]">{practice.index} / 03</p>
                <h2 className="mt-4 text-6xl font-black uppercase leading-none tracking-tight sm:text-7xl lg:text-8xl">{practice.title}</h2>
                <p className="mt-6 max-w-md leading-relaxed text-white/70">{practice.text}</p>
                <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b388ff]">{practice.tags}</p>
              </article>
            ))}
          </div>
        </div>

        {/* bottom tab strip */}
        <div className="relative z-20 mx-auto flex w-full max-w-3xl items-stretch justify-center gap-2">
          {practices.map((practice, i) => (
            <button
              key={practice.title}
              type="button"
              data-practice-tab
              onClick={() => goPractice(i)}
              className={`flex-1 border-t-2 border-white/15 px-3 py-4 text-left font-mono text-[11px] uppercase tracking-[0.3em] text-white/55 transition-colors hover:text-white ${i === 0 ? "practice-tab-active" : ""}`}
            >
              {practice.index} - {practice.title}
            </button>
          ))}
        </div>
      </section>

      {/* ================= WORK CORRIDOR (desktop) ================= */}
      <section id="work" data-corridor data-stage="04 - Selected Work" className="relative hidden h-[100svh] overflow-hidden lg:block">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/18 blur-[140px]" />
        <div className="corridor-scene absolute inset-0">
          <div data-corridor-camera className="preserve-3d absolute inset-0">
            <h2 aria-hidden data-corridor-heading className="pointer-events-none absolute inset-x-0 top-[38%] z-0 text-center text-[11vw] font-black uppercase leading-none tracking-tight text-white/[0.08]">
              Live Products
            </h2>
            {[
              { project: projects[0], main: 0 },
              { detail: { title: "Admin Panels", text: "Role-based access, contract PDFs, Supabase data flows.", label: "CetCars - Inside" }, main: -1 },
              { project: projects[1], main: 1 },
              { detail: { title: "100+ Bugs Fixed", text: "Production polish across a live wellness platform.", label: "Penitans - Inside" }, main: -1 },
              { project: projects[2], main: 2 },
            ].map((item, i) =>
              item.project ? (
                <article
                  key={item.project.title}
                  data-corridor-card
                  data-main-index={item.main}
                  className="absolute left-1/2 top-1/2 z-10 w-[min(620px,52vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2rem] border border-[#8e51ff]/40 bg-[#100a1b] shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
                >
                  <div className={`bg-gradient-to-br ${item.project.glow} p-10`}>
                    <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/75">
                      <span>{item.project.index} / 03 - {item.project.kind}</span>
                      <span>{item.project.domain}</span>
                    </p>
                    <h3 className="mt-8 text-6xl font-black uppercase leading-none tracking-tight">{item.project.title}</h3>
                    <p className="mt-5 max-w-md leading-relaxed text-white/85">{item.project.outcome}</p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {item.project.stack.map((tech) => (
                        <li key={tech} className="rounded-full border border-white/35 px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <a href={item.project.href} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-[#2b1d46] transition-transform hover:scale-[1.03]">
                      Visit live site <IconArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ) : (
                <article
                  key={item.detail.title}
                  data-corridor-card
                  data-main-index={item.main}
                  className="absolute left-1/2 top-1/2 z-10 w-[min(420px,38vw)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-[#8e51ff]/30 bg-[#1a112a]/95 p-9"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#b388ff]">{item.detail.label}</p>
                  <h3 className="mt-5 text-4xl font-black uppercase leading-none tracking-tight">{item.detail.title}</h3>
                  <p className="mt-4 leading-relaxed text-white/70">{item.detail.text}</p>
                </article>
              )
            )}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-16 pb-10">
          <div>
            <p data-work-category className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#b388ff]">Car Rental SaaS</p>
            <p data-work-title className="mt-2 text-5xl font-black uppercase tracking-tight">CetCars</p>
          </div>
          <div className="text-right">
            <p data-work-counter className="font-mono text-sm tracking-[0.3em] text-white/70">01 / 03</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">Scroll through the corridor</p>
          </div>
        </div>
        <div className="absolute left-16 top-28 z-20">
          <MonoLabel>04 - Selected Work</MonoLabel>
        </div>
      </section>

      {/* ================= WORK (mobile stacked) ================= */}
      <section data-stage="04 - Selected Work" className="relative px-5 py-24 sm:px-10 lg:hidden">
        <MonoLabel>04 - Selected Work</MonoLabel>
        <h2 className="mt-6 text-[14vw] font-black uppercase leading-none tracking-tight sm:text-7xl">
          Live <span className="text-outline-purple">Products</span>
        </h2>
        <div className="mt-14 space-y-8">
          {projects.map((project) => (
            <article key={project.title} data-mobile-panel className="overflow-hidden rounded-[2rem] border border-[#8e51ff]/35 bg-[#100a1b] will-change-transform">
              <div className={`bg-gradient-to-br ${project.glow} p-8`}>
                <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/75">
                  <span>{project.index} / 03</span>
                  <span>{project.domain}</span>
                </p>
                <h3 className="mt-8 text-5xl font-black uppercase leading-none tracking-tight">{project.title}</h3>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#e6d5ff]">{project.kind}</p>
                <p className="mt-5 leading-relaxed text-white/85">{project.outcome}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-full border border-white/35 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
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
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.25em] transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
            All Projects <IconArrowUpRight className="h-4 w-4 text-[#8e51ff]" />
          </Link>
        </div>
      </section>

      {/* ================= FINALE ================= */}
      <section id="contact" data-finale data-stage="05 - Contact" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-10 lg:px-16">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8e51ff]/25 blur-[150px]" />
        <div className="relative">
          <MonoLabel>05 - Have a role or a product in mind?</MonoLabel>
          <h2 className="mt-8 text-[14vw] font-black uppercase leading-[0.92] tracking-tight lg:text-[10rem]">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-finale-line className="block">Let&apos;s Build</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span data-finale-line className="text-outline-purple block">Something Live</span>
            </span>
          </h2>

          <div data-reveal className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <a
              data-magnetic
              href={socialLinks.email}
              onMouseMove={liquidMove}
              className="liquid-cta inline-flex items-center gap-2 rounded-full px-10 py-5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-white"
            >
              <IconMail className="relative z-10 h-4 w-4" />
              <span className="relative z-10">israrahmadtech@gmail.com</span>
            </a>
            <Link data-magnetic href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-10 py-5 font-mono text-xs font-bold uppercase tracking-[0.25em] transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
              Contact Page <IconArrowUpRight className="h-4 w-4 text-[#8e51ff]" />
            </Link>
          </div>

          <div data-reveal className="mt-12 flex items-center justify-center gap-4">
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
              <IconBrandLinkedin className="h-5 w-5" />
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
              <IconBrandGithub className="h-5 w-5" />
            </a>
            <button type="button" onClick={backToTop} aria-label="Back to top" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[#8e51ff] hover:text-[#b388ff]">
              <IconArrowUp className="h-5 w-5" />
            </button>
          </div>

          <p data-reveal className="mt-14 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
            Available immediately - Can work US hours - Open to relocation
          </p>
        </div>
      </section>
    </div>
  );
}
