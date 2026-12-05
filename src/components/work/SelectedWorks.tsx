"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/*
 * "Work that shipped" (featured case studies), Two26-style:
 * - small label + big two-line heading
 * - 3×2 grid of tall cards, title + orange category under each
 * - each card reveals from a small rounded window in the middle, image zoomed
 *   and tilted in 3D, opening to full size over 1.25s (plays once)
 *
 * Each card shows an art-directed portrait cover (1000×1500): the project's
 * brand colour with a large crop of its mockup. Missing image → name tile.
 */

type Project = { title: string; category: string; image: string; tone: string };

// card colours follow each project's own brand colour
const projects: Project[] = [
  { title: "Getikk", category: "WhatsApp automation SaaS", image: "/projects/getikk-brand.webp", tone: "bg-[#167a69] text-paper" },
  { title: "ERP24K Schemes", category: "Jewellery SaaS website", image: "/projects/erp24k-schemes-brand.webp", tone: "bg-[#2f7de1] text-paper" },
  { title: "ERP24K ERP", category: "Enterprise software", image: "/projects/erp24k-erp-brand.webp", tone: "bg-[#d8a23f] text-ink" },
  { title: "Job-Focused Learning", category: "EdTech platform", image: "/projects/learning-platform-brand.webp", tone: "bg-[#f6c624] text-ink" },
  { title: "upGrad SoT", category: "EdTech website", image: "/projects/upgrad-sot-brand.webp", tone: "bg-[#d9000f] text-paper" },
  { title: "RenewBin", category: "Sustainability product", image: "/projects/renewbin-brand.webp", tone: "bg-[#2a6a43] text-paper" },
];

const REVEAL = [0.215, 0.61, 0.355, 1] as const; // power3.out

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();

  return (
    <article className="group">
      {/* clip mask: opens from a small rounded window in the middle */}
      <motion.div
        className="relative aspect-[453/688] overflow-hidden [perspective:1200px]"
        initial={reduce ? false : { clipPath: "inset(42.5% 42.5% 42.5% 42.5% round 36px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1.25, ease: REVEAL, delay: (index % 3) * 0.12 }}
      >
        <motion.div
          className={`relative size-full overflow-hidden rounded-2xl ${project.tone}`}
          initial={reduce ? false : { scale: 1.4, rotateX: 18, rotateY: -14 }}
          whileInView={{ scale: 1, rotateX: 0, rotateY: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 1.25, ease: REVEAL, delay: (index % 3) * 0.12 }}
        >
          {!failed ? (
            <Image
              src={project.image}
              alt={`${project.title}, ${project.category}`}
              fill
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 92vw"
              onError={() => setFailed(true)}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            // stand-in tile until the cover image is added
            <div className="flex size-full flex-col justify-end p-6 sm:p-8">
              <span className="font-sans text-[clamp(2rem,3.6vw,3.4rem)] leading-[0.95] font-bold tracking-[-0.03em] uppercase transition-transform duration-500 group-hover:-translate-y-1">
                {project.title}
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>

      <h3 className="mt-4 font-sans text-xl leading-tight font-bold tracking-[-0.01em] text-ink uppercase transition-colors duration-300 group-hover:text-accent">
        {project.title}
      </h3>
      <p className="mt-1.5 text-sm font-medium tracking-wide text-accent uppercase">{project.category}</p>
    </article>
  );
}

export default function SelectedWorks() {
  const reduce = useReducedMotion();

  return (
    <section id="work" aria-labelledby="works-title" className="relative bg-paper px-2 pt-16 pb-24 sm:px-4 sm:pt-24 sm:pb-32">
      {/* header */}
      <motion.h2
        id="works-title"
        className="px-2 text-center font-sans text-[clamp(1.6rem,8.4vw,6rem)] leading-[0.95] font-bold tracking-[-0.035em] whitespace-nowrap text-ink uppercase"
        initial={reduce ? false : { y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        Work that shipped
      </motion.h2>

      {/* grid */}
      <div className="mt-12 grid grid-cols-1 gap-x-4 gap-y-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
