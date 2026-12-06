"use client";

import { useRef } from "react";
import StepVisual from "./StepVisuals";
import SplitHeading from "@/components/common/SplitHeading";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/*
 * "How I approach design" as a roadmap (light theme):
 * - a winding road with an orange trail that fills in as you scroll and a dot
 *   riding at its tip (desktop)
 * - four steps alternating left and right: step tag, big title, one short line
 * - on phones it becomes a simple vertical timeline
 */

type Step = { title: [string, string]; body: string };

const steps: Step[] = [
  { title: ["Understand", "the problem"], body: "Find out what is broken, for whom, and what success looks like." },
  { title: ["Think like", "the user"], body: "Step into the user's shoes to see where they get stuck." },
  { title: ["Design with", "intent"], body: "Turn the insights into clean, simple interfaces." },
  { title: ["Prototype", "with AI"], body: "Use AI tools to build a working prototype people can test." },
];

// phone road (400 × 1360 box), same shape as Two26: enters off the right edge, turns inside
// the screen beside each step (vertical at each turn), and leaves off the left edge
const ROAD_SM =
  "M540,10 C460,45 80,75 80,170 C80,300 320,370 320,510 C320,650 80,710 80,850 C80,990 320,1050 320,1190 C320,1295 -30,1330 -150,1390";

// road drawn in a 1400 × 2000 box; it swings right, left, loops, then right and left again
const ROAD =
  "M700,0 C700,133 1120,107 1120,253 C1120,493 280,520 280,753 C280,907 560,1040 720,1027 C860,1013 860,853 720,853 C590,853 570,1027 680,1107 C800,1193 1120,1133 1120,1253 C1120,1493 280,1520 280,1753 C280,1907 700,1880 700,2000";

function StepText({ step, index, right }: { step: Step; index: number; right: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={right ? "text-left lg:text-right" : "text-right lg:text-left"}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        className="inline-block rounded-[8px] bg-ink px-3 py-1.5 text-[11px] font-medium tracking-[0.15em] text-paper uppercase"
        style={{ rotate: right ? "6deg" : "-6deg" }}
      >
        Step 0{index + 1}
      </span>
      <h3 className="mt-3 font-sans text-[9vw] leading-[0.88] font-bold tracking-[-0.04em] text-ink uppercase sm:text-[7vw] lg:mt-4 lg:text-[4.4vw] xl:text-[64px]">
        <span className="block lg:whitespace-nowrap">{step.title[0]}</span>
        <span className="block lg:whitespace-nowrap">{step.title[1]}</span>
      </h3>
      <p className={`mt-2 hidden max-w-[230px] lg:block text-[13px] leading-snug text-ink/60 sm:max-w-[320px] sm:text-base lg:mt-4 lg:leading-relaxed ${right ? "lg:ml-auto" : "ml-auto lg:ml-0"}`}>
        {step.body}
      </p>
    </motion.div>
  );
}

function RoadDot({ pathRef, boxRef, progress }: {
  pathRef: React.RefObject<SVGPathElement | null>;
  boxRef: React.RefObject<HTMLDivElement | null>;
  progress: MotionValue<number>;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useTransform(progress, [0, 0.01], [0, 1]);
  useMotionValueEvent(progress, "change", (p) => {
    const path = pathRef.current;
    const box = boxRef.current;
    if (!path || !box) return;
    const pt = path.getPointAtLength(Math.max(0, Math.min(1, p)) * path.getTotalLength());
    const k = box.clientWidth / 1400;
    x.set(pt.x * k);
    y.set(pt.y * k);
  });

  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 z-10 hidden size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-accent shadow-[0_0_20px_rgba(246,62,2,0.45)] lg:flex"
      style={{ x, y, opacity }}
    >
      <span className="size-2 rounded-full bg-white" />
    </motion.span>
  );
}

export default function Approach() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);

  const { scrollYProgress } = useScroll({ target: box, offset: ["start 60%", "end 60%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.5 });
  const full = useMotionValue(1);
  const progress = reduce ? full : smooth;

  return (
    <section id="approach" aria-labelledby="approach-title" className="relative overflow-hidden bg-paper px-3 pt-8 pb-24 sm:px-10 sm:pb-32">
      <SplitHeading
        id="approach-title"
        className="text-center font-sans text-[clamp(1.4rem,6.6vw,6rem)] leading-[0.95] font-bold tracking-[-0.035em] whitespace-nowrap text-ink uppercase"
      >
        How I approach design
      </SplitHeading>

      <div ref={box} className="relative mx-auto mt-12 max-w-[1200px] sm:mt-16">
        {/* desktop road */}
        <svg viewBox="0 0 1400 2000" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" aria-hidden>
          <path d={ROAD} fill="none" stroke="#e6e2dc" strokeWidth={14} strokeLinecap="round" />
          <motion.path
            ref={road}
            d={ROAD}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={14}
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
        </svg>
        <RoadDot pathRef={road} boxRef={box} progress={progress} />

        {/* phone road */}
        <svg viewBox="0 0 400 1360" className="pointer-events-none absolute inset-0 size-full overflow-visible lg:hidden" aria-hidden>
          <path d={ROAD_SM} fill="none" stroke="#e6e2dc" strokeWidth={20} strokeLinecap="round" />
          <motion.path d={ROAD_SM} fill="none" stroke="var(--color-accent)" strokeWidth={20} strokeLinecap="round" style={{ pathLength: progress }} />
        </svg>

        <ol className="relative grid aspect-[400/1360] grid-rows-4 lg:aspect-[1400/2000]">
          {steps.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={s.title.join(" ")}
                className={`relative flex items-center lg:pl-[3%] lg:pr-[3%] ${right ? "justify-start lg:justify-end" : "justify-end lg:justify-start"}`}
              >
                <div className={`flex w-[72%] flex-col gap-2 lg:w-[58%] lg:flex-row lg:items-center lg:gap-10 ${right ? "items-start lg:flex-row-reverse" : "items-end"}`}>
                  <StepText step={s} index={i} right={right} />
                  <StepVisual index={i} tilt={right ? -6 : 6} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
