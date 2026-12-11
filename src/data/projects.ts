/** every project, for the moving "More work" strip on case study pages */
export type WorkItem = { slug: string; name: string; meta: string; img: string; w: number; h: number; tone: string; href: string };

/** Case studies behind the password (see components/case-study/Locked.tsx). */
export const LOCKED_SLUGS = ["capstone", "fde", "projectbuilder-pro"];
export const isLockedHref = (href?: string) => !!href && LOCKED_SLUGS.some((s) => href === `/work/${s}`);

export const allWork: WorkItem[] = [
  { slug: "upgrad-sot", name: "upGrad School of Technology", meta: "EdTech · Website", img: "/projects/thumbs/upgrad-sot.webp", w: 1600, h: 908, tone: "#fbe3e3", href: "/#work" },
  { slug: "erp24k", name: "ERP24K Jewellery ERP", meta: "Enterprise · ERP application", img: "/case-studies/erp24k/d-dashboard.webp", w: 1920, h: 1319, tone: "#e6f5fe", href: "/work/erp24k" },
  { slug: "catalyst", name: "uGSOT Catalyst", meta: "EdTech · Website + engagement", img: "/case-studies/catalyst/d-college.webp", w: 1440, h: 900, tone: "#fdeceb", href: "/work/catalyst" },
  { slug: "aimerz", name: "Aimerz", meta: "EdTech · Website redesign", img: "/case-studies/aimerz/d-courses.webp", w: 1440, h: 900, tone: "#fff4d6", href: "/work/aimerz" },
  { slug: "capstone", name: "Capstone Flight Booking", meta: "Travel · Booking + admin panel", img: "/case-studies/capstone/results.webp", w: 1440, h: 1060, tone: "#e8eff8", href: "/work/capstone" },
  { slug: "fde", name: "FDE Program", meta: "EdTech · Website + LMS", img: "/case-studies/fde/dashboard-v2.webp", w: 1512, h: 1425, tone: "#fbe9e8", href: "/work/fde" },
  { slug: "projectbuilder-pro", name: "ProjectBuilder Pro", meta: "EdTech · AI learning platform", img: "/case-studies/projectbuilder-pro/workspace-ai.webp", w: 1440, h: 970, tone: "#eef5d9", href: "/work/projectbuilder-pro" },
  { slug: "citrus", name: "Citrus", meta: "SaaS · Project management", img: "/case-studies/citrus/c-overview.webp", w: 1440, h: 900, tone: "#fdf0e1", href: "/work/citrus" },
  { slug: "getikk", name: "Getikk", meta: "SaaS · WhatsApp automation", img: "/case-studies/getikk/g-api.webp", w: 1440, h: 900, tone: "#e6f4e8", href: "/work/getikk" },
];

export const otherWork = (slug: string) => allWork.filter((w) => w.slug !== slug);
