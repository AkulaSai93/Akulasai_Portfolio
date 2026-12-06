# Akula Sai — Portfolio

Personal portfolio built with Next.js (App Router), Tailwind CSS v4, Motion, GSAP and Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

```
src/
  app/
    page.tsx              homepage
    work/page.tsx         "More work" (live sites)
    work/<slug>/page.tsx  case studies
  components/
    common/      SmoothScroll, SplitHeading (shared)
    nav/         DockNav (floating dock, every page)
    hero/        homepage hero
    about/       about section
    approach/    process section
    work/        homepage work grid, gallery strip, certificates, All work grid
    case-study/  case study building blocks (ui.tsx) + "More work" data (projects.ts)
    footer/      footer + ribbon
public/
  case-studies/<slug>/   case study screens
  projects/thumbs/       homepage card artwork (*-top / *-art) and All work shots
  gallery/               design gallery card artwork
  certificates/, logos/  about section assets
```

Images are WebP and go through `next/image`; when you change an image, give it a new
filename (e.g. `-v2`) so cached copies are not reused.
