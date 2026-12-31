"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Act foundation: Lenis smooth scroll synced to GSAP ScrollTrigger.
 * Pinning is limited to the journey cards + roles rail acts (user
 * mandate); everywhere else the page keeps moving at the user's pace.
 * Reduced-motion users get native scroll and a static, readable page.
 */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      // Skip link / back-to-top (#main) jump instantly and Lenis syncs
      // its internal position to the jump instead of gliding back from
      // its pre-jump state; the handler never preventDefaults, so the
      // native focus move to <main tabIndex={-1}> still happens.
      anchors: { immediate: true },
      // This wrapper persists across client navigation (user layout),
      // so wheel inertia must not keep gliding the next page after a
      // Work/About/Contact click.
      stopInertiaOnNavigate: true,
    });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return children;
}
