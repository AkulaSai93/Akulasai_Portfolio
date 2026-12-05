"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/*
 * Certificates & awards, shown after "Work that shipped".
 * Put each certificate image at the path in `image` (landscape works best).
 * Until it exists, the card shows a clean award tile with the details.
 */

type Cert = {
  title: string;
  issuer: string;
  detail: string;
  badge: string; // short label on the tile, e.g. "1st Place"
  image: string;
  tone: string; // tile colours while the image is missing
  tilt: number;
};

const certs: Cert[] = [
  {
    title: "UI/UX Design Hackathon",
    issuer: "Tutedude",
    detail: "First place · Sep 2026 · ₹20,000 prize",
    badge: "1st Place",
    image: "/certificates/tutedude-hackathon.webp",
    tone: "bg-accent text-paper",
    tilt: -2.5,
  },
  {
    title: "Upslide Design Hackathon",
    issuer: "Upslide Studio",
    detail: "Second place · Apr 2025 · RTA m-Wallet redesign",
    badge: "2nd Place",
    image: "/certificates/upslide-hackathon.webp",
    tone: "bg-[#f28c28] text-ink",
    tilt: 1.8,
  },
  {
    title: "ESDP in User Experience Design",
    issuer: "ni-msme · Ministry of MSME, Govt. of India",
    detail: "Entrepreneurship & Skill Development Programme · Jul – Oct 2024",
    badge: "Certified",
    image: "/certificates/ni-msme-esdp.webp",
    tone: "bg-ink text-paper",
    tilt: -1.8,
  },
];

function Medal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
      <path d="M16 4h16l-6 14h-4L16 4z" fill="currentColor" opacity="0.35" />
      <circle cx="24" cy="30" r="13" stroke="currentColor" strokeWidth="3" />
      <path d="M24 23l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L24 23z" fill="currentColor" />
    </svg>
  );
}

function CertCard({ cert, index }: { cert: Cert; index: number }) {
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="group"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`relative aspect-[10/7] overflow-hidden rounded-md shadow-[0_20px_40px_rgba(20,20,20,0.12)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.02] ${failed ? cert.tone : "bg-white"}`}
        style={{ rotate: `${cert.tilt}deg` }}
      >
        {!failed ? (
          <Image
            src={cert.image}
            alt={`${cert.title} certificate, ${cert.issuer}`}
            fill
            sizes="(min-width: 1024px) 31vw, (min-width: 672px) 672px, 92vw"
            onError={() => setFailed(true)}
            className="object-cover"
          />
        ) : (
          // clean award tile until the certificate image is added
          <div className="flex size-full flex-col justify-between p-7 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-paper/15 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase sm:text-sm">
                {cert.badge}
              </span>
              <Medal className="size-12 sm:size-16" />
            </div>
            <div>
              <p className="text-sm font-medium opacity-75 sm:text-base">{cert.issuer}</p>
              <p className="mt-2 font-sans text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1] font-bold tracking-[-0.03em]">
                {cert.title}
              </p>
            </div>
          </div>
        )}
      </div>

      <h3 className="mt-6 font-sans text-xl leading-tight font-bold tracking-[-0.01em] text-ink">{cert.title}</h3>
      <p className="mt-1 text-sm font-medium tracking-wide text-accent uppercase">{cert.issuer}</p>
      <p className="mt-1 text-sm text-ink/60 sm:text-base">{cert.detail}</p>
    </motion.article>
  );
}

export default function Certificates() {
  const reduce = useReducedMotion();
  return (
    <section id="certificates" aria-labelledby="certs-title" className="relative bg-paper px-4 pt-8 pb-24 sm:px-6 sm:pb-32">
      <motion.h2
        id="certs-title"
        className="text-center font-sans text-[clamp(1.6rem,8.4vw,6rem)] leading-[0.95] font-bold tracking-[-0.035em] whitespace-nowrap text-ink uppercase"
        initial={reduce ? false : { y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        Proof on paper
      </motion.h2>

      <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-12 sm:mt-16 lg:max-w-7xl lg:grid-cols-3 lg:gap-10">
        {certs.map((c, i) => (
          <CertCard key={c.title} cert={c} index={i} />
        ))}
      </div>
    </section>
  );
}
