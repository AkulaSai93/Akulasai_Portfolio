"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "motion/react";
import { usePathname } from "next/navigation";

/**
 * Floating bottom dock with a little buddy living on top of it.
 * - The buddy glides along the dock to sit above whatever you hover
 *   (or the section you're in, on touch screens).
 * - It squints while it travels, blinks, and its pupils follow the cursor.
 * - A small label pops above it saying what the item does.
 */

type Item = {
  key: string;
  tip: string;
  href: string;
  label?: string;
  icon?: ReactNode;
  external?: boolean;
};

const LINKS: Item[] = [
  { key: "home", label: "Home", tip: "Back to the top", href: "/#home" },
  { key: "about", label: "About", tip: "A bit about me", href: "/#about" },
  { key: "work", label: "Work", tip: "Projects that shipped", href: "/#work" },
];

const SOCIALS: Item[] = [
  {
    key: "linkedin",
    tip: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/akula-sai-31b303275/",
    external: true,
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z" />
    ),
  },
  {
    key: "instagram",
    tip: "Follow on Instagram",
    href: "https://www.instagram.com/its_sj93/",
    external: true,
    icon: (
      <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.9-8.95a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 3c-2.44 0-2.75.01-3.71.05-3.27.15-5.09 1.97-5.24 5.24C3.01 9.25 3 9.56 3 12s.01 2.75.05 3.71c.15 3.27 1.97 5.09 5.24 5.24.96.04 1.27.05 3.71.05s2.75-.01 3.71-.05c3.26-.15 5.09-1.97 5.24-5.24.04-.96.05-1.27.05-3.71s-.01-2.75-.05-3.71c-.15-3.26-1.97-5.09-5.24-5.24C14.75 3.01 14.44 3 12 3Zm0 1.62c2.4 0 2.69.01 3.64.05 2.44.11 3.58 1.27 3.69 3.69.04.95.05 1.24.05 3.64s-.01 2.69-.05 3.64c-.11 2.42-1.25 3.58-3.69 3.69-.95.04-1.23.05-3.64.05s-2.69-.01-3.64-.05c-2.45-.11-3.58-1.28-3.69-3.69-.04-.95-.05-1.24-.05-3.64s.01-2.69.05-3.64c.11-2.42 1.25-3.58 3.69-3.69.95-.04 1.24-.05 3.64-.05Z" />
    ),
  },
  {
    key: "email",
    tip: "Drop me an email",
    href: "mailto:saiakula620@gmail.com",
    icon: (
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Zm2 .9v9.6h14V7.4l-6.38 4.79a1 1 0 0 1-1.2 0L5 7.4Zm1.67-.4L12 11l5.33-4H6.67Z" />
    ),
  },
];

const CTA: Item = { key: "talk", label: "Let’s talk", tip: "Let’s build something", href: "mailto:saiakula620@gmail.com" };
const GREETING = "Hi, I’m Sai’s buddy. Welcome!";

/** buddy body: a soft dome that sinks into the dock so there's no seam */
const BUMP_W = 66; // incl. the little shoulders that blend into the dock edge
const BUMP_H = 28; // visible height above the dock
const SINK = 6; // how far the body overlaps into the dock
const BUMP_PATH = `M0 ${BUMP_H} C6 ${BUMP_H} 9 ${BUMP_H - 2} 10.5 ${BUMP_H - 7} C13 9 21 0 33 0 C45 0 53 9 55.5 ${BUMP_H - 7} C57 ${BUMP_H - 2} 60 ${BUMP_H} 66 ${BUMP_H} L66 ${BUMP_H + SINK} L0 ${BUMP_H + SINK} Z`;
/** the dome's outline, used for a hairline edge on dark pages */
const BUMP_EDGE = `M0 ${BUMP_H - 0.5} C6 ${BUMP_H - 0.5} 9 ${BUMP_H - 2.5} 10.5 ${BUMP_H - 7} C13 9 21 0.5 33 0.5 C45 0.5 53 9 55.5 ${BUMP_H - 7} C57 ${BUMP_H - 2.5} 60 ${BUMP_H - 0.5} 66 ${BUMP_H - 0.5}`;

