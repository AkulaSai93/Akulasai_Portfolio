"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type Transition } from "motion/react";

/*
 * Photo feature for the About section:
 * the mascot on a bean bag in the middle (Figma node 241:3845), a curved band
 * behind it, a name tag with a cursor, spiky stickers, stacked notification
 * cards and a small caption with laurels.
 */

const PHOTO = "/about-mascot.webp";

const spring: Transition = { type: "spring", stiffness: 260, damping: 15 };

/** Figma mark (official five-shape logo) */
function FigmaMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 57" className={className} aria-hidden>
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
    </svg>
  );
}

/** Claude's pixel bot (the Claude Code mascot): chunky body, square eyes, side arms, four legs */
function ClaudeBot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 8" className={className} shapeRendering="crispEdges" aria-hidden>
      {/* body */}
      <rect x="2" y="0" width="10" height="6" fill="#D97757" />
      {/* arms */}
      <rect x="0" y="3" width="2" height="1" fill="#D97757" />
      <rect x="12" y="3" width="2" height="1" fill="#D97757" />
      {/* legs */}
      {[3, 5, 8, 10].map((x) => (
        <rect key={x} x={x} y="6" width="1" height="2" fill="#D97757" />
      ))}
      {/* eyes */}
      <rect x="4" y="1" width="1" height="2" fill="#141414" />
      <rect x="9" y="1" width="1" height="2" fill="#141414" />
    </svg>
  );
}

/** a tool icon on its own: pops in, then floats gently */
function ToolIcon({ label, children, className, rotate, delay }: { label: string; children: React.ReactNode; className: string; rotate: number; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      role="img"
      aria-label={label}
      className={`absolute z-20 ${className}`}
      initial={{ scale: 0, rotate: rotate - 20 }}
      whileInView={{ scale: 1, rotate }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
    >
      <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: delay + 0.6 }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** tilted pill sticker with a thick white edge, like a laptop sticker */
function Burst({
  label,
  fill,
  text,
  className,
  rotate,
  delay,
}: {
  label: string;
  fill: string;
  text: string;
  className: string;
  rotate: number;
  delay: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute z-20 ${className}`}
      initial={{ scale: 0, rotate: rotate - 20 }}
      whileInView={{ scale: 1, rotate }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ ...spring, delay }}
    >
      <motion.div
        animate={reduce ? undefined : { rotate: [0, -3, 0, 3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      >
        <span
          className="inline-block rounded-full border-[3px] border-white px-[clamp(14px,1.5vw,22px)] py-[clamp(7px,0.75vw,11px)] text-[clamp(14px,1.45vw,21px)] leading-none font-bold tracking-[-0.01em] whitespace-nowrap shadow-[0_10px_22px_-10px_rgba(20,20,20,0.45)]"
          style={{ background: fill, color: text }}
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

// a designer's day, from review to launch (shown one card at a time)
const notifications = [
  { app: "Design review", body: "Prototype approved, ready to build" },
  { app: "Usability test", body: "Every user finished the flow without help" },
  { app: "Dev handoff", body: "Specs and components synced with the team" },
  { app: "Launch day", body: "The new experience is live for everyone" },
];

/* ---------- laurel branch ---------- */

type Pt = [number, number];
const STEM: [Pt, Pt, Pt, Pt] = [
  [54, 126], // bottom
  [28, 106],
  [20, 58],
  [38, 10], // tip
];

function bez(t: number): Pt {
  const [a, b, c, d] = STEM;
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
}

function bezAngle(t: number) {
  const [a, b, c, d] = STEM;
  const u = 1 - t;
  const dx = 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]);
  const dy = 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

/** Pointed leaf lying along +x, base at the origin. */
function leafPath(len: number) {
  const w = len * 0.46;
  const f = (n: number) => n.toFixed(2);
  return `M0 0 C${f(len * 0.28)} ${f(-w * 1.15)} ${f(len * 0.78)} ${f(-w * 0.85)} ${f(len)} 0 C${f(len * 0.72)} ${f(w * 0.7)} ${f(len * 0.3)} ${f(w * 0.95)} 0 0Z`;
}

const LEAVES = (() => {
  const out: { x: number; y: number; a: number; len: number }[] = [];
  [0.06, 0.24, 0.42, 0.6, 0.77].forEach((t) => {
    const len = 27 - 12 * t;
    const [x, y] = bez(t);
    out.push({ x, y, a: bezAngle(t) - 40, len }); // outer side
    const t2 = Math.min(0.88, t + 0.09);
    const [x2, y2] = bez(t2);
    out.push({ x: x2, y: y2, a: bezAngle(t2) + 40, len: len * 0.9 }); // inner side
  });
  const [tx, ty] = bez(1);
  out.push({ x: tx, y: ty, a: bezAngle(1), len: 15 }); // tip
  return out;
})();

const STEM_D = `M${STEM[0].join(" ")} C${STEM[1].join(" ")} ${STEM[2].join(" ")} ${STEM[3].join(" ")}`;

function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 84 132"
      className={`h-[60px] w-[38px] shrink-0 text-accent sm:h-24 sm:w-[61px] ${flip ? "-scale-x-100" : ""}`}
      aria-hidden
    >
      <path d={STEM_D} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" />
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.a.toFixed(1)})`}>
          <path d={leafPath(l.len)} fill="currentColor" />
          {/* centre vein */}
          <path
            d={`M${(l.len * 0.12).toFixed(2)} 0 L${(l.len * 0.8).toFixed(2)} 0`}
            stroke="var(--color-paper)"
            strokeWidth={1}
            strokeLinecap="round"
            opacity={0.55}
          />
        </g>
      ))}
    </svg>
  );
}

