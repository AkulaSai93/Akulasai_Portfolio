"use client";

import { useEffect, useRef } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

/*
 * A wavy ribbon that sweeps behind the footer content,
 * with a line of text gliding along it.
 */

const PHRASE = "Let’s make it work ✦ Design that ships ✦ ";
const SPEED = 0.6; // px per frame

type Props = {
  id: string;
  d: string;
  viewBox: string;
  width: number; // ribbon thickness
  fontSize: number;
  className?: string;
  preserve?: string;
};

export default function FooterRibbon({ id, d, viewBox, width, fontSize, className = "", preserve = "xMidYMid slice" }: Props) {
  const reduce = useReducedMotion();
  const textPath = useRef<SVGTextPathElement>(null);
  const offset = useRef(0);
  const half = useRef(0);
  const visible = useRef(false);
  const svg = useRef<SVGSVGElement>(null);

  // measure the text once (and on resize), and only animate while on screen
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const measure = () => {
      const text = textPath.current?.parentElement as unknown as SVGTextElement | null;
      half.current = text ? text.getComputedTextLength() / 2 : 0;
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting && !half.current) measure();
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useAnimationFrame((_, delta) => {
    const tp = textPath.current;
    if (!tp || reduce || !visible.current) return;
    const h = half.current;
    if (!h) return;
    offset.current -= SPEED * (Math.min(delta, 50) / (1000 / 60));
    if (offset.current <= -h) offset.current += h;
    tp.setAttribute("startOffset", String(offset.current));
  });

  return (
    <svg ref={svg} viewBox={viewBox} preserveAspectRatio={preserve} className={`pointer-events-none ${className}`} aria-hidden>
      <defs>
        <path id={id} d={d} />
      </defs>
      <use href={`#${id}`} fill="none" stroke="#d23400" strokeWidth={width} />
      <text className="font-sans" fontSize={fontSize} fontWeight="700" fill="#f6f4f1" fillOpacity="0.55" dominantBaseline="central" letterSpacing="1">
        <textPath ref={textPath} href={`#${id}`} startOffset="0">
          {PHRASE.repeat(16).toUpperCase()}
        </textPath>
      </text>
    </svg>
  );
}
