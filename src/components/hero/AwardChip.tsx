"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type Award = {
  rank: string; // "1st", "2nd"…
  label: string; // text on the chip
  event: string;
  detail: string;
  medal: string; // classes for the rank circle
  badge: string; // classes for the "1st Prize" badge pinned to the chip
  metal: string; // medal colour inside the chip (gold / silver)
};

/** Hackathon wins — each one becomes its own chip in the hero. */
export const awards: Award[] = [
  {
    rank: "1st",
    label: "Hackathon Winner",
    event: "Tutedude UI/UX Design Hackathon",
    detail: "Sep 2026 · ₹20,000 prize",
    medal: "bg-accent text-paper",
    badge: "bg-accent text-paper border-ink",
    metal: "#F5B82E",
  },
  {
    rank: "2nd",
    label: "Hackathon Winner",
    event: "Upslide Studio Design Hackathon",
    detail: "Apr 2025 · RTA m-Wallet redesign",
    medal: "bg-ink text-paper",
    badge: "bg-white text-ink border-ink",
    metal: "#C9CED6",
  },
];

/**
 * A black chip; hover it (or tap on phones) and a small popup with the win's
 * details appears right below it.
 */
export default function AwardChip({
  award,
  className = "",
  rotate = -4,
  delay = 1.1,
  popupClass = "left-0",
}: {
  award: Award;
  className?: string;
  rotate?: number;
  delay?: number;
  popupClass?: string; // which edge the details card lines up with
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className={`absolute z-30 ${className}`}
      initial={{ opacity: 0, scale: 0.4, rotate: rotate - 10 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ type: "spring", stiffness: 300, damping: 16, delay }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        aria-label={`${award.rank} place, ${award.event}, ${award.detail}`}
        className="relative flex items-center gap-1.5 cursor-pointer rounded-full bg-ink px-3 py-1.5 text-xs leading-tight font-medium whitespace-nowrap text-paper shadow-lg transition-transform duration-200 select-none hover:scale-105 sm:px-[18px] sm:py-[9px] sm:text-base"
      >
        <Medal color={award.metal} rank={award.rank.replace(/\D/g, "")} />
        {award.label}
        {/* prize badge pinned to the chip's top-right corner */}
        <span
          aria-hidden
          className={`absolute -top-3 -right-2.5 rotate-6 rounded-full border-2 px-2 py-0.5 text-[10px] leading-none font-bold whitespace-nowrap uppercase shadow-[2px_2px_0_var(--color-ink)] sm:-top-3.5 sm:-right-3 sm:px-2.5 sm:py-1 sm:text-xs ${award.badge}`}
        >
          {award.rank} Prize
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className={`absolute top-full mt-2 flex ${popupClass} w-max max-w-[min(78vw,300px)] items-center gap-3 rounded-2xl border-2 border-ink bg-white px-3.5 py-3 shadow-[4px_4px_0_var(--color-ink)]`}
            role="status"
          >
            <span className={`grid size-10 shrink-0 place-items-center rounded-full font-display text-sm uppercase ${award.medal}`}>
              {award.rank}
            </span>
            <span className="min-w-0 text-[13px] leading-snug text-ink">
              <span className="block font-bold">{award.event}</span>
              <span className="block text-ink/60">{award.detail}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/** Small medal badge (ribbon + disc with the place number) shown inside the chip. */
function Medal({ color, rank }: { color: string; rank: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 28" className="size-4 shrink-0 sm:size-5">
      <path d="M6 1h5l3 9H9z" fill="#E8542A" />
      <path d="M18 1h-5l-3 9h5z" fill="#F07A55" />
      <circle cx="12" cy="18" r="8" fill={color} stroke="#fff" strokeWidth="1.5" />
      <text x="12" y="21.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1a1a1a">
        {rank}
      </text>
    </svg>
  );
}
