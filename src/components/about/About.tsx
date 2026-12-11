"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,

} from "motion/react";
import PhotoFeature from "./PhotoFeature";

const STATEMENT =
  "From taking products from problem statement to coded prototype in under 48 hours, to designing across SaaS, EdTech, enterprise and mobile, I turn complex problems into intuitive experiences people love. As a Product Designer, I own the whole process, using AI tools and frontend code to bridge design and development without compromising the experience.";

const experience = [
  {
    company: "upGrad School of Technology",
    logo: "/logos/upgrad.webp",
    logoBg: "bg-white",
    role: "UI/UX Designer",
    period: "Dec 2025 — Present",
    current: true,
  },
  {
    company: "Cixcent Technologies Private Limited",
    logo: "/logos/cixcent.webp",
    logoBg: "bg-black",
    role: "UI/UX Designer",
    period: "May 2025 — Dec 2025",
    current: false,
  },
  {
    company: "Sutherland Global Services Pvt Ltd",
    logo: "/logos/sutherland.webp",
    logoBg: "bg-white",
    role: "Associate (Spotify)",
    period: "Nov 2023 — Dec 2023",
    current: false,
  },
];


const FAINT = "color-mix(in srgb, var(--color-accent) 28%, transparent)";
const LEAD = "var(--color-accent)";
const DONE = "var(--color-ink)";
const LEAD_CHARS = 14; // length of the orange band that leads the fill

// key phrases that finish in the brand colour instead of black
const HIGHLIGHTS = [
  "problem statement to coded prototype in under 48 hours",
  "Product Designer",
  "own the whole process",
  "AI tools and frontend code",
];

/** Indexes of the words (in STATEMENT.split(" ")) that belong to a highlight phrase. */
function highlightedWords(words: string[]) {
  const clean = (w: string) => w.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
  const set = new Set<number>();
  for (const phrase of HIGHLIGHTS) {
    const parts = phrase.split(" ").map(clean);
    for (let i = 0; i + parts.length <= words.length; i++) {
      if (parts.every((p, k) => clean(words[i + k]) === p)) parts.forEach((_, k) => set.add(i + k));
    }
  }
  return set;
}

/**
 * Two26-style statement: the section pins to the screen and the paragraph
 * fills in character by character (faint → orange → black) as you scroll.
 */
function PinnedStatement() {
  const wrap = useRef<HTMLDivElement>(null);
  const chars = useRef<HTMLSpanElement[]>([]);
  const filled = useRef(-1);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });

  const words = STATEMENT.split(" ");
  const total = STATEMENT.replace(/ /g, "").length;
  const hlWords = highlightedWords(words);
  // per-letter flag: true for letters of key phrases (punctuation stays black)
  const hlChars = words.flatMap((word, w) => [...word].map((ch) => hlWords.has(w) && /[\p{L}\p{N}]/u.test(ch)));

  const paint = (p: number) => {
    // finish filling a little before the pin releases, so the full text can be read
    const n = Math.round(Math.min(1, p / 0.85) * (total + LEAD_CHARS));
    if (n === filled.current) return;
    filled.current = n;
    chars.current.forEach((el, i) => {
      if (!el) return;
      const done = hlChars[i] ? LEAD : DONE;
      el.style.color = i < n - LEAD_CHARS ? done : i < n ? LEAD : FAINT;
    });
  };

  useMotionValueEvent(scrollYProgress, "change", paint);
  useEffect(() => {
    paint(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let idx = 0;
  return (
    <div ref={wrap} className={reduce ? "" : "relative h-[170vh] sm:h-[260vh]"}>
      <div
        className={`flex flex-col items-center justify-center px-3 sm:px-6 ${reduce ? "py-28" : "sticky top-0 h-dvh"}`}
      >
        <h2 id="about-title" className="text-center text-sm font-medium tracking-[0.08em] text-ink uppercase sm:text-lg">
          Hello, I&rsquo;m Sai
        </h2>
        <div className="relative mx-auto mt-5 max-w-[1240px] sm:mt-10">
        <p className="mx-auto max-w-[1240px] text-center text-[min(8.4vw,4.3dvh)] leading-[1.04] sm:text-[clamp(1.55rem,min(4.9vw,7.4vh),4.5rem)] sm:leading-[1.06] font-bold tracking-[-0.02em]">
          {reduce ? (
            words.map((word, w) => (
              <Fragment key={w}>
                <span className={hlWords.has(w) ? "text-accent" : "text-ink"}>{word}</span>
                {w < words.length - 1 ? " " : ""}
              </Fragment>
            ))
          ) : (
            words.map((word, w) => (
              <Fragment key={w}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((ch) => {
                  const i = idx++;
                  return (
                    <span
                      key={i}
                      ref={(el) => {
                        if (el) chars.current[i] = el;
                      }}
                      style={{ color: FAINT }}
                      className="transition-colors duration-150"
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
              {w < words.length - 1 ? " " : ""}
              </Fragment>
            ))
          )}
        </p>
        </div>
      </div>
    </div>
  );
}

/** Company logo tile (wide, to fit wordmarks); shows the first letter if the file is missing. */
function CompanyLogo({ src, company, bg }: { src: string; company: string; bg: string }) {
  const [failed, setFailed] = useState(false);
  const box = "grid h-12 w-24 shrink-0 place-items-center overflow-hidden rounded-md border-2 border-ink sm:h-20 sm:w-44";
  if (failed) {
    return (
      <span className={`${box} bg-ink font-sans text-2xl font-bold text-paper uppercase sm:text-3xl`} aria-hidden>
        {company.charAt(0)}
      </span>
    );
  }
  return (
    <span className={`${box} ${bg} px-2.5 py-2`}>
      <Image
        src={src}
        alt={`${company} logo`}
        width={240}
        height={96}
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip bg-paper pb-10 sm:pb-12">
      {/* Statement: pinned, fills in character by character */}
      <PinnedStatement />

      <div className="px-4 sm:px-6">
      {/* Photo with curved band */}
      <PhotoFeature />

      {/* Experience */}
      <div className="mx-auto mt-12 max-w-5xl sm:mt-20">
        <h3 className="text-xs font-medium tracking-[0.2em] text-ink uppercase sm:text-sm">Experience</h3>
        <ul className="mt-6 border-b-2 border-ink">
          {experience.map((job, i) => (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-1 gap-2 border-t-2 border-ink py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:py-8"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <CompanyLogo src={job.logo} company={job.company} bg={job.logoBg} />
                <div className="min-w-0">
                <p className="font-sans text-[clamp(1.05rem,2.1vw,1.9rem)] leading-[1.1] font-bold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent">
                  {job.company}
                </p>
                <p className="mt-1 text-sm text-ink/70 sm:mt-2 sm:text-lg">{job.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pl-28 sm:justify-end sm:pl-0">
                {job.current && (
                  <span className="rounded-full bg-accent px-3 py-1 text-xs leading-tight font-semibold tracking-wider text-paper uppercase">
                    Now
                  </span>
                )}
                <span className="text-sm font-medium text-ink/70 tabular-nums sm:text-base">{job.period}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
      </div>
    </section>
  );
}