export default function DockNav() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const onHome = pathname === "/";
  // on the homepage links scroll to sections; elsewhere Work opens the All work page
  const hrefFor = (it: Item) => (onHome ? it.href.replace("/", "") : it.key === "work" ? "/work" : it.href);
  const dockRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  const [sectionActive, setActive] = useState("home");
  const active = onHome ? sectionActive : pathname.startsWith("/work") ? "work" : "home";
  const [hovered, setHovered] = useState<string | null>(null);
  const [tip, setTip] = useState<string | null>(null);
  const [moving, setMoving] = useState(false);
  const [blink, setBlink] = useState(false);
  const lookX = useSpring(0, { stiffness: 300, damping: 22 });
  const lookY = useSpring(0, { stiffness: 300, damping: 22 });

  const x = useSpring(0, { stiffness: 260, damping: 26, mass: 0.8 });
  const ready = useRef(false);

  const target = hovered ?? active;
  // open the label away from the nearest screen edge
  const [side, setSide] = useState<"left" | "center" | "right">("center");

  // centre of an item, relative to the dock
  const centreOf = useCallback((key: string) => {
    const el = itemRefs.current[key];
    const dock = dockRef.current;
    if (!el || !dock) return 0;
    const a = el.getBoundingClientRect();
    const d = dock.getBoundingClientRect();
    const raw = a.left - d.left + a.width / 2 - BUMP_W / 2;
    // stay on the flat top edge, clear of the pill's rounded ends
    const r = d.height / 2;
    return Math.min(Math.max(raw, r + 2), d.width - r - 2 - BUMP_W);
  }, []);

  // glide to the target; squint while travelling
  useLayoutEffect(() => {
    const to = centreOf(target);
    if (!ready.current || reduce) {
      x.jump(to);
      ready.current = true;
      const d = dockRef.current?.getBoundingClientRect();
      if (d) {
        const mid = d.left + to + BUMP_W / 2;
        setSide(mid < 130 ? "left" : mid > window.innerWidth - 130 ? "right" : "center");
      }
      return;
    }
    x.set(to);
    const d = dockRef.current?.getBoundingClientRect();
    if (d) {
      const mid = d.left + to + BUMP_W / 2;
      setSide(mid < 130 ? "left" : mid > window.innerWidth - 130 ? "right" : "center");
    }
    setMoving(true);
    const t = setTimeout(() => setMoving(false), 420);
    return () => clearTimeout(t);
  }, [target, centreOf, x, reduce]);

  // keep position right when the layout changes size
  useEffect(() => {
    const ro = new ResizeObserver(() => x.jump(centreOf(target)));
    if (dockRef.current) ro.observe(dockRef.current);
    return () => ro.disconnect();
  }, [target, centreOf, x]);

  // which section is on screen (homepage) / which page we're on (elsewhere)
  useEffect(() => {
    if (!onHome) return;
    const els = LINKS.map((l) => document.getElementById(l.key)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  // say hello once after load
  useEffect(() => {
    const show = setTimeout(() => setTip((t) => t ?? GREETING), 1500);
    const hide = setTimeout(() => setTip((t) => (t === GREETING ? null : t)), 5500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  // blink every few seconds
  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        loop();
      }, 2600 + Math.random() * 2400);
    };
    loop();
    return () => clearTimeout(t);
  }, [reduce]);

  // pupils follow the cursor
  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const d = dockRef.current?.getBoundingClientRect();
      if (!d) return;
      const cx = d.left + x.get() + BUMP_W / 2;
      const cy = d.top - BUMP_H / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const len = Math.hypot(dx, dy) || 1;
      lookX.set((dx / len) * 2.4);
      lookY.set((dy / len) * 1.8);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, lookX, lookY]);

  const enter = (it: Item) => {
    setHovered(it.key);
    setTip(it.tip);
  };
  const leave = () => {
    setHovered(null);
    setTip(null);
  };

  const squint = moving || blink;

  return (
    <motion.nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-6"
      initial={reduce ? false : { y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 20, delay: 0.6 }}
    >
      <div ref={dockRef} className="relative" onMouseLeave={leave}>
        {/* buddy: rides along the top edge of the dock */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-0 z-10"
          style={{ x, top: -BUMP_H, width: BUMP_W, height: BUMP_H + SINK }}
        >
          {/* label above the buddy */}
          <AnimatePresence mode="wait">
            {tip && (
              <motion.span
                key={tip}
                className={`absolute bottom-[calc(100%+10px)] w-max max-w-[min(230px,calc(100vw-32px))] rounded-lg ${
                  side === "left" ? "left-0" : side === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
                } bg-white px-3 py-1.5 text-center text-[12.5px] leading-snug font-medium text-ink shadow-[0_10px_28px_-10px_rgba(20,20,20,0.35)]`}
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96, transition: { duration: 0.12 } }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              >
                {tip}
              </motion.span>
            )}
          </AnimatePresence>

          {/* body (same colour as the dock, so it melts into it) */}
          <svg viewBox={`0 0 ${BUMP_W} ${BUMP_H + SINK}`} width={BUMP_W} height={BUMP_H + SINK} className="absolute inset-0 overflow-visible">
            <path d={BUMP_PATH} fill="var(--color-ink)" />
            <path d={BUMP_EDGE} fill="none" stroke="rgba(246,244,241,0.14)" strokeWidth="1" />
            {/* eyes */}
            {[24.5, 41.5].map((cx) => (
              <g key={cx}>
                <motion.rect
                  x={cx - 5.5}
                  width={11}
                  rx={5.5}
                  fill="#fff"
                  initial={false}
                  animate={squint ? { y: 14.5, height: 2.6 } : { y: 9.5, height: 12 }}
                  transition={{ type: "spring", stiffness: 600, damping: 30 }}
                />
                {!squint && (
                  <motion.circle
                    r={2.6}
                    cx={cx}
                    cy={15.5}
                    fill="var(--color-ink)"
                    style={{ x: lookX, y: lookY }}
                  />
                )}
              </g>
            ))}
          </svg>
        </motion.div>

        {/* the dock */}
        <div className="relative flex items-center gap-1 rounded-full bg-ink p-1.5 pl-2 text-paper shadow-[0_0_0_1px_rgba(246,244,241,0.14),0_18px_40px_-14px_rgba(20,20,20,0.55)] sm:gap-1.5 sm:pl-3">
          <ul className="flex items-center">
            {LINKS.map((l) => (
              <li key={l.key}>
                <a
                  ref={(el) => {
                    itemRefs.current[l.key] = el;
                  }}
                  href={hrefFor(l)}
                  onMouseEnter={() => enter(l)}
                  onFocus={() => enter(l)}
                  onBlur={leave}
                  className={`relative block rounded-full px-3 py-2 text-[14px] font-medium transition-colors duration-200 sm:px-3.5 sm:text-[15px] ${
                    active === l.key ? "text-paper" : "text-paper/55 hover:text-paper"
                  }`}
                  aria-current={active === l.key ? "true" : undefined}
                >
                  {l.label}
                  {active === l.key && (
                    <motion.span
                      layoutId="dock-dot"
                      className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <span aria-hidden className="mx-1 hidden h-5 w-px bg-paper/15 sm:block" />

          <ul className="hidden items-center sm:flex">
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a
                  ref={(el) => {
                    itemRefs.current[s.key] = el;
                  }}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  aria-label={s.tip}
                  onMouseEnter={() => enter(s)}
                  onFocus={() => enter(s)}
                  onBlur={leave}
                  className="grid size-9 place-items-center rounded-full text-paper/60 transition-[color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-paper/10 hover:text-paper"
                >
                  <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden>
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          <a
            ref={(el) => {
              itemRefs.current[CTA.key] = el;
            }}
            href={CTA.href}
            onMouseEnter={() => enter(CTA)}
            onFocus={() => enter(CTA)}
            onBlur={leave}
            className="group ml-1 flex items-center gap-2 rounded-full bg-paper py-1.5 pr-1.5 pl-4 text-[14px] font-semibold whitespace-nowrap text-ink transition-transform duration-200 hover:scale-[1.03] sm:text-[15px]"
          >
            {CTA.label}
            <span className="grid size-7 place-items-center rounded-full bg-accent text-paper transition-transform duration-300 group-hover:rotate-45">
              <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                <path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
