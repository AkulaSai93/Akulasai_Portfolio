"use client";

import { useEffect, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * One continuous orange line (Two26 style) that fills the empty sides of the hero:
 * enters low from the left, passes behind the mascot, sweeps up the right side
 * with a single soft loop and leaves off the right edge. Never crosses the headline.
 */
export default function HeroLine({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sectionRef]);

  if (!size) return null;
  const { w, h } = size;
  const mobile = w < 768;
  const sw = mobile ? 10 : Math.min(16, Math.max(10, w * 0.011));

  // y positions as a share of the hero height; the mascot sits roughly 0.33–0.8
  const d = mobile
    ? [
        // same route as desktop: in low from the left, behind the mascot,
        // one small loop in the right-hand gap (kept inside the screen), then out
        `M -20 ${h * 0.8}`,
        `C ${w * 0.18} ${h * 0.8}, ${w * 0.28} ${h * 0.64}, ${w * 0.48} ${h * 0.65}`,
        `C ${w * 0.66} ${h * 0.66}, ${w * 0.76} ${h * 0.66}, ${w * 0.84} ${h * 0.6}`,
        `C ${w * 0.92} ${h * 0.55}, ${w * 0.92} ${h * 0.48}, ${w * 0.86} ${h * 0.47}`,
        `C ${w * 0.79} ${h * 0.46}, ${w * 0.76} ${h * 0.53}, ${w * 0.82} ${h * 0.56}`,
        `C ${w * 0.88} ${h * 0.59}, ${w * 0.95} ${h * 0.52}, ${w + 20} ${h * 0.44}`,
      ].join(" ")
    : [
        `M -20 ${h * 0.8}`,
        `C ${w * 0.14} ${h * 0.8}, ${w * 0.2} ${h * 0.6}, ${w * 0.34} ${h * 0.58}`,
        `C ${w * 0.46} ${h * 0.56}, ${w * 0.55} ${h * 0.66}, ${w * 0.68} ${h * 0.6}`,
        // one soft loop in the right-hand space
        `C ${w * 0.8} ${h * 0.55}, ${w * 0.86} ${h * 0.42}, ${w * 0.83} ${h * 0.37}`,
        `C ${w * 0.8} ${h * 0.32}, ${w * 0.74} ${h * 0.37}, ${w * 0.77} ${h * 0.43}`,
        `C ${w * 0.8} ${h * 0.49}, ${w * 0.9} ${h * 0.46}, ${w + 20} ${h * 0.38}`,
      ].join(" ");

  return (
    <svg className="pointer-events-none absolute inset-0 z-0" width={w} height={h} aria-hidden>
      <motion.path
        d={d}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.8, delay: 0.6, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
