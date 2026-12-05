"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type Award = {
  rank: string; // "1st", "2nd"…
  label: string; // text on the chip
  event: string;
  detail: string;
  medal: string; // classes for the rank circle
};

/** Hackathon wins — each one becomes its own chip in the hero. */
export const awards: Award[] = [
  {
    rank: "1st",
    label: "Hackathon Winner · 1st",
    event: "Tutedude UI/UX Design Hackathon",
    detail: "Sep 2026 · ₹20,000 prize",
    medal: "bg-accent text-paper",
  },
  {
    rank: "2nd",
    label: "Hackathon Winner · 2nd",
    event: "Upslide Studio Design Hackathon",
    detail: "Apr 2025 · RTA m-Wallet redesign",
    medal: "bg-ink text-paper",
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
        className="block cursor-pointer rounded-full bg-ink px-3 py-1.5 text-xs leading-tight font-medium whitespace-nowrap text-paper shadow-lg transition-transform duration-200 select-none hover:scale-105 sm:px-[18px] sm:py-[9px] sm:text-base"
      >
        {award.label}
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
