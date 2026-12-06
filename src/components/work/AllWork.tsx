"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { allWork } from "@/components/case-study/projects";

type Group = "case" | "project" | "explore";
type Entry = { name: string; meta: string; img: string; w: number; h: number; tone: string; href?: string; group: Group; fit?: "cover" | "contain" };

const caseStudies: Entry[] = allWork
  .filter((w) => w.href.startsWith("/work/"))
  .map((w) => ({ name: w.name, meta: w.meta, img: w.img, w: w.w, h: w.h, tone: w.tone, href: w.href, group: "case" }));

const sot = allWork.find((w) => w.slug === "upgrad-sot");

const more: Entry[] = [
  ...(sot ? [{ name: sot.name, meta: sot.meta, img: sot.img, w: sot.w, h: sot.h, tone: sot.tone, group: "project" as const }] : []),
  { name: "ERP24K Jewellery Schemes", meta: "Jewellery SaaS · Marketing website", img: "/projects/thumbs/erp24k-schemes.webp", w: 1600, h: 556, tone: "#e3ecfb", group: "project" },
  { name: "RenewBin", meta: "Sustainability · Product design", img: "/projects/thumbs/renewbin.webp", w: 1444, h: 1032, tone: "#e3e9da", group: "project" },
  { name: "Spin & Clean", meta: "Laundry service · Mobile app", img: "/work/spin-clean.webp", w: 1600, h: 1029, tone: "#e6eef7", group: "project" },
];

const explorations: Entry[] = [
  { name: "RTA M-Wallet", meta: "Hackathon · App redesign", img: "/work/rta-wallet.webp", w: 900, h: 938, tone: "#eceef2", group: "explore", fit: "contain" },
  { name: "AI Chatbot for Healthcare", meta: "Conversational UI · Light + dark", img: "/work/health-chatbot.webp", w: 900, h: 1023, tone: "#f3ece0", group: "explore", fit: "contain" },
  { name: "Community Reporting App", meta: "Civic app · Mid to high fidelity", img: "/work/community-app.webp", w: 900, h: 899, tone: "#e3f1ea", group: "explore", fit: "contain" },
  { name: "Android Calculator Critique", meta: "UX critique · 4 brands compared", img: "/work/calculator.webp", w: 900, h: 875, tone: "#fbf1dc", group: "explore", fit: "contain" },
  { name: "Jewellery ERP Dashboard", meta: "Dashboard concept", img: "/work/jewellery-erp.webp", w: 900, h: 868, tone: "#fdecea", group: "explore", fit: "contain" },
];

const ALL = [...caseStudies, ...more, ...explorations];

const FILTERS: { key: "all" | Group; label: string }[] = [
  { key: "all", label: "All" },
  { key: "case", label: "Case studies" },
  { key: "project", label: "Projects" },
  { key: "explore", label: "Explorations" },
];

const countOf = (k: "all" | Group) => (k === "all" ? ALL.length : ALL.filter((e) => e.group === k).length);

function Card({ e, i }: { e: Entry; i: number }) {
  const reduce = useReducedMotion();
  const inner = (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.04 }}
      className="group h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg" style={{ background: e.tone }}>
        <Image
          src={e.img}
          alt={e.name}
          width={e.w}
          height={e.h}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`absolute transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            e.fit === "contain"
              ? "inset-0 size-full object-contain p-4 group-hover:scale-[1.04] sm:p-6"
              : "inset-x-[7%] top-[10%] h-[90%] w-[86%] rounded-t-lg object-cover object-top shadow-[0_18px_40px_-18px_rgba(20,20,20,0.35)] group-hover:-translate-y-[3%]"
          }`}
        />
        {e.href && (
          <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-[12px] font-semibold text-paper opacity-0 transition-all duration-300 group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0">
            View case study
            <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
              <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <div>
          <h3 className="text-[17px] leading-snug font-bold text-ink transition-colors group-hover:text-accent sm:text-lg">{e.name}</h3>
          <p className="mt-0.5 text-[14px] text-ink/55">{e.meta}</p>
        </div>
        {!e.href && e.group !== "explore" && (
          <span className="mt-1 shrink-0 rounded-lg border border-ink/15 px-2 py-1 text-[11px] font-semibold tracking-wide text-ink/50 uppercase">Soon</span>
        )}
      </div>
    </motion.article>
  );
  return e.href ? (
    <Link href={e.href} aria-label={`${e.name} case study`} className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
      {inner}
    </Link>
  ) : (
    inner
  );
}

export default function AllWork() {
  const [filter, setFilter] = useState<"all" | Group>("all");
  const shown = filter === "all" ? ALL : ALL.filter((e) => e.group === filter);

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6">
      {/* filters */}
      <LayoutGroup>
        <div role="tablist" aria-label="Filter work" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
          {FILTERS.map((f) => {
            const on = filter === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f.key)}
                className={`relative shrink-0 rounded-lg px-4 py-2.5 text-[14px] font-semibold transition-colors sm:text-[15px] ${on ? "text-paper" : "text-ink/70 hover:text-ink"}`}
              >
                {on && <motion.span layoutId="work-filter" className="absolute inset-0 rounded-lg bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                {!on && <span className="absolute inset-0 rounded-lg border border-ink/15" />}
                <span className="relative">
                  {f.label} <span className={on ? "text-paper/55" : "text-ink/40"}>{countOf(f.key)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* grid */}
      <motion.div layout className="mt-8 grid grid-cols-1 gap-x-4 gap-y-8 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12">
        <AnimatePresence mode="popLayout">
          {shown.map((e, i) => (
            <Card key={e.name} e={e} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
