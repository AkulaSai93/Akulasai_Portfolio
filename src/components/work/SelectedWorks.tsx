"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import SplitHeading from "@/components/common/SplitHeading";
import { isLockedHref } from "@/components/case-study/projects";

/*
 * "Work that shipped": cards in a 3-column grid (Figma node 240:703).
 * Text at the top (category • sub-category, title, description), the card
 * artwork below it. Sized in container units so it scales with the card.
 */

type Project = {
  category: [string, string];
  title: string;
  desc: string;
  accent: string;
  href?: string; // case study page
  /** card artwork, split so text never overlaps it:
   *  `top` = plain gradient behind the text (stretches to fit), `strip` = the visual below it */
  art?: { top: string; strip: string; w: number; h: number };
  /** no artwork yet: grainy gradient background + a big "Coming soon" */
  soon?: { bg: string };
};

// fine film grain laid over the gradients
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const gradient = (base: string, a: string, b: string, c: string) =>
  [
    `radial-gradient(70% 55% at 12% 88%, ${a} 0%, transparent 70%)`,
    `radial-gradient(60% 45% at 92% 10%, ${b} 0%, transparent 72%)`,
    `radial-gradient(80% 60% at 70% 105%, ${c} 0%, transparent 70%)`,
    base,
  ].join(", ");

const projects: Project[] = [
  {
    category: ["EdTech Platform", "Website Design"],
    title: "upGrad School of Technology",
    soon: { bg: gradient("#fbe9e9", "#ff7a7a", "#ffd0d0", "#d9000faa") },
    desc: "Crafted a modern, conversion-focused website that showcases engineering programs, student success, and career opportunities through an intuitive user experience.",
    accent: "#d9000f",
  },
  {
    href: "/work/erp24k",
    category: ["Enterprise Software", "ERP Application"],
    title: "ERP24K Jewellery ERP",
    desc: "Designed a comprehensive ERP application that helps jewellery retailers manage inventory, billing, sales, customer relationships, accounting, and day-to-day operations from a single platform.",
    accent: "#009ef7",
    art: { top: "/projects/thumbs/erp24k-top.webp", strip: "/projects/thumbs/erp24k-art.webp", w: 1200, h: 830 },
  },
  {
    href: "/work/catalyst",
    category: ["EdTech", "Website + Engagement"],
    title: "uGSOT Catalyst",
    desc: "Designed the end-to-end website and engagement for upGrad's 2-year tech accelerator that students take alongside college, from the first scroll to the first live session.",
    accent: "#d71920",
    art: { top: "/projects/thumbs/catalyst-top.webp", strip: "/projects/thumbs/catalyst-art.webp", w: 1200, h: 825 },
  },
  {
    href: "/work/aimerz",
    category: ["EdTech Platform", "Website Design"],
    title: "India's First Job-Focused Learning Platform",
    desc: "Designed a modern website that showcases job-focused learning programs, career acceleration, and industry partnerships through an engaging and conversion-driven digital experience.",
    accent: "#c79a00",
    art: { top: "/projects/thumbs/aimerz-top-v2.webp", strip: "/projects/thumbs/aimerz-art-v2.webp", w: 1200, h: 830 },
  },
  {
    href: "/work/capstone",
    category: ["Travel", "Flight Booking"],
    title: "Capstone Flight Booking",
    desc: "Designed a flight booking website that takes travellers from search to seat in four steps, plus the admin panel that runs flights, bookings, refunds and the site's theme.",
    accent: "#335988",
    art: { top: "/projects/thumbs/capstone-top.webp", strip: "/projects/thumbs/capstone-art.webp", w: 1200, h: 994 },
  },
  {
    href: "/work/fde",
    category: ["EdTech", "Website + LMS"],
    title: "FDE Program",
    desc: "Designed the website and learning platform for upGrad's AI Forward Deployed Engineer program, from free videos to a ₹99 unlock, projects, streaks and a certificate.",
    accent: "#d3202a",
    art: { top: "/projects/thumbs/fde-top-v5.webp", strip: "/projects/thumbs/fde-art-v5.webp", w: 1200, h: 725 },
  },
  {
    href: "/work/projectbuilder-pro",
    category: ["EdTech Platform", "AI Learning"],
    title: "ProjectBuilder Pro",
    desc: "Designed an AI-powered platform where developers pick real-world projects, build them in an AI-assisted workspace, get an engineering review and earn a certificate.",
    accent: "#4d7a00",
    art: { top: "/projects/thumbs/pbp-top-v5.webp", strip: "/projects/thumbs/pbp-art-v5.webp", w: 1200, h: 896 },
  },
  {
    href: "/work/citrus",
    category: ["SaaS", "Project Management"],
    title: "Citrus",
    desc: "Designed a lighter, Jira-style project management tool built around weekly sprints, team-owned tasks and five simple statuses, plus its website. Now in daily use.",
    accent: "#d9811c",
    art: { top: "/projects/thumbs/citrus-top-v2.webp", strip: "/projects/thumbs/citrus-art-v2.webp", w: 1200, h: 835 },
  },
  {
    href: "/work/getikk",
    category: ["SaaS Platform", "WhatsApp Automation"],
    title: "WhatsApp Business Automation",
    desc: "Designed and developed the complete marketing website for Getikk, creating a modern, responsive, and conversion-focused experience that effectively communicates the product's value.",
    accent: "#167a69",
    art: { top: "/projects/thumbs/getikk-top-v2.webp", strip: "/projects/thumbs/getikk-art-v2.webp", w: 1200, h: 845 },
  },
];

const REVEAL = [0.215, 0.61, 0.355, 1] as const; // power3.out

