"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/*
 * "How I approach design", Two26 "This is our thing" style:
 * - a thick orange line draws itself down the section as you scroll,
 *   swinging left and right and running through each step title
 * - when the line reaches a step, a small number pill springs open between
 *   the two halves of the title and a tilted note pops in (big bounce)
 */

type Step = { a: string; b: string; note: string };

const steps: Step[] = [
  { a: "Understand", b: "the problem", note: "I start with the why. What is broken, for whom, and what success looks like." },
  { a: "Think like", b: "the user", note: "I step into the user's shoes to find where they get stuck and what they need." },
  { a: "Design with", b: "intent", note: "Every screen, component and state earns its place in a clean, scalable system." },
  { a: "Prototype", b: "with AI", note: "AI tools and frontend skills turn the design into a working prototype you can test." },
];

// Two26's back.out(3.5): big overshoot, then settle
const BACK = (t: number) => {
  const s = 3.5;
  const u = t - 1;
  return u * u * ((s + 1) * u + s) + 1;
};

type Pt = [number, number];

/** Builds the winding path and a lookup from "scroll line height" to "how much is drawn". */
function buildPath(w: number, h: number) {
  const mobile = w < 768;
  const n = steps.length;
  const xs = mobile ? [0.5, 0.5, 0.5, 0.5] : [0.64, 0.33, 0.66, 0.35];
  const L = w * (mobile ? 0.44 : 0.3);
  const anchors: Pt[] = xs.map((x, i) => [x * w, ((i + 0.5) / n) * h]);
  const dirs = anchors.map((_, i) => (i % 2 === 0 ? -1 : 1)); // which way the line runs through each title

  const segs: [Pt, Pt, Pt, Pt][] = [];
  const start: Pt = [w * (mobile ? 0.9 : 0.97), 0];
  segs.push([start, [start[0], anchors[0][1] * 0.55], [anchors[0][0] - dirs[0] * L, anchors[0][1]], anchors[0]]);
  for (let i = 0; i < n - 1; i++) {
    const A = anchors[i];
    const B = anchors[i + 1];
    segs.push([A, [A[0] + dirs[i] * L, A[1]], [B[0] - dirs[i + 1] * L, B[1]], B]);
  }
  const last = anchors[n - 1];
  const end: Pt = [w * (mobile ? 0.9 : 0.82), h];
  segs.push([last, [last[0] + dirs[n - 1] * L, last[1]], [end[0], h - (h - last[1]) * 0.45], end]);

  const d = segs.map((s, i) => `${i === 0 ? `M${s[0][0]},${s[0][1]} ` : ""}C${s[1][0]},${s[1][1]} ${s[2][0]},${s[2][1]} ${s[3][0]},${s[3][1]}`).join(" ");

  // sample the curve so the drawn tip can follow the scroll line
  const ys: number[] = [];
  const lens: number[] = [];
  let total = 0;
  let prev: Pt | null = null;
  for (const [p0, p1, p2, p3] of segs) {
    for (let k = 0; k <= 60; k++) {
      const t = k / 60;
      const m = 1 - t;
      const x = m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0];
      const y = m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1];
      if (prev) total += Math.hypot(x - prev[0], y - prev[1]);
      prev = [x, y];
      ys.push(y);
      lens.push(total);
    }
  }
  const drawnAt = (lineY: number) => {
    if (lineY <= ys[0]) return 0;
    let lo = 0;
    let hi = ys.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] < lineY) lo = mid + 1;
      else hi = mid;
    }
    return total ? lens[lo] / total : 0;
  };

  return { d, anchors, mobile, drawnAt, stroke: mobile ? 11 : 15 };
}

function StepBlock({ step, index, at, progress }: { step: Step; index: number; at: Pt; progress: MotionValue<number> }) {
  // pops when the drawn line reaches this title (progress = scroll line, 0..1 of the section)
  const t = useTransform(progress, [at[1] - 0.05, at[1] + 0.08], [0, 1], { ease: BACK, clamp: true });
  const pillW = useTransform(t, (v) => `${Math.max(0, v) * 1.15}em`);
  const noteRotate = useTransform(t, [0, 1], [0, -5]);
  const opacity = useTransform(t, [0, 0.3], [0, 1]);

  return (
    <div className="absolute z-10 w-[92vw] -translate-x-1/2 -translate-y-1/2 md:w-auto" style={{ left: at[0], top: `${at[1] * 100}%` }}>
      <div className="relative">
        <h3 className="flex flex-wrap items-center justify-center gap-x-[0.2em] text-center font-sans text-[clamp(2rem,4.6vw,4.4rem)] leading-[0.9] font-bold tracking-[-0.04em] text-accent uppercase [paint-order:stroke_fill] [-webkit-text-stroke:0.1em_var(--color-paper)] md:flex-nowrap md:whitespace-nowrap">
          <span>{step.a}</span>
          <motion.span
            aria-hidden
            className="inline-grid h-[0.72em] shrink-0 place-items-center overflow-hidden rounded-full bg-ink text-paper"
            style={{ width: pillW, scale: t, opacity }}
          >
            <span className="text-[0.3em] leading-none font-bold tracking-normal [-webkit-text-stroke:0]">0{index + 1}</span>
          </motion.span>
          <span>{step.b}</span>
        </h3>

        <div className="absolute top-full left-1/2 mt-2 -translate-x-1/2 md:top-[62%] md:left-[52%] md:mt-0 md:translate-x-0">
          <motion.p
            className="w-max max-w-[250px] rounded-[100px] border border-accent bg-[#fdf9f6] px-4 py-2.5 text-[13px] leading-snug font-medium text-accent shadow-[0_6px_18px_rgba(20,20,20,0.06)] sm:max-w-[270px]"
            style={{ scale: t, rotate: noteRotate, opacity }}
          >
            {step.note}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export default function Approach() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1200, h: 1600 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const path = useMemo(() => buildPath(size.w, size.h), [size.w, size.h]);

  // like Two26: starts when the section top hits 70% of the screen, ends when its bottom does
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 70%", "end 70%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
  const full = useMotionValue(1);
  const progress = reduce ? full : smooth;
  const drawn = useTransform(progress, (p) => path.drawnAt(p * size.h));

  return (
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-x-clip bg-paper pt-8 pb-24 sm:pb-32">
      <motion.h2
        id="approach-title"
        className="px-4 text-center font-sans text-[clamp(1.4rem,6.6vw,6rem)] leading-[0.95] font-bold tracking-[-0.035em] whitespace-nowrap text-ink uppercase"
        initial={reduce ? false : { y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        How I approach design
      </motion.h2>

      <div ref={box} className="relative mt-10 h-[1320px] sm:mt-14 md:h-[1700px]">
        <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden>
          {/* faint full track */}
          <path d={path.d} fill="none" stroke="var(--color-accent)" strokeOpacity={0.14} strokeWidth={path.stroke} strokeLinecap="round" />
          {/* the line that draws in */}
          <motion.path
            d={path.d}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={path.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: drawn }}
          />
        </svg>

        {steps.map((s, i) => (
          <StepBlock
            key={s.a}
            step={s}
            index={i}
            at={[path.anchors[i][0], path.anchors[i][1] / size.h]}
            progress={progress}
          />
        ))}
      </div>
    </section>
  );
}
