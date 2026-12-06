"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import Header from "./Header";
import HeroLine from "./HeroLine";
import AwardChip, { awards } from "./AwardBadge";
import Mascot from "./Mascot";
import Marquee from "./Marquee";

const lines = ["Designing for humans,", "not screens"];
const phoneLines = ["Designing", "for humans,", "not screens"];

export default function Hero() {
  const section = useRef<HTMLElement>(null);

  return (
    <section
      ref={section}
      id="home"
      className="relative flex min-h-dvh flex-col overflow-x-clip bg-paper"
      aria-labelledby="hero-title"
    >
      <Header />
      <HeroLine sectionRef={section} />

      {/* Headline */}
      <div className="relative z-20 mx-auto mt-16 w-fit px-3 sm:mt-20 sm:px-4">
        <h1
          id="hero-title"
          aria-label="Designing for humans, not screens"
          className="text-center font-display text-[17vw] leading-[0.84] text-accent uppercase md:text-[7.4vw]"
        >
          {phoneLines.map((line, i) => (
            <span key={`p-${line}`} aria-hidden className="-mb-[0.1em] block overflow-hidden pb-[0.1em] md:hidden">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
          {lines.map((line, i) => (
            <span key={line} aria-hidden className="-mb-[0.1em] hidden overflow-hidden pb-[0.1em] md:block">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* chips sit in the headline's empty gaps (like Two26) so the words stay readable */}
        <motion.span
          initial={{ scale: 0, opacity: 0, rotate: -14 }}
          animate={{ scale: 1, opacity: 1, rotate: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.95 }}
          className="absolute -top-[17%] right-[1%] z-30 rounded-full bg-ink px-3 py-1.5 text-xs leading-tight font-medium whitespace-nowrap text-paper shadow-lg select-none md:-top-[20%] md:right-auto md:left-[56%] sm:px-[18px] sm:py-[9px] sm:text-base"
        >
          Visual Designer
        </motion.span>
        {/* hackathon wins: hover (or tap) a chip to see the details */}
        <AwardChip
          award={awards[0]}
          rotate={-5}
          delay={1.05}
          className="top-[106%] left-[1%] md:top-[64%] md:left-auto md:right-[1%]"
        />
        <AwardChip
          award={awards[1]}
          rotate={5}
          delay={1.2}
          className="top-[106%] right-[1%] md:top-[58%] md:right-auto md:left-[1%]"
          popupClass="right-0 md:right-auto md:left-0"
        />
      </div>

      {/* Mascot */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.8 }}
          className="w-full"
        >
          <Mascot className="mx-auto mt-16 h-[clamp(320px,32vw,470px)] sm:mt-6" />
        </motion.div>
      </div>

      <div className="relative mt-8 mb-10 sm:mb-12">
        <Marquee />
      </div>
    </section>
  );
}
