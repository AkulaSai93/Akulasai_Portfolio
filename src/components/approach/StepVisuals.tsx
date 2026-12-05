"use client";

import { motion, useReducedMotion } from "motion/react";

/*
 * Sticker-style icons for the four approach steps (Two26 look):
 * flat orange shapes, thick black outlines, a pale peach sticker backing
 * slightly offset behind, and a small looping motion.
 */

const INK = "#141414";
const ACCENT = "#f63e02";
const CREAM = "#fff4ec";
const PEACH = "#fcd5c2";
const SW = 5; // outline width

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

/** 01 · Understand the problem: magnifying glass over a question mark */
function Problem({ still }: { still: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="size-full overflow-visible" aria-hidden>
      <path d="M34 92 C30 52 70 22 108 26 C150 30 176 64 170 104 C176 150 140 178 98 176 C54 176 26 140 34 92 Z" fill={PEACH} />
      <motion.g
        initial={false}
        animate={still ? {} : { rotate: [-6, 6, -6], x: [-4, 4, -4] }}
        style={{ transformOrigin: "100px 100px" }}
        transition={loop(3.2)}
      >
        {/* handle */}
        <path d="M122 124 L156 158" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <path d="M122 124 L156 158" stroke={ACCENT} strokeWidth="13" strokeLinecap="round" />
        {/* lens */}
        <circle cx="92" cy="92" r="46" fill={ACCENT} stroke={INK} strokeWidth={SW} />
        <circle cx="92" cy="92" r="33" fill={CREAM} stroke={INK} strokeWidth={SW} />
        <path d="M70 72 C74 64 80 60 88 59" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" />
        {/* question mark */}
        <path d="M80 84 C80 72 104 70 104 84 C104 94 92 94 92 104" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <circle cx="92" cy="116" r="4.5" fill={INK} />
      </motion.g>
      {/* little spark lines */}
      <motion.g initial={false} animate={still ? {} : { opacity: [0, 1, 0] }} transition={loop(1.6)}>
        <path d="M152 52 L164 42 M160 70 L176 68 M140 36 L144 22" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

/** 02 · Think like the user: a person with a thought bubble holding a heart */
function User({ still }: { still: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="size-full overflow-visible" aria-hidden>
      <path d="M30 104 C26 60 64 30 104 32 C148 34 176 70 170 110 C166 154 132 178 94 174 C54 170 32 144 30 104 Z" fill={PEACH} />
      {/* body */}
      <path d="M44 172 C44 132 66 118 88 118 C110 118 132 132 132 172 Z" fill={ACCENT} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M76 120 L88 136 L100 120" fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* head */}
      <circle cx="88" cy="88" r="27" fill={CREAM} stroke={INK} strokeWidth={SW} />
      <path d="M62 84 C62 62 80 56 92 58 C108 60 116 70 114 84 C104 76 88 74 74 80 Z" fill={INK} />
      <circle cx="79" cy="94" r="3.5" fill={INK} />
      <circle cx="97" cy="94" r="3.5" fill={INK} />
      <path d="M82 104 C86 108 92 108 96 104" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* thought bubble */}
      <motion.g
        initial={false}
        animate={still ? {} : { y: [0, -6, 0] }}
        transition={loop(2.4)}
      >
        <circle cx="124" cy="66" r="5" fill="white" stroke={INK} strokeWidth="4" />
        <circle cx="134" cy="52" r="7" fill="white" stroke={INK} strokeWidth="4" />
        <rect x="122" y="10" width="62" height="38" rx="19" fill="white" stroke={INK} strokeWidth={SW} />
        <motion.path
          d="M153 40 C143 32 138 27 138 22 C138 17 142 14 146 14 C149 14 151 16 153 19 C155 16 157 14 160 14 C164 14 168 17 168 22 C168 27 163 32 153 40 Z"
          fill={ACCENT}
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
          initial={false}
          animate={still ? {} : { scale: [1, 1.18, 1] }}
          style={{ transformOrigin: "153px 26px" }}
          transition={loop(1.2)}
        />
      </motion.g>
    </svg>
  );
}

/** 03 · Design with intent: a pen tool drawing a bezier curve */
function Design({ still }: { still: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="size-full overflow-visible" aria-hidden>
      <path d="M28 98 C30 54 66 26 108 30 C152 34 176 72 168 112 C160 156 124 178 88 172 C50 166 26 140 28 98 Z" fill={PEACH} />
      {/* curve being drawn */}
      <motion.path
        d="M36 150 C60 80 120 160 150 70"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        initial={false}
        animate={still ? { pathLength: 1 } : { pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.45, 0.8, 1] }}
      />
      {/* bezier handles */}
      <path d="M22 118 L52 182" stroke={INK} strokeWidth="3" strokeDasharray="2 5" strokeLinecap="round" />
      <rect x="29" y="143" width="14" height="14" rx="2" fill="white" stroke={INK} strokeWidth="4" />
      <circle cx="22" cy="118" r="5" fill={ACCENT} stroke={INK} strokeWidth="3" />
      <circle cx="52" cy="182" r="5" fill={ACCENT} stroke={INK} strokeWidth="3" />
      {/* pen nib */}
      <motion.g
        initial={false}
        animate={still ? {} : { rotate: [-4, 4, -4], y: [0, -4, 0] }}
        style={{ transformOrigin: "150px 70px" }}
        transition={loop(2.8)}
      >
        {/* nib drawn pointing down from its tip, then tilted */}
        <g transform="translate(150 70) rotate(35)">
          <path d="M0 0 L-20 -34 L-15 -58 H15 L20 -34 Z" fill={ACCENT} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M0 -2 V-28" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-33" r="5.5" fill={CREAM} stroke={INK} strokeWidth="3.5" />
          <rect x="-19" y="-76" width="38" height="18" rx="4" fill={CREAM} stroke={INK} strokeWidth={SW} />
        </g>
      </motion.g>
    </svg>
  );
}

