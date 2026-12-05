"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import SplitHeading from "@/components/SplitHeading";
import { motion, useReducedMotion } from "motion/react";
import FooterRibbon from "./FooterRibbon";

/*
 * Footer: a dark rounded panel sitting on the paper background.
 * Big closing line, a large email you can copy, social pills, menu,
 * a live India time, back-to-top, and the mascot waving goodbye.
 */

const EMAIL = "saiakula620@gmail.com";

const menu = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Approach", href: "/#approach" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akula-sai-31b303275/" },
  { label: "Instagram", href: "https://www.instagram.com/its_sj93/" },
];

// live clock (India time), updated every 30s
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};
const timeNow = () =>
  new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(Date.now());

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Footer() {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const time = useSyncExternalStore(subscribe, timeNow, () => "");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer className="bg-paper px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-[28px] bg-accent px-6 pt-16 pb-6 text-paper sm:rounded-[36px] sm:px-12 sm:pt-24">
        {/* ribbon behind everything (tablet and up) */}
        <FooterRibbon
          id="footer-ribbon"
          d="M-160 526 C200 500 440 548 660 512 C880 476 840 270 1060 262 C1270 254 1330 100 1600 40"
          viewBox="0 0 1400 860"
          width={74}
          fontSize={26}
          className="absolute inset-0 hidden size-full md:block"
        />
        {/* soft glow */}
        <div className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-white/20 blur-[120px]" aria-hidden />

        <div className="relative max-w-4xl">
          <p className="flex items-center gap-2 text-sm font-medium text-paper/80 sm:text-base">
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-paper opacity-75" />
              <span className="relative size-2.5 rounded-full bg-paper" />
            </span>
            Say hello
          </p>

          <SplitHeading
            className="mt-5 font-sans text-[clamp(2.4rem,6.4vw,6rem)] leading-[0.92] font-bold tracking-[-0.045em]"
          >
            Got an idea? Let&rsquo;s make it <span className="text-ink">work.</span>
          </SplitHeading>

          {/* big email + copy */}
          <div className="mt-10 flex flex-wrap items-center gap-3 sm:mt-14 sm:gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="group relative font-sans text-[clamp(1.2rem,3.6vw,2.8rem)] font-bold tracking-[-0.03em] break-all"
            >
              {EMAIL}
              <span className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </a>
            <button
              type="button"
              onClick={copy}
              className="rounded-full border border-paper/50 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink"
              aria-live="polite"
            >
              {copied ? "Copied!" : "Copy email"}
            </button>
          </div>
        </div>

        {/* ribbon on phones: sits in the gap above the links */}
        <FooterRibbon
          id="footer-ribbon-sm"
          d="M-40 78 C80 30 200 110 300 60 C360 30 400 30 460 20"
          viewBox="0 0 420 110"
          preserve="none"
          width={34}
          fontSize={13}
          className="-mx-6 mt-10 block h-[110px] w-[calc(100%+3rem)] md:hidden"
        />

        {/* links row */}
        <div className="relative mt-6 grid grid-cols-2 gap-10 md:mt-24 sm:grid-cols-3 lg:max-w-3xl">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-sm font-medium text-paper/75">Find me on</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-full border border-paper/50 px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink"
                  >
                    {s.label}
                    <Arrow className="size-3 transition-transform duration-300 group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer menu">
            <p className="text-sm font-medium text-paper/75">Explore</p>
            <ul className="mt-4 space-y-2">
              {menu.map((m) => (
                <li key={m.label}>
                  <Link href={m.href} className="text-base font-medium text-paper transition-colors hover:text-ink sm:text-lg">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-medium text-paper/75">My time</p>
            <p className="mt-4 text-base font-medium sm:text-lg">
              {time || " "} <span className="text-paper/75">IST</span>
            </p>
            <p className="mt-1 text-sm text-paper/75">Based in India</p>
          </div>
        </div>

        {/* bottom bar */}
        <div className="relative mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/30 pt-6 text-sm text-paper/75 sm:mt-24">
          <p>&copy; 2026 Akula Sai. Designed and built by me.</p>
        </div>

        {/* mascot waving goodbye */}
        <motion.div
          className="pointer-events-none absolute right-4 bottom-16 hidden w-[180px] md:block lg:right-14 lg:w-[230px]"
          initial={reduce ? false : { y: 120, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.2 }}
        >
          <motion.span
            className="absolute -top-10 -left-16 rounded-2xl rounded-br-sm bg-paper px-4 py-2 text-sm font-bold whitespace-nowrap text-ink shadow-lg"
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.8 }}
          >
            Thanks for scrolling!
          </motion.span>
          <motion.div
            animate={reduce ? {} : { rotate: [-2, 2, -2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "50% 100%" }}
          >
            <Image src="/mascot.png" alt="" width={556} height={1186} className="h-auto w-full" />
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
