"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

/*
 * Design Gallery, Two26-style marquee:
 * - drifts right-to-left at 2.4px per frame (Two26's speed level 3)
 * - always moves right-to-left; scrolling (either way) gives a short speed boost
 * - cards shrink to 95% as they pass the middle of the screen
 *
 * Put each project's cover image at the path in `image` (square works best).
 * Until an image exists, the card shows the project name on a coloured tile.
 */

type Work = { title: string; tag: string; image: string; tone: string };

// Design Gallery pieces (from the current portfolio)
const works: Work[] = [
  { title: "Jewellery ERP", tag: "Enterprise dashboard", image: "", tone: "bg-ink text-paper" },
  { title: "RTA M-Wallet", tag: "Hackathon redesign", image: "", tone: "bg-accent text-paper" },
  { title: "Android Calculator", tag: "UX critique", image: "", tone: "bg-[#ffd84d] text-ink" },
  { title: "AI Chatbot for Healthcare", tag: "Conversational UI", image: "", tone: "bg-white text-ink" },
  { title: "Community Reporting App", tag: "Civic mobile app", image: "", tone: "bg-[#f3dcd3] text-ink" },
];

function Card({ work }: { work: Work }) {
  const [failed, setFailed] = useState(!work.image); // no image → show the title tile
  return (
    <figure
      className={`group/card relative aspect-square w-[68vw] shrink-0 overflow-hidden rounded-xl sm:w-[42vw] md:w-[34vw] lg:w-[500px] ${
        failed ? work.tone : "bg-ink/5"
      }`}
    >
      {!failed ? (
        <Image
          src={work.image}
          alt={`${work.title}, ${work.tag}`}
          fill
          sizes="(min-width: 1024px) 500px, (min-width: 768px) 34vw, (min-width: 640px) 42vw, 68vw"
          onError={() => setFailed(true)}
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
        />
      ) : (
        // stand-in tile until the cover image is added
        <div className="flex size-full flex-col justify-between p-6 sm:p-8">
          <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-70 sm:text-sm">{work.tag}</span>
          <span className="font-sans text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[0.95] font-bold tracking-[-0.03em] uppercase">{work.title}</span>
        </div>
      )}

      {/* label on hover (for image cards) */}
      {!failed && (
        <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-ink/85 px-4 py-2 text-sm font-medium text-paper opacity-0 backdrop-blur transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
          {work.title} · <span className="text-paper/70">{work.tag}</span>
        </figcaption>
      )}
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

  useAnimationFrame((_, delta) => {
    const el = track.current;
    const set = firstSet.current;
    const box = wrap.current;
    if (!el || !set || !box) return;
    const f = Math.min(delta, 50) / (1000 / 60); // frames elapsed at 60fps

    if (!reduce) {
      boost.current *= Math.pow(0.92, f);
      x.current -= (BASE_SPEED + boost.current) * f; // always right-to-left
      const w = set.offsetWidth;
      if (w > 0) {
        x.current %= w;
        if (x.current > 0) x.current -= w;
      }
      el.style.transform = `translate3d(${x.current}px,0,0)`;
    }

    // cards ease down to 95% as they pass the centre of the screen
    const r = box.getBoundingClientRect();
    const centre = r.left + r.width / 2;
    const half = r.width / 2;
    el.querySelectorAll<HTMLElement>("[data-slide]").forEach((s) => {
      const b = s.getBoundingClientRect();
      const d = Math.min(1, Math.abs(b.left + b.width / 2 - centre) / half);
      s.style.transform = `scale(${0.95 + 0.05 * d})`;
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
              <div key={`${copy}-${w.title}`} data-slide className="shrink-0 origin-center">
                <Card work={w} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