/* ---------- curved arrow pointing up at the notifications ---------- */

const ARROW: [Pt, Pt, Pt, Pt] = [
  [8, 126],
  [80, 126],
  [112, 80],
  [70, 18],
];
const ARROW_D = `M${ARROW[0].join(" ")} C${ARROW[1].join(" ")} ${ARROW[2].join(" ")} ${ARROW[3].join(" ")}`;
const ARROW_HEAD = (() => {
  const [, , p2, tip] = ARROW;
  const bx = p2[0] - tip[0];
  const by = p2[1] - tip[1];
  const n = Math.hypot(bx, by);
  const ux = bx / n;
  const uy = by / n;
  const rot = (deg: number): Pt => {
    const r = (deg * Math.PI) / 180;
    return [tip[0] + 13 * (ux * Math.cos(r) - uy * Math.sin(r)), tip[1] + 13 * (ux * Math.sin(r) + uy * Math.cos(r))];
  };
  const [a, b] = [rot(32), rot(-32)];
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${tip.join(" ")} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
})();

function CurvedArrow() {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      className="absolute left-full -ml-1 hidden w-28 text-accent sm:block"
      style={{ top: "calc(50% - 118px)" }}
      aria-hidden
    >
      <motion.path
        d={ARROW_D}
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.path
        d={ARROW_HEAD}
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, delay: 1.15 }}
      />
    </svg>
  );
}

const VISIBLE = 3; // cards visible in the stack at once

