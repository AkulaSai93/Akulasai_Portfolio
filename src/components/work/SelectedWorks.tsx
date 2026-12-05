"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import SplitHeading from "@/components/SplitHeading";

/*
 * "Work that shipped" — same card layout as the Figma design (node 240:703):
 * 4:5 cards in a 3-column grid, content at the top (category • sub-category,
 * bold title, description) and the visual rising from the bottom edge.
 * The thumbnail inside each card is composed in code: a soft grainy gradient in
 * the project's brand tint, the device mockup, and floating UI cards with real
 * details from the screens. Sized in container units so it scales with the card.
 */

type Project = {
  href?: string; // case study page
  category: [string, string];
  title: string;
  desc: string;
  bg: string; // grainy gradient base
  accent: string;
  device: { src: string; w: number; h: number; className: string };
  left: ReactNode;
  right: ReactNode;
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

/* floating UI cards */
const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[max(10px,2.6cqw)] bg-white/95 p-[max(8px,2.4cqw)] text-ink shadow-[0_18px_40px_-18px_rgba(20,20,20,0.4)] ${className}`}>
    {children}
  </div>
);
const Tick = ({ color }: { color: string }) => (
  <span className="grid size-[max(12px,3cqw)] shrink-0 place-items-center rounded-full text-white" style={{ background: color }}>
    <svg viewBox="0 0 12 12" className="size-[60%]" aria-hidden>
      <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);
const Stat = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <div>
    <p className="text-[max(14px,4cqw)] leading-none font-bold" style={{ color }}>{value}</p>
    <p className="mt-1 text-[max(9px,2cqw)] text-ink/55">{label}</p>
  </div>
);
const T = "text-[max(10px,2.25cqw)] leading-snug";

const projects: Project[] = [
  {
    href: "/work/erp24k",
    category: ["Enterprise Software", "ERP Application"],
    title: "ERP24K Jewellery ERP",
    desc: "Designed a comprehensive ERP application that helps jewellery retailers manage inventory, billing, sales, customer relationships, accounting, and day-to-day operations from a single platform.",
    bg: gradient("#e6f5fe", "#5cc4ff", "#c4eaff", "#009ef7aa"), // ERP24K brand blue
    accent: "#009ef7",
    device: { src: "/projects/thumbs/erp24k-erp.webp", w: 1599, h: 1101, className: "bottom-[-8cqw] w-[108%]" },
    left: (
      <Card className="w-[46cqw] -rotate-2">
        <p className={`${T} font-bold`}>Modules</p>
        <div className="mt-[1cqw] flex flex-wrap gap-[0.8cqw]">
          {["Inventory", "Billing", "Sales", "Accounting"].map((t) => (
            <span key={t} className="rounded-full bg-[#fbf0d9] px-[1.4cqw] py-[0.5cqw] text-[max(9px,1.9cqw)] font-medium text-[#8a5f10]">
              {t}
            </span>
          ))}
        </div>
      </Card>
    ),
    right: (
      <Card className="w-[34cqw] rotate-3">
        <p className={`${T} font-bold`}>Works on</p>
        <p className={`${T} text-ink/70`}>Desktop, tablet and mobile</p>
      </Card>
    ),
  },
  {
    href: "/work/projectbuilder-pro",
    category: ["EdTech Platform", "AI Learning"],
    title: "ProjectBuilder Pro",
    desc: "Designed an AI-powered platform where developers pick real-world projects, build them in an AI-assisted workspace, get an engineering review and earn a certificate.",
    bg: gradient("#f3f9e1", "#d4ff5c", "#ebf8c8", "#8fbf1faa"), // ProjectBuilder Pro lime
    accent: "#4d7a00",
    device: { src: "/case-studies/projectbuilder-pro/workspace-ai.webp", w: 1440, h: 970, className: "bottom-[-10cqw] w-[120%]" },
    left: (
      <Card className="w-[40cqw] -rotate-3">
        <p className={`${T} font-bold`}>BuildSpace AI</p>
        <p className={`${T} text-ink/70`}>Hints before answers</p>
      </Card>
    ),
    right: (
      <Card className="w-[36cqw] rotate-2">
        <p className={`${T} font-bold`}>All 8 tests passed</p>
      </Card>
    ),
  },
  {
    href: "/work/capstone",
    category: ["Travel", "Flight Booking"],
    title: "Capstone Flight Booking",
    desc: "Designed a flight booking website that takes travellers from search to seat in four steps, plus the admin panel that runs flights, bookings, refunds and the site's theme.",
    bg: gradient("#eaf0f8", "#8fb0da", "#d3e1f2", "#335988aa"), // Capstone blue
    accent: "#335988",
    device: { src: "/case-studies/capstone/results.webp", w: 1440, h: 1060, className: "bottom-[-10cqw] w-[120%]" },
    left: (
      <Card className="w-[40cqw] -rotate-3">
        <p className={`${T} font-bold`}>DEL → BOM</p>
        <p className={`${T} text-ink/70`}>Non-stop · 2h 20m</p>
      </Card>
    ),
    right: (
      <Card className="w-[36cqw] rotate-2">
        <p className={`${T} font-bold`}>Seat 4A selected</p>
      </Card>
    ),
  },
  {
    href: "/work/fde",
    category: ["EdTech", "Website + LMS"],
    title: "FDE Program",
    desc: "Designed the website and learning platform for upGrad's AI Forward Deployed Engineer program, from free videos to a ₹99 unlock, projects, streaks and a certificate.",
    bg: gradient("#fbecea", "#ff8a80", "#f8d3cf", "#d3202aaa"), // upGrad red
    accent: "#d3202a",
    device: { src: "/case-studies/fde/dashboard-v2.webp", w: 1512, h: 1425, className: "bottom-[-10cqw] w-[120%]" },
    left: (
      <Card className="w-[40cqw] -rotate-3">
        <p className={`${T} font-bold`}>11 day streak</p>
        <p className={`${T} text-ink/70`}>Keep it going</p>
      </Card>
    ),
    right: (
      <Card className="w-[36cqw] rotate-2">
        <p className={`${T} font-bold`}>64% complete</p>
      </Card>
    ),
  },
  {
    href: "/work/catalyst",
    category: ["EdTech", "Website + Engagement"],
    title: "uGSOT Catalyst",
    desc: "Designed the end-to-end website and engagement for upGrad's 2-year tech accelerator that students take alongside college, from the first scroll to the first live session.",
    bg: gradient("#fdf0ee", "#ffb4ad", "#fbd9d5", "#d71920aa"), // Catalyst red
    accent: "#d71920",
    device: { src: "/case-studies/catalyst/d-hero.webp", w: 1440, h: 900, className: "bottom-[-10cqw] w-[120%]" },
    left: (
      <Card className="w-[40cqw] -rotate-3">
        <p className={`${T} font-bold`}>₹1 Cr prize pool</p>
        <p className={`${T} text-ink/70`}>Hackathons every 6 months</p>
      </Card>
    ),
    right: (
      <Card className="w-[36cqw] rotate-2">
        <p className={`${T} font-bold`}>Tech Score 67</p>
      </Card>
    ),
  },
  {
    category: ["SaaS Platform", "WhatsApp Automation"],
    title: "WhatsApp Business Automation",
    desc: "Designed and developed the complete marketing website for Getikk, creating a modern, responsive, and conversion-focused experience that effectively communicates the product's value.",
    bg: gradient("#e6f4ee", "#5fd3ae", "#bdeedc", "#167a69aa"),
    accent: "#167a69",
    device: { src: "/projects/thumbs/getikk.webp", w: 1418, h: 1112, className: "bottom-[-14cqw] w-[100%]" },
    left: (
      <Card className="w-[40cqw] -rotate-3">
        <p className={`${T} font-bold`}>Hello Akhil,</p>
        <p className={`${T} text-ink/70`}>Welcome to Shree Jewellers!</p>
      </Card>
    ),
    right: (
      <Card className="w-[42cqw] rotate-2 space-y-[1cqw]">
        {["View Latest Collection", "Track My Order"].map((t) => (
          <p key={t} className={`${T} flex items-center gap-[1.2cqw] rounded-md bg-[#eef6f2] px-[1.4cqw] py-[0.9cqw] font-medium`}>
            <Tick color="#167a69" />
            {t}
          </p>
        ))}
      </Card>
    ),
  },
  {
    category: ["Jewellery SaaS", "Marketing Website"],
    title: "ERP24K Jewellery Schemes",
    desc: "Designed a conversion-focused marketing website that showcases ERP24K's digital jewellery savings scheme platform with a modern, user-centric experience.",
    bg: gradient("#e8f0fc", "#7fb0ff", "#cfe2ff", "#2f7de1aa"),
    accent: "#2f7de1",
    device: { src: "/projects/thumbs/erp24k-schemes.webp", w: 1600, h: 556, className: "bottom-[4cqw] w-[150%]" },
    left: (
      <Card className="w-[44cqw] -rotate-3 space-y-[0.9cqw]">
        {["No Joining Fee", "No Hidden Charges"].map((t) => (
          <p key={t} className={`${T} flex items-center gap-[1.2cqw] font-medium`}>
            <Tick color="#2f7de1" />
            {t}
          </p>
        ))}
      </Card>
    ),
    right: (
      <Card className="w-[30cqw] rotate-3 text-center">
        <p className="text-[max(20px,7cqw)] leading-none font-bold text-[#2f7de1]">0%</p>
        <p className={`${T} mt-[0.8cqw] font-medium`}>No fees. No hassles.</p>
      </Card>
    ),
  },
  {
    category: ["EdTech Platform", "Website Design"],
    title: "India's First Job-Focused Learning Platform",
    desc: "Designed a modern website that showcases job-focused learning programs, career acceleration, and industry partnerships through an engaging and conversion-driven digital experience.",
    bg: gradient("#fcf5dc", "#ffd84d", "#ffeeaa", "#f6c624cc"),
    accent: "#c79a00",
    device: { src: "/projects/thumbs/learning-platform.webp", w: 1600, h: 907, className: "bottom-[-16cqw] w-[122%]" },
    left: (
      <Card className="w-[30cqw] -rotate-3">
        <Stat value="4.5/5" label="2000+ reviews" color="#c79a00" />
      </Card>
    ),
    right: (
      <Card className="flex w-[44cqw] rotate-2 justify-between gap-[2cqw]">
        <Stat value="5000+" label="Enrolled" color="#141414" />
        <Stat value="350+" label="Placed" color="#c79a00" />
      </Card>
    ),
  },
  {
    category: ["EdTech Platform", "Website Design"],
    title: "upGrad School of Technology",
    desc: "Crafted a modern, conversion-focused website that showcases engineering programs, student success, and career opportunities through an intuitive user experience.",
    bg: gradient("#fbe9e9", "#ff7a7a", "#ffd0d0", "#d9000faa"),
    accent: "#d9000f",
    device: { src: "/projects/thumbs/upgrad-sot.webp", w: 1600, h: 908, className: "bottom-[-16cqw] w-[122%]" },
    left: (
      <Card className="w-[42cqw] -rotate-3">
        <p className={`${T} font-bold`}>
          AI-First B.Tech in <span className="text-[#d9000f]">Computer Science</span>
        </p>
      </Card>
    ),
    right: (
      <Card className="w-[40cqw] rotate-2">
        <p className={`${T} text-ink/70`}>By minds who worked at</p>
        <p className={`${T} font-bold`}>Google · Microsoft · Meta</p>
      </Card>
    ),
  },
  {
    category: ["Sustainability Platform", "Product Design"],
    title: "RenewBin",
    desc: "Designed a digital platform that simplifies waste collection, recycling, and sustainability tracking through an intuitive and user-friendly experience.",
    bg: gradient("#e6f2e9", "#6fcf8f", "#c8ecd2", "#2a6a43aa"),
    accent: "#2a6a43",
    device: { src: "/projects/thumbs/renewbin.webp", w: 1444, h: 1032, className: "bottom-[-10cqw] w-[106%]" },
    left: (
      <Card className="w-[36cqw] -rotate-3">
        <p className={`${T} font-bold`}>Recycle at home</p>
        <span className="mt-[1cqw] inline-block rounded-full bg-[#2a6a43] px-[1.8cqw] py-[0.7cqw] text-[max(9px,1.9cqw)] font-medium text-white">
          Book a pickup
        </span>
      </Card>
    ),
    right: (
      <Card className="w-[40cqw] rotate-3">
        <p className={`${T} font-bold`}>Challenge</p>
        <p className={`${T} text-ink/70`}>Recycle 15 kg of plastic, earn 100 points</p>
      </Card>
    ),
  },
];