function CardText({ p }: { p: Project }) {
  return (
    <div className="relative z-10 flex flex-col items-start gap-[max(14px,4.45cqw)] p-[max(20px,6.36cqw)]">
      <p className="flex items-center gap-[max(8px,2.5cqw)] text-[max(14px,3.81cqw)] leading-normal whitespace-nowrap text-ink/80">
        <span>{p.category[0]}</span>
        <span aria-hidden className="size-[0.3em] rounded-full" style={{ background: p.accent }} />
        <span>{p.category[1]}</span>
      </p>
      <div className="flex flex-col gap-[max(8px,2.54cqw)]">
        <h3 className="text-[max(20px,5.08cqw)] leading-[1.15] font-bold tracking-[-0.01em]">{p.title}</h3>
        <p className="max-w-[82%] text-[max(13px,3.02cqw)] leading-[1.45] text-ink/70">{p.desc}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const locked = isLockedHref(p.href);

  return (
    <motion.article
      className={`group @container relative h-full w-full overflow-hidden rounded-3xl border-2 border-ink text-ink shadow-[6px_6px_0_var(--color-ink)] transition-[translate,box-shadow] duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_var(--color-ink)] ${p.art ? "flex flex-col" : "aspect-[472/690] sm:aspect-[472/640] lg:aspect-[472/590]"}`}
      style={p.soon ? { background: p.soon.bg } : undefined}
      // ends a little outside the card so the hard shadow isn't clipped
      initial={reduce ? false : { clipPath: "inset(30% 30% 30% 30% round 36px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(-14px -14px -14px -14px round 38px)", opacity: 1 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.1, ease: REVEAL, delay: (index % 3) * 0.1 }}
    >
      {p.href && !isLockedHref(p.href) && (
        <span className="absolute top-[max(14px,4cqw)] right-[max(14px,4cqw)] z-30 flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:text-sm">
          View case study
          <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
            <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}

      {locked && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-[max(12px,3.5cqw)] bg-white/50 p-[max(20px,7cqw)] text-center">
          <span className="grid size-14 place-items-center rounded-full bg-ink text-paper shadow-lg transition-transform duration-300 group-hover:scale-110 sm:size-16">
            <svg viewBox="0 0 24 24" className="size-6 sm:size-7" aria-hidden>
              <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
              <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </span>
          <p className="flex items-center gap-[max(8px,2.5cqw)] text-[max(13px,3.4cqw)] whitespace-nowrap text-ink/80">
            <span>{p.category[0]}</span>
            <span aria-hidden className="size-[0.3em] rounded-full" style={{ background: p.accent }} />
            <span>{p.category[1]}</span>
          </p>
          <h3 className="text-[max(20px,5.6cqw)] leading-[1.15] font-bold tracking-[-0.01em]">{p.title}</h3>
          <p className="max-w-[88%] text-[max(13px,3.2cqw)] leading-[1.45] text-ink/75">{p.desc}</p>
          <span className="mt-[max(4px,1cqw)] rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper sm:text-sm">Password protected</span>
        </div>
      )}

      <div aria-hidden={locked || undefined} className={locked ? "pointer-events-none flex h-full w-full flex-1 scale-105 flex-col blur-lg select-none" : "contents"}>
      {p.art ? (
        <>
          {/* text area: the artwork's own top gradient, stretched to fit the text */}
          <div className="relative flex-1" style={{ backgroundImage: `url(${p.art.top})`, backgroundSize: "100% 100%" }}>
            <CardText p={p} />
          </div>
          {/* the visual, always below the text */}
          <div className="relative -mt-px overflow-hidden">
            <Image
              src={p.art.strip}
              alt={`${p.title} preview`}
              width={p.art.w}
              height={p.art.h}
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw"
              className={`block h-auto w-full origin-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
            />
          </div>
        </>
      ) : (
        <>
          {/* film grain over the gradient */}
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.3] mix-blend-overlay" style={{ backgroundImage: NOISE }} />
          <CardText p={p} />
          {p.soon && (
            <p className="absolute bottom-0 left-0 z-10 p-[max(20px,6.36cqw)] font-display text-[15cqw] leading-[0.85] uppercase" style={{ color: p.accent }}>
              Coming
              <br />
              soon
            </p>
          )}
        </>
      )}
      </div>
    </motion.article>
  );
}

export default function SelectedWorks() {
  return (
    <section id="work" aria-labelledby="works-title" className="relative bg-paper px-3 pt-16 pb-24 sm:px-4 sm:pt-24 sm:pb-32">
      <SplitHeading
        id="works-title"
        className="px-2 text-center font-sans text-[clamp(1.6rem,8.4vw,6rem)] leading-[0.95] font-bold tracking-[-0.035em] whitespace-nowrap text-ink uppercase"
      >
        Work that shipped
      </SplitHeading>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {projects.map((p, i) =>
          p.href ? (
            <Link key={p.title} href={p.href} aria-label={`${p.title} case study${isLockedHref(p.href) ? " (password protected)" : ""}`} className="block rounded-3xl">
              <ProjectCard project={p} index={i} />
            </Link>
          ) : (
            <ProjectCard key={p.title} project={p} index={i} />
          ),
        )}
      </div>

      <div className="mt-12 flex justify-center sm:mt-16">
        <Link
          href="/work"
          className="group flex items-center gap-2 rounded-lg bg-ink py-2 pr-2 pl-5 text-[15px] font-semibold text-paper transition-transform hover:scale-[1.03] sm:text-base"
        >
          See all work
          <span className="grid size-8 place-items-center rounded-lg bg-accent transition-transform duration-300 group-hover:rotate-45">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
              <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