function NotificationStack() {
  const [front, setFront] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [lifted, setLifted] = useState<number | null>(null); // stays on top while rising
  const [tapped, setTapped] = useState(false); // hides the mobile "Click here" hint after the first tap
  const liftTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stage = useRef<HTMLButtonElement>(null);
  const inView = useInView(stage, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const n = notifications.length;
  useEffect(() => () => clearTimeout(liftTimer.current), []);

  const next = () => {
    setTapped(true);
    setLeaving(front);
    setLifted(front);
    clearTimeout(liftTimer.current);
    // once the card has risen clear of the stack, drop it behind the others
    liftTimer.current = setTimeout(() => setLifted(null), 320);
    setFront((f) => (f + 1) % n);
  };

  // resting look for a card at a stack position (0 = front)
  const rest = (pos: number) => ({
    y: Math.min(pos, VISIBLE - 1) * 20,
    scale: 1 - Math.min(pos, VISIBLE - 1) * 0.06,
    opacity: pos === 0 ? 1 : pos < VISIBLE ? 0.75 - (pos - 1) * 0.25 : 0,
    filter: `blur(${Math.min(pos, VISIBLE - 1) * 1.5}px)`,
    rotate: 0,
  });

  return (
    <button
      ref={stage}
      type="button"
      onClick={next}
      aria-label={`Notification: ${notifications[front].app}, ${notifications[front].body}. Show the next one.`}
      className="group absolute bottom-0 left-1/2 z-30 block h-[76px] w-[min(94%,560px)] -translate-x-1/2 cursor-pointer text-left sm:h-[88px]"
    >
      {notifications.map((note, i) => {
        const pos = (i - front + n) % n; // 0 = front
        const target = rest(pos);
        const isLeaving = leaving === i && !reduce;

        const animate = !inView
          ? { ...target, y: target.y + 30, opacity: 0 }
          : isLeaving
            ? {
                // lift up and away, then tuck in behind the stack
                y: [0, -96, target.y],
                scale: [1, 1.02, target.scale],
                rotate: [0, -4, 0],
                opacity: [1, 1, target.opacity],
                filter: ["blur(0px)", "blur(0px)", target.filter],
              }
            : target;

        const transition = isLeaving
          ? { duration: 0.75, times: [0, 0.42, 1], ease: [0.45, 0, 0.2, 1] as const }
          : {
              type: "spring" as const,
              stiffness: 240,
              damping: 26,
              delay: leaving !== null && inView ? 0.22 : 0, // step forward just after the top card lifts
            };

        return (
          <motion.div
            key={note.app}
            initial={false}
            animate={animate}
            transition={transition}
            onAnimationComplete={() => {
              if (isLeaving) setLeaving(null);
            }}
            className="absolute inset-x-0 bottom-0 origin-bottom"
            style={{ zIndex: lifted === i ? 20 : 10 - pos }}
          >
            <div className="flex items-start gap-4 rounded-2xl border border-white/70 bg-white px-5 py-3.5 shadow-[0_12px_30px_rgba(20,20,20,0.12)] transition-shadow group-hover:shadow-[0_16px_36px_rgba(20,20,20,0.16)] sm:py-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink sm:text-base">{note.app}</p>
                <p className="truncate text-sm text-ink/60 sm:text-base">{note.body}</p>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* mobile only: a cursor that taps the card, so people know it's clickable */}
      {!tapped && inView && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -top-9 right-[3%] z-40 flex items-start sm:hidden"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.8 }}
        >
          <motion.span
            className="flex items-start"
            animate={reduce ? undefined : { x: [0, -4, 0], y: [0, -4, 0], scale: [1, 0.86, 1] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.3 }}
          >
            <svg viewBox="0 0 24 24" className="size-8 drop-shadow-md" aria-hidden>
              <path d="M4 3l15 6.5-6.2 1.8L10.8 18z" fill="var(--color-accent)" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
            </svg>
            <span className="mt-5 -ml-1.5 rounded-full bg-ink px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-paper shadow-md">Click here</span>
          </motion.span>
        </motion.span>
      )}
    </button>
  );
}

export default function PhotoFeature() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mt-20 sm:mt-28">
      {/* stage */}
      <div className="relative mx-auto h-[500px] sm:h-[clamp(460px,54vw,720px)]">
        {/* curved glowing band, full bleed */}
        <div className="pointer-events-none absolute top-[22%] left-1/2 h-[60%] w-screen -translate-x-1/2" aria-hidden>
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="h-full w-full">
            <defs>
              <linearGradient id="band" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#ffd3bf" />
                <stop offset="0.22" stopColor="var(--color-accent)" />
                <stop offset="0.5" stopColor="var(--color-accent-deep)" />
                <stop offset="0.78" stopColor="var(--color-accent)" />
                <stop offset="1" stopColor="#ffd3bf" />
              </linearGradient>
              <linearGradient id="gloss" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
                <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,0 Q720,90 1440,0 L1440,400 Q720,310 0,400 Z" fill="url(#band)" />
            <path d="M0,0 Q720,90 1440,0 L1440,400 Q720,310 0,400 Z" fill="url(#gloss)" />
          </svg>
        </div>

        {/* photo */}
        <motion.div
          className="absolute bottom-[8%] left-1/2 z-10 h-[80%] w-max -translate-x-1/2 sm:h-[88%]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={PHOTO}
            alt="Akula Sai"
            width={600}
            height={657}
            sizes="(min-width: 640px) 600px, 420px"
            className="h-full w-auto object-contain [mask-image:linear-gradient(to_bottom,#000_90%,transparent)]"
          />
        </motion.div>

        {/* name tag with cursor */}
        <motion.div
          className="absolute top-0 left-1/2 z-30 -translate-x-1/2"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.3 }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <span className="relative block -rotate-3 rounded-2xl bg-ink px-5 py-2.5 font-sans text-xl font-bold tracking-[-0.02em] text-paper shadow-xl sm:text-3xl">
              Akula Sai
              <span className="absolute -bottom-2.5 left-1/2 size-5 -translate-x-1/2 rotate-45 rounded-[3px] bg-ink" />
            </span>
            {/* cursor */}
            <svg viewBox="0 0 24 24" className="absolute -right-5 -bottom-6 size-9 drop-shadow-md sm:size-11" aria-hidden>
              <path d="M4 3l15 6.5-6.2 1.8L10.8 18z" fill="var(--color-accent)" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
            </svg>
          </motion.div>
        </motion.div>

        {/* stickers */}
        <Burst label="Vibe Coder" fill="var(--color-ink)" text="#ffffff" className="top-[24%] left-[calc(50%+clamp(70px,11vw,170px))]" rotate={10} delay={0.55} />
        <Burst label="Design Systems" fill="#ffffff" text="var(--color-accent)" className="top-[50%] left-[calc(50%-clamp(175px,24vw,360px))]" rotate={-12} delay={0.4} />
        <Burst label="UX Obsessed" fill="#ffd84d" text="var(--color-ink)" className="top-[64%] right-[10px] sm:right-auto sm:left-[calc(50%+clamp(95px,14vw,215px))]" rotate={6} delay={0.7} />
        <Burst label="AI Native" fill="var(--color-accent)" text="#ffffff" className="top-[72%] left-[max(10px,calc(50%-clamp(185px,26vw,400px)))]" rotate={8} delay={0.85} />
        {/* tools I design with */}
        <ToolIcon label="Figma" className="top-[8%] left-[calc(50%-clamp(150px,20vw,300px))]" rotate={-10} delay={0.85}>
          <FigmaMark className="h-14 w-auto sm:h-20" />
        </ToolIcon>
        <ToolIcon label="Claude" className="top-[12%] left-[calc(50%+100px)] sm:top-[3%] sm:left-[calc(50%+clamp(110px,15vw,230px))]" rotate={6} delay={1}>
          <ClaudeBot className="h-auto w-[72px] sm:w-[104px]" />
        </ToolIcon>

        {/* stacked notifications: click to bring the next card to the front */}
        <NotificationStack />
      </div>

      {/* caption */}
      <div className="relative mx-auto mt-16 flex max-w-xl items-center justify-center gap-2 sm:mt-20 sm:gap-5">
        <Laurel />
        <p className="text-center font-sans text-[17px] leading-snug font-bold tracking-[-0.02em] text-balance text-ink sm:text-2xl">
          Designs your users will love,
          <br className="hidden sm:block" />{" "}
          and your team can actually ship
        </p>
        {/* right laurel carries the arrow up to the notifications */}
        <span className="relative">
          <Laurel flip />
          <CurvedArrow />
        </span>
      </div>
    </div>
  );
}