const SHOW_VISUALS = false; // device mockups + floating cards on each card

const REVEAL = [0.215, 0.61, 0.355, 1] as const; // power3.out

function Float({ children, className, delay }: { children: ReactNode; className: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute z-20 ${className}`}
      animate={reduce ? undefined : { y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const p = project;

  return (
    <motion.article
      className="group @container relative aspect-[472/690] overflow-hidden rounded-[12px] text-ink sm:aspect-[472/640] lg:aspect-[472/590]"
      style={{ background: p.bg }}
      initial={reduce ? false : { clipPath: "inset(30% 30% 30% 30% round 36px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 12px)", opacity: 1 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.1, ease: REVEAL, delay: (index % 3) * 0.1 }}
    >
      {p.href && (
        <span className="absolute top-[max(14px,4cqw)] right-[max(14px,4cqw)] z-30 flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:text-sm">
          View case study
          <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
            <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
      {/* grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.3] mix-blend-overlay" style={{ backgroundImage: NOISE }} />

      {/* visuals hidden for now (to be redesigned); flip SHOW_VISUALS to bring them back */}
      {SHOW_VISUALS && (
        <>
        {/* device rising from the bottom edge */}
        <div className={`absolute left-1/2 -translate-x-1/2 transition-transform duration-700 ease-out group-hover:-translate-y-[3%] ${p.device.className}`}>
          <Image src={p.device.src} alt="" width={p.device.w} height={p.device.h} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 110vw" className="h-auto w-full" />
        </div>

        {/* floating UI cards */}
        <Float className="bottom-[46cqw] left-[4%] transition-transform duration-500 group-hover:-translate-x-[4%]" delay={0}>
          {p.left}
        </Float>
        <Float className="right-[4%] bottom-[18cqw] transition-transform duration-500 group-hover:translate-x-[4%]" delay={1.2}>
          {p.right}
        </Float>
        </>
      )}

      {/* content (Figma: 30px inset, 21px gap, 12px gap inside) */}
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
            <Link key={p.title} href={p.href} aria-label={`${p.title} case study`} className="block rounded-[12px]">
              <ProjectCard project={p} index={i} />
            </Link>
          ) : (
            <ProjectCard key={p.title} project={p} index={i} />
          ),
        )}
      </div>
    </section>
  );
}
