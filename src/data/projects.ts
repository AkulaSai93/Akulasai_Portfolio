/*
 * Project data shared by the homepage cards (components/work/SelectedWorks),
 * the "More work" strip on case study pages, and the password lock.
 */

const THUMBS = "/projects/thumbs";

/** Homepage card artwork: `top` = gradient behind the text, `strip` = the visual below it. */
export type CardArt = { top: string; strip: string; w: number; h: number };

export const CARD_ART = {
  erp24k: { top: `${THUMBS}/erp24k-top.webp`, strip: `${THUMBS}/erp24k-art.webp`, w: 1200, h: 830 },
  catalyst: { top: `${THUMBS}/catalyst-top.webp`, strip: `${THUMBS}/catalyst-art.webp`, w: 1200, h: 825 },
  aimerz: { top: `${THUMBS}/aimerz-top-v2.webp`, strip: `${THUMBS}/aimerz-art-v2.webp`, w: 1200, h: 830 },
  capstone: { top: `${THUMBS}/capstone-top.webp`, strip: `${THUMBS}/capstone-art.webp`, w: 1200, h: 994 },
  fde: { top: `${THUMBS}/fde-top-v5.webp`, strip: `${THUMBS}/fde-art-v5.webp`, w: 1200, h: 725 },
  "projectbuilder-pro": { top: `${THUMBS}/pbp-top-v5.webp`, strip: `${THUMBS}/pbp-art-v5.webp`, w: 1200, h: 896 },
  citrus: { top: `${THUMBS}/citrus-top-v2.webp`, strip: `${THUMBS}/citrus-art-v2.webp`, w: 1200, h: 835 },
  getikk: { top: `${THUMBS}/getikk-top-v2.webp`, strip: `${THUMBS}/getikk-art-v2.webp`, w: 1200, h: 845 },
} satisfies Record<string, CardArt>;

/** Case studies behind the password (see components/case-study/Locked.tsx). */
export const LOCKED_SLUGS = ["capstone", "fde", "projectbuilder-pro"];
export const isLockedHref = (href?: string) => !!href && LOCKED_SLUGS.some((s) => href === `/work/${s}`);

/** One tile in the "More work" strip. */
export type WorkItem = {
  slug: string;
  name: string;
  meta: string;
  img: string;
  w: number;
  h: number;
  tone: string;
  href: string;
  top?: string; // gradient shown behind the artwork
};

/** a strip tile that reuses the homepage card's artwork */
const fromCard = (slug: keyof typeof CARD_ART, name: string, meta: string, tone: string): WorkItem => {
  const art = CARD_ART[slug];
  return { slug, name, meta, img: art.strip, w: art.w, h: art.h, top: art.top, tone, href: `/work/${slug}` };
};

export const allWork: WorkItem[] = [
  // no case study or card artwork yet, so it keeps a plain screenshot
  { slug: "upgrad-sot", name: "upGrad School of Technology", meta: "EdTech · Website", img: `${THUMBS}/upgrad-sot.webp`, w: 1600, h: 908, tone: "#fbe3e3", href: "/#work" },
  fromCard("erp24k", "ERP24K Jewellery ERP", "Enterprise · ERP application", "#e6f5fe"),
  fromCard("catalyst", "uGSOT Catalyst", "EdTech · Website + engagement", "#fdeceb"),
  fromCard("aimerz", "Aimerz", "EdTech · Website redesign", "#fff4d6"),
  fromCard("capstone", "Capstone Flight Booking", "Travel · Booking + admin panel", "#e8eff8"),
  fromCard("fde", "FDE Program", "EdTech · Website + LMS", "#fbe9e8"),
  fromCard("projectbuilder-pro", "ProjectBuilder Pro", "EdTech · AI learning platform", "#eef5d9"),
  fromCard("citrus", "Citrus", "SaaS · Project management", "#fdf0e1"),
  fromCard("getikk", "Getikk", "SaaS · WhatsApp automation", "#e6f4e8"),
];

/** every project except the one being viewed */
export const otherWork = (slug: string) => allWork.filter((w) => w.slug !== slug);
