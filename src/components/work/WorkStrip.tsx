"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

/*
 * Design Gallery, Two26-style marquee:
 * - drifts right-to-left at 2.4px per frame (Two26's speed level 3)
 * - always moves right-to-left; scrolling (either way) gives a short speed boost
 * - cards shrink to 95% as they pass the middle of the screen
 *
 * Each card: label + title on a coloured tile, with a transparent square
 * artwork (public/gallery/*.webp, from the Figma frames) between them.
 */

type Work = { title: string; tag: string; image: string; tone: string };

// Design Gallery pieces (from the current portfolio)
const works: Work[] = [
  { title: "AI Chatbot for Healthcare", tag: "Conversational UI", image: "/gallery/chat-v2.webp", tone: "bg-[#f3dcd3] text-ink" },
  { title: "Jewellery ERP Dashboard", tag: "Enterprise dashboard", image: "/gallery/erp-v2.webp", tone: "bg-ink text-paper" },
  { title: "RTA M-Wallet", tag: "Hackathon redesign", image: "/gallery/rta-v2.webp", tone: "bg-accent text-paper" },
  { title: "Critiquing Android Calculator App", tag: "UX critique", image: "/gallery/calc-v2.webp", tone: "bg-[#ffd84d] text-ink" },
];

function Card({ work }: { work: Work }) {
  return (
    <figure
      className={`group/card @container relative aspect-square w-[68vw] shrink-0 overflow-hidden rounded-xl sm:w-[42vw] md:w-[34vw] lg:w-[500px] ${work.tone}`}
    >
      {/* transparent artwork on the card's colour, between the label and the title */}
      <Image
        src={work.image}
        alt={`${work.title}, ${work.tag}`}
        fill
        loading="eager" // only 4 small files; no blank cards sliding into view
        sizes="(min-width: 1024px) 500px, (min-width: 768px) 34vw, (min-width: 640px) 42vw, 68vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:-translate-y-[2%] group-hover/card:scale-[1.03]"
      />
      <figcaption className="pointer-events-none relative flex size-full flex-col justify-between p-6 sm:p-8">
        <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-70 sm:text-sm">{work.tag}</span>
        <span className="font-sans text-[6.4cqw] leading-[1.02] font-bold tracking-[-0.03em] uppercase">{work.title}</span>
      </figcaption>
    </figure>
  );
}

const BASE_SPEED = 2.4; // px per 60fps frame
const COPIES = 3; // enough sets to cover wide screens seamlessly

export default function WorkStrip() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLDivElement>(null);
  const x = useRef(0);
  const boost = useRef(0);

  // scrolling (up or down) gives a short speed boost; direction never changes
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const delta = window.scrollY - last;
      last = window.scrollY;
      if (delta === 0) return;
      boost.current = Math.min(18, boost.current + Math.abs(delta) * 0.12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // cache layout (offsetLeft ignores transforms, so it never needs re-reading per frame)
  const layout = useRef({ setW: 0, boxW: 0, slides: [] as { el: HTMLElement; mid: number }[] });
  const scales = useRef<number[]>([]);
  const visible = useRef(true);
  useEffect(() => {
    const box = wrap.current;
    const el = track.current;
    if (!box || !el) return;
    const measure = () => {
      layout.current = {
        setW: firstSet.current?.offsetWidth ?? 0,
        boxW: box.clientWidth,
        slides: [...el.querySelectorAll<HTMLElement>("[data-slide]")].map((s) => ({
          el: s,
          mid: s.offsetLeft + s.offsetWidth / 2,
        })),
      };
      scales.current = layout.current.slides.map(() => 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    // only animate while the strip is on screen
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(box);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useAnimationFrame((_, delta) => {
    const el = track.current;
    const L = layout.current;
    if (!el || !visible.current || !L.setW) return;
    const f = Math.min(delta, 50) / (1000 / 60); // frames elapsed at 60fps

    if (!reduce) {
      boost.current *= Math.pow(0.92, f);
      x.current -= (BASE_SPEED + boost.current) * f; // always right-to-left
      x.current %= L.setW;
      if (x.current > 0) x.current -= L.setW;
      el.style.transform = `translate3d(${x.current}px,0,0)`;
    }

    // cards ease down to 95% as they pass the centre of the screen (pure maths, no layout reads)
    const half = L.boxW / 2;
    L.slides.forEach((sl, i) => {
      const mid = sl.mid + x.current;
      if (mid < -half || mid > L.boxW + half) return; // off screen
      const d = Math.min(1, Math.abs(mid - half) / half);
      const sc = Math.round((0.95 + 0.05 * d) * 1000) / 1000;
      if (sc !== scales.current[i]) {
        scales.current[i] = sc;
        sl.el.style.transform = `scale(${sc})`;
      }
    });
  });

  return (
    <section ref={wrap} id="gallery" aria-label="Design gallery" className="relative overflow-hidden bg-paper pt-6 pb-12 sm:pt-8 sm:pb-16">
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: COPIES }, (_, copy) => (
          <div
            key={copy}
            ref={copy === 0 ? firstSet : undefined}
            className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
            aria-hidden={copy > 0}
          >
            {works.map((w) => (
              <div key={`${copy}-${w.title}`} data-slide className="shrink-0 origin-center will-change-transform">
                <Card work={w} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
