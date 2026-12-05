/** every project, for the moving "More work" strip on case study pages */
export type WorkItem = { slug: string; name: string; meta: string; img: string; w: number; h: number; tone: string; href: string };

export const allWork: WorkItem[] = [
  { slug: "erp24k", name: "ERP24K Jewellery ERP", meta: "Enterprise · ERP application", img: "/case-studies/erp24k/d-dashboard.webp", w: 1920, h: 1319, tone: "#e6f5fe", href: "/work/erp24k" },
  { slug: "projectbuilder-pro", name: "ProjectBuilder Pro", meta: "EdTech · AI learning platform", img: "/case-studies/projectbuilder-pro/workspace-ai.webp", w: 1440, h: 970, tone: "#eef5d9", href: "/work/projectbuilder-pro" },
  { slug: "capstone", name: "Capstone Flight Booking", meta: "Travel · Booking + admin panel", img: "/case-studies/capstone/results.webp", w: 1440, h: 1060, tone: "#e8eff8", href: "/work/capstone" },
  { slug: "fde", name: "FDE Program", meta: "EdTech · Website + LMS", img: "/case-studies/fde/dashboard-v2.webp", w: 1512, h: 1425, tone: "#fbe9e8", href: "/work/fde" },
  { slug: "catalyst", name: "uGSOT Catalyst", meta: "EdTech · Website + engagement", img: "/case-studies/catalyst/d-college.webp", w: 1440, h: 900, tone: "#fdeceb", href: "/work/catalyst" },
  { slug: "getikk", name: "Getikk", meta: "SaaS · WhatsApp automation", img: "/projects/thumbs/getikk.webp", w: 1418, h: 1112, tone: "#dff1e8", href: "/#work" },
  { slug: "erp24k-schemes", name: "ERP24K Schemes", meta: "Jewellery SaaS · Website", img: "/projects/thumbs/erp24k-schemes.webp", w: 1600, h: 556, tone: "#e3ecfb", href: "/#work" },
  { slug: "learning-platform", name: "Job-Focused Learning", meta: "EdTech · Website", img: "/projects/thumbs/learning-platform.webp", w: 1600, h: 907, tone: "#fdf3cf", href: "/#work" },
  { slug: "upgrad-sot", name: "upGrad School of Technology", meta: "EdTech · Website", img: "/projects/thumbs/upgrad-sot.webp", w: 1600, h: 908, tone: "#fbe3e3", href: "/#work" },
  { slug: "renewbin", name: "RenewBin", meta: "Sustainability · Product design", img: "/projects/thumbs/renewbin.webp", w: 1444, h: 1032, tone: "#e3e9da", href: "/#work" },
];

export const otherWork = (slug: string) => allWork.filter((w) => w.slug !== slug);
