"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/*
 * All work: projects that aren't on the homepage. Simple tiles (screen on a soft tint,
 * title + label below). No case studies; each card opens the live website.
 */
const projects = [
  { name: "Ignite AI Buildathon", meta: "Event website · AI hackathon", img: "/projects/thumbs/iaib-shot-v2.webp", tone: "#fdeeec", href: "https://sot.upgrad.com/events/iaib" },
  { name: "GrowthAxis Ventures", meta: "Business website · Education growth", img: "/projects/thumbs/gav-shot.webp", tone: "#f1f0fb", href: "https://growth-axis-venture.vercel.app/" },
  { name: "Adya AI Calling Agent", meta: "AI product · Website", img: "/projects/thumbs/call-shot.webp", tone: "#eeeffc", href: "https://callingagent-smoky.vercel.app/" },
];

export default function AllWork() {
  const reduce = useReducedMotion();
  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
        {projects.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.name}, live website`}
            className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-ink shadow-[6px_6px_0_var(--color-ink)] transition-[translate,box-shadow] duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[9px_9px_0_var(--color-ink)]" style={{ background: p.tone }}>
              {/* Mac-style browser window, like the Capstone card */}
              <div className="absolute inset-x-[8%] top-[13%] -rotate-2 overflow-hidden rounded-lg bg-white shadow-[0_0_0_1px_rgba(20,20,20,0.06),0_24px_44px_-20px_rgba(20,20,20,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[3%] group-hover:-rotate-1">
                <div className="flex h-[max(14px,4.2%)] items-center gap-[5px] border-b border-ink/10 bg-[#f3f3f1] px-[10px] py-[5px]">
                  <span className="size-[7px] rounded-full bg-[#ff5f57]" />
                  <span className="size-[7px] rounded-full bg-[#febc2e]" />
                  <span className="size-[7px] rounded-full bg-[#28c840]" />
                </div>
                <Image
                  src={p.img}
                  alt={p.name}
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 90vw"
                  className="block h-auto w-full"
                />
              </div>
              <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[12px] font-semibold text-paper opacity-0 transition-all duration-300 group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0">
                Visit website
                <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                  <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <h3 className="mt-4 px-0.5 text-[17px] leading-snug font-bold text-ink transition-colors group-hover:text-accent sm:text-lg">{p.name}</h3>
            <p className="mt-0.5 px-0.5 text-[14px] text-ink/55">{p.meta}</p>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
