"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Site-wide smooth scrolling (Lenis), driven by GSAP's ticker so GSAP
 * ScrollTriggers and Motion's scroll hooks stay in sync with it.
 * - mouse wheel: eased scrolling
 * - touch: syncTouch gives phones the same smooth, weighted feel
 * - anchor links (#work, #about…) glide instead of jumping
 * - turns itself off for people who prefer reduced motion
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.09,
      touchMultiplier: 1.2,
      anchors: { offset: 0, duration: 1.4 },
      respectReducedMotion: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