/** 04 · Prototype with AI: a phone with AI sparkles and a tap */
function Prototype({ still }: { still: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="size-full overflow-visible" aria-hidden>
      <path d="M32 100 C28 56 66 26 106 30 C150 34 174 70 168 110 C162 154 128 178 90 174 C50 170 34 142 32 100 Z" fill={PEACH} />
      <motion.g
        initial={false}
        animate={still ? {} : { rotate: [-3, 3, -3] }}
        style={{ transformOrigin: "92px 110px" }}
        transition={loop(3)}
      >
        {/* phone */}
        <rect x="52" y="38" width="80" height="140" rx="16" fill={ACCENT} stroke={INK} strokeWidth={SW} />
        <rect x="62" y="54" width="60" height="96" rx="6" fill={CREAM} stroke={INK} strokeWidth="4" />
        <rect x="80" y="44" width="24" height="5" rx="2.5" fill={INK} />
        <rect x="70" y="64" width="44" height="24" rx="4" fill={PEACH} stroke={INK} strokeWidth="3" />
        <rect x="70" y="96" width="34" height="6" rx="3" fill={INK} />
        <rect x="70" y="108" width="24" height="6" rx="3" fill={INK} opacity="0.35" />
        <rect x="70" y="128" width="44" height="14" rx="7" fill={ACCENT} stroke={INK} strokeWidth="3" />
        <circle cx="92" cy="164" r="5" fill={CREAM} stroke={INK} strokeWidth="3" />
      </motion.g>
      {/* tap */}
      <motion.circle
        cx="104"
        cy="135"
        r="8"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        initial={false}
        animate={still ? { opacity: 0 } : { scale: [0.6, 2.2], opacity: [1, 0] }}
        style={{ transformOrigin: "104px 135px" }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut", repeatDelay: 0.5 }}
      />
      <path
        d="M104 135 V158 L110 152 L115 163 L120 161 L115 150 H124 Z"
        fill="white"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* AI sparkles */}
      <motion.path
        d="M158 28 C160 44 164 48 180 50 C164 52 160 56 158 72 C156 56 152 52 136 50 C152 48 156 44 158 28 Z"
        fill={ACCENT}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
        initial={false}
        animate={still ? {} : { scale: [1, 0.78, 1], rotate: [0, 20, 0] }}
        style={{ transformOrigin: "158px 50px" }}
        transition={loop(2)}
      />
      <motion.path
        d="M170 86 C171 93 173 95 180 96 C173 97 171 99 170 106 C169 99 167 97 160 96 C167 95 169 93 170 86 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
        initial={false}
        animate={still ? {} : { scale: [0.7, 1.1, 0.7] }}
        style={{ transformOrigin: "170px 96px" }}
        transition={loop(1.6, 0.5)}
      />
    </svg>
  );
}

const visuals = [Problem, User, Design, Prototype];

export default function StepVisual({ index, tilt }: { index: number; tilt: number }) {
  const reduce = useReducedMotion() ?? false;
  const Visual = visuals[index];
  return (
    <motion.div
      className="order-first w-[92px] shrink-0 sm:w-[150px] lg:order-none lg:w-[230px]"
      initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: 0 }}
      whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ type: "spring", stiffness: 260, damping: 14 }}
    >
      <div className="aspect-square">
        <Visual still={reduce} />
      </div>
    </motion.div>
  );
}
