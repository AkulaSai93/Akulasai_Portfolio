"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Site-wide smooth scrolling (Lenis), driven by GSAP's ticker so GSAP
 * ScrollTriggers and Motion's scroll hooks stay in sync with it.
 * - mouse wheel: eased scrolling
 * - touch: left native, so phones scroll with their own buttery momentum
 * - anchor links (#work, #about…) glide instead of jumping
 * - turns itself off for people who prefer reduced motion
 * - every new page (e.g. opening a project) starts at the top, at its hero
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false, // phones keep their own native momentum scrolling (smoothest)
      anchors: { offset: 0, duration: 1.4 },
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lenis keeps the old page's scroll target across client navigations,
  // so reset it (and the window) to the top whenever the page changes.
  // Links with a #hash (like /#work) are left to scroll to their section.
  useEffect(() => {
    if (window.location.hash) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
