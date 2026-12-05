"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Akula Sai's mascot illustration. Floats gently, leans toward the cursor,
 * and hops with a "Hey, I'm Sai!" bubble when clicked.
 */
export default function Mascot({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const hop = useAnimationControls();
  const bubble = useAnimationControls();

  // pointer position relative to the mascot, -1..1
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const rotate = useTransform(sx, [-1, 1], [-5, 5]);
  const x = useTransform(sx, [-1, 1], [-14, 14]);
  const skewY = useTransform(sy, [-1, 1], [1.2, -1.2]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const r = wrap.current?.getBoundingClientRect();
      if (!r) return;
      px.set(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2))));
      py.set(Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 3)) / (window.innerHeight / 2))));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduce]);

  const sayHi = () => {
    hop.start({
      y: [0, -26, 0, -8, 0],
      scaleY: [1, 1.04, 0.96, 1.01, 1],
      transition: { duration: 0.7, ease: "easeOut" },
    });
    bubble.start({
      opacity: [0, 1, 1, 0],
      scale: [0.6, 1, 1, 0.9],
      y: [8, 0, 0, -6],
      transition: { duration: 2, times: [0, 0.12, 0.85, 1] },
    });
  };

  return (
    <button
      ref={wrap}
      type="button"
      onClick={sayHi}
      aria-label="Akula Sai mascot. Click to say hi."
      className={`group relative block cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      <motion.span
        animate={bubble}
        initial={{ opacity: 0 }}
        className="pointer-events-none absolute top-[2%] left-[52%] z-10 rounded-2xl rounded-bl-sm border-2 border-ink bg-white px-3 py-1.5 font-display text-lg whitespace-nowrap text-ink uppercase sm:top-[6%] sm:left-[78%]"
        aria-hidden
      >
        Hey, I&rsquo;m Sai! 👋
      </motion.span>

      {/* idle float */}
      <motion.span
        className="block h-full"
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* lean toward the cursor */}
        <motion.span className="block h-full origin-bottom" style={{ rotate, x, skewY }}>
          <motion.span className="block h-full origin-bottom" animate={hop}>
            <Image
              src="/mascot.png"
              alt=""
              width={556}
              height={1186}
              priority
              draggable={false}
              className="h-full w-auto drop-shadow-[0_18px_24px_rgba(21,19,18,0.12)]"
            />
          </motion.span>
        </motion.span>
      </motion.span>
    </button>
  );
}
