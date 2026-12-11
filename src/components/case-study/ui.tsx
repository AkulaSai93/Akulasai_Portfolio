"use client";

import Image from "next/image";
import { isLockedHref } from "@/data/projects";
import Link from "next/link";
import type { ReactNode } from "react";
import { MAILTO } from "@/data/site";
import { motion, useReducedMotion } from "motion/react";

/*
 * Building blocks shared by every case study page.
 * All corners are 8px (rounded-lg), per the portfolio style.
 */

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function Label({ children, className = "", light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold tracking-[0.18em] uppercase sm:text-[13px] ${light ? "text-[var(--cs-accent-light,#f5c542)]" : "text-[var(--cs-accent,var(--color-accent))]"} ${className}`}>
      {children}
    </p>
  );
}

export function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`mt-3 font-sans text-[clamp(1.8rem,3.8vw,2.9rem)] leading-[1.06] font-bold tracking-[-0.035em] text-balance text-[var(--cs-accent,var(--color-ink))] ${className}`}>
      {children}
    </h2>
  );
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-4 max-w-[58ch] text-base leading-relaxed opacity-70 sm:text-lg ${className}`}>{children}</p>;
}

/** content width wrapper */
export function Section({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-[1180px] px-5 py-10 sm:px-8 sm:py-20 ${className}`}>
      {children}
    </section>
  );
}

/** desktop screen inside a light browser frame; `preload` for the hero shot at the top of a case study */
export function Browser({ src, w, h, alt, className = "", preload = false }: { src: string; w: number; h: number; alt: string; className?: string; preload?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-ink/10 bg-white shadow-[0_24px_50px_-28px_rgba(20,20,20,0.4)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-ink/10 bg-[#f1efeb] px-3 py-1.5 sm:py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </div>
      <Image src={src} alt={alt} width={w} height={h} preload={preload} sizes="(min-width: 1180px) 1100px, 94vw" className="h-auto w-full" />
    </div>
  );
}

/** mobile screen in a slim dark frame, kept small */
export function Phone({ src, w = 360, h = 800, alt, className = "", max = 190 }: { src: string; w?: number; h?: number; alt: string; className?: string; max?: number }) {
  return (
    <div className={`${/(^|\s)w-/.test(className) ? "" : "w-full"} h-fit self-start rounded-lg bg-ink p-[4px] shadow-[0_24px_44px_-24px_rgba(20,20,20,0.55)] ${className}`} style={{ maxWidth: max }}>
      <div className="overflow-hidden rounded-[5px] bg-white">
        <Image src={src} alt={alt} width={w} height={h} sizes="190px" className="h-auto w-full" />
      </div>
    </div>
  );
}

/** annotation chip pinned on top of a screen (hidden on small screens) */
/** annotation chip pinned on a screen; sits inside the image on phones, hangs off the edge on desktop */
export function Callout({ children, top, side = "left", dark = false }: { children: ReactNode; top: string; side?: "left" | "right"; dark?: boolean }) {
  return (
    <span
      className={`absolute z-10 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] leading-tight font-semibold whitespace-nowrap shadow-[0_10px_20px_-10px_rgba(20,20,20,0.5)] sm:gap-2 sm:px-3 sm:py-2 sm:text-[13px] ${
        side === "left" ? "left-2 md:-left-8" : "right-2 md:-right-8"
      } ${dark ? "bg-ink text-paper" : "bg-white text-ink"}`}
      style={{ top }}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-[var(--cs-accent,var(--color-accent))] sm:size-2" />
      {children}
    </span>
  );
}

export function Stat({ value, label, tone = "#ffffff" }: { value: string; label: string; tone?: string }) {
  return (
    <div className="rounded-lg p-5" style={{ background: tone }}>
      <p className="font-sans text-[clamp(1.7rem,3vw,2.4rem)] leading-none font-bold tracking-[-0.03em]">{value}</p>
      <p className="mt-2 text-sm leading-snug opacity-65">{label}</p>
    </div>
  );
}

/** slim top bar for case study pages */
export function CaseHeader({ back = { href: "/work", label: "All work" } }: { back?: { href: string; label: string } }) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-white">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3 sm:px-8">
        <Link href={back.href} className="group flex items-center gap-2 text-sm font-medium text-ink">
          <span className="grid size-8 place-items-center rounded-lg bg-white transition-colors group-hover:bg-accent group-hover:text-paper">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
              <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {back.label}
        </Link>
        <Link href="/" className="font-display text-xl tracking-wide text-accent uppercase sm:text-2xl" aria-label="Akula Sai, home">
          Akula<span className="text-ink">.</span>Sai
        </Link>
        <a href={MAILTO} className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform hover:scale-105">
          Let&rsquo;s talk
        </a>
      </div>
    </header>
  );
}

/* ---------- Two26-style pieces ---------- */

/** full-height hero: visual on a tinted stage, giant project name at the bottom */
export function CaseHero({ name, fullName, tagline, tone, children, actions, dark = false }: { name: string; fullName?: string; tagline: string; tone: string; children: ReactNode; actions?: ReactNode; dark?: boolean }) {
  const long = name.length > 9; // long names get a smaller giant title so they fit on one line
  const reduce = useReducedMotion();
  return (
    <section className="relative flex flex-col overflow-hidden md:min-h-[calc(100dvh-57px)]" style={{ background: tone }}>
      <div className="relative mx-auto w-full max-w-[1180px] flex-1 px-5 pt-8 pb-14 sm:px-8 sm:pt-14 md:pb-0">{children}</div>
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-3 px-4 pb-24 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-28">
        <motion.h1
          className={`font-display leading-[0.8] uppercase ${long ? "text-[12.5vw] lg:text-[8.4vw]" : "text-[22vw] sm:text-[15vw] lg:text-[11.5vw]"} ${dark ? "text-[var(--cs-accent-light,var(--color-paper))]" : "text-[var(--cs-accent,var(--color-ink))]"}`}
          initial={reduce ? false : { y: "40%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          {name}
          {fullName && (
            <span className={`ml-2 inline-block sm:ml-3 align-baseline whitespace-nowrap font-sans [word-spacing:normal] text-[15px] font-bold tracking-normal normal-case sm:text-xl lg:text-2xl ${dark ? "text-paper/60" : "text-ink/55"}`}>
              ({fullName})
            </span>
          )}
        </motion.h1>
        <div className="flex flex-col gap-4 pb-[1vw] sm:items-end">
          <p className={`max-w-[30ch] text-base leading-snug font-medium sm:text-right sm:text-lg ${dark ? "text-paper/70" : "text-ink/70"}`}>{tagline}</p>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

/** Two26 text block: heading + large readable paragraphs, pushed to the right column */
export function TextBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-4 lg:grid-cols-[1fr_1.9fr] lg:gap-10">
      <div />
      <div>
        <h2 className="font-sans text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.05] font-bold tracking-[-0.035em] text-[var(--cs-accent,var(--color-ink))]">{title}</h2>
        <div className="mt-5 space-y-4 text-[clamp(1.05rem,1.6vw,1.4rem)] leading-[1.5] text-ink/75">{children}</div>
      </div>
    </Reveal>
  );
}

/** big tinted gallery tile (8px corners) that centres whatever visual it holds */
export function Tile({ tone, children, className = "", caption }: { tone: string; children: ReactNode; className?: string; caption?: string }) {
  return (
    <Reveal className={className}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-lg" style={{ background: tone }}>
        <div className="flex flex-1 items-center justify-center p-4 sm:p-10">{children}</div>
        {caption && <p className="px-5 pb-5 text-sm font-semibold text-ink/70 sm:px-8 sm:pb-6">{caption}</p>}
      </div>
    </Reveal>
  );
}

/** "More work": a slow, endless strip of every other project (pauses on hover) */
export function MoreWorks({ items }: { items: { name: string; meta: string; img: string; w: number; h: number; tone: string; href: string; top?: string }[] }) {
  const loop = [...items, ...items]; // two copies so the strip can wrap seamlessly
  return (
    <section className="overflow-hidden py-10 sm:py-20">
      <h2 className="px-4 text-center font-sans text-[clamp(2.2rem,6vw,5.5rem)] leading-none font-bold tracking-[-0.04em] text-ink uppercase">
        More work
      </h2>
      <div className="group mt-6 sm:mt-12">
        <div className="flex w-max animate-marquee [animation-duration:40s] group-hover:[animation-play-state:paused]">
          {loop.map((it, i) => (
            <Link key={`${it.name}-${i}`} href={it.href} aria-hidden={i >= items.length} aria-label={i < items.length && isLockedHref(it.href) ? `${it.name} (password protected)` : undefined} tabIndex={i >= items.length ? -1 : undefined} className="group/card block w-[260px] shrink-0 pt-1 pr-4 pb-2 sm:w-[368px] sm:pr-6">
              <div className={`relative flex aspect-[4/3] items-end justify-center overflow-hidden rounded-3xl border-2 border-ink shadow-[6px_6px_0_var(--color-ink)] transition-[translate,box-shadow] duration-300 group-hover/card:-translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:shadow-[9px_9px_0_var(--color-ink)] ${it.top ? "" : "px-5 pt-6"}`}
                style={it.top ? { backgroundColor: it.tone, backgroundImage: `url(${it.top})`, backgroundSize: "100% 100%" } : { background: it.tone }}
              >
                <Image
                  src={it.img}
                  alt=""
                  width={it.w}
                  height={it.h}
                  sizes="340px"
                  className={`h-auto w-full transition-transform duration-700 ease-out ${isLockedHref(it.href) ? "scale-105 blur-md" : "group-hover/card:-translate-y-2"}`}
                />
                {isLockedHref(it.href) && (
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/30">
                    <span className="grid size-12 place-items-center rounded-full bg-ink text-paper shadow-lg transition-transform duration-300 group-hover/card:scale-110 sm:size-14">
                      <svg viewBox="0 0 24 24" className="size-5 sm:size-6" aria-hidden>
                        <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
                        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-paper sm:text-sm">Password protected</span>
                  </span>
                )}
              </div>
              <p className="mt-4 text-base font-bold transition-colors group-hover/card:text-accent sm:text-lg">{it.name}</p>
              <p className="text-sm font-medium text-ink/55">{it.meta}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** hero call-to-action button (8px corners), opens in a new tab */
export function CaseLink({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "brand" | "ghost" | "accent" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors sm:text-[15px] ${
        {
          solid: "bg-ink text-paper hover:bg-[var(--cs-accent,var(--color-accent))]",
          outline: "border border-ink/20 bg-white/60 text-ink hover:border-ink",
          brand: "bg-[var(--cs-accent-light,var(--color-accent))] text-ink hover:brightness-95",
          ghost: "border border-white/25 text-paper hover:border-white",
          accent: "bg-[var(--cs-accent,var(--color-accent))] text-white hover:brightness-110",
        }[variant]
      }`}
    >
      {children}
      <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-300 group-hover:rotate-45" aria-hidden>
        <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

/** small status pill, e.g. "In development" */
export function StatusBadge({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold sm:text-[15px] ${
        dark ? "border border-white/15 text-paper" : "border border-ink/15 text-ink"
      }`}
    >
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-[var(--cs-accent-light,var(--color-accent))] opacity-70" />
        <span className="relative size-2 rounded-full bg-[var(--cs-accent-light,var(--color-accent))]" />
      </span>
      {children}
    </span>
  );
}
