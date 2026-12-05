"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/*
 * Section heading whose letters rise out of a mask when it scrolls into view
 * (GSAP SplitText + ScrollTrigger). Re-splits itself if fonts or width change.
 */
export default function SplitHeading({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = SplitText.create(el, {
      type: "words,chars",
      mask: "chars",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.chars, {
          yPercent: 115,
          rotate: 6,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.022,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });

    return () => split.revert();
  }, []);

  return (
    <h2 ref={ref} id={id} className={className}>
      {children}
    </h2>
  );
}
