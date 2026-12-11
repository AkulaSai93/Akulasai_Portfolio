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
    page.tsx                homepage
    work/page.tsx           "More work" (live sites)
    work/<slug>/page.tsx    case studies
    api/case-study/         re-lock + status checks for password-protected case studies
  components/
    common/      SmoothScroll, SplitHeading (shared)
    nav/         DockNav (floating dock, every page)
    hero/        homepage hero (headline, award chips, mascot, ribbon)
    about/       about section
    approach/    process section
    work/        homepage work grid, gallery strip, certificates, All work grid
    case-study/  case study building blocks (ui.tsx) + password screen (Locked, PasswordGate)
    footer/      footer + ribbon
  data/
    site.ts      email + social links (used everywhere)
    projects.ts  card artwork, "More work" strip, which case studies are locked
  lib/
    caseLock.ts         password check helpers (server only)
    caseLockActions.ts  unlock form action
public/
  case-studies/<slug>/   case study screens
  projects/thumbs/       homepage card artwork (*-top / *-art) and All work shots
  gallery/               design gallery card artwork
  certificates/, logos/  about section assets
```

## Password-protected case studies

Some case studies ask for a password (set `CASE_STUDY_PASSWORD` in the environment to change it).
To lock or unlock a case study, edit `LOCKED_SLUGS` in `src/data/projects.ts` and wrap or
unwrap its page in `<Locked>`.

## Images

Images are WebP in `public/` and go through `next/image`, which serves AVIF (or WebP) at the
size each screen needs. When you change an image, give it a new filename (e.g. `-v2`): optimized
copies are cached for 31 days.
