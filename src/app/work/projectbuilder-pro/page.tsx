import type { Metadata } from "next";
import { Suspense } from "react";
import Locked from "@/components/case-study/Locked";
import Footer from "@/components/footer/Footer";
import {
  Browser,
  Callout,
  CaseHeader,
  CaseHero,
  CaseLink,
  Heading,
  Label,
  MoreWorks,
  Reveal,
  Section,
  Stat,
  StatusBadge,
  TextBlock,
  Tile,
} from "@/components/case-study/ui";
import { otherWork } from "@/components/case-study/projects";

export const metadata: Metadata = {
  title: "ProjectBuilder Pro, AI learning platform — Akula Sai",
  description: "Case study: ProjectBuilder Pro, one AI-powered platform where developers learn, build and ship real-world projects.",
};

const IMG = "/case-studies/projectbuilder-pro";
const FIGMA_URL = "https://www.figma.com/design/BK2MCq33lHwtrFNXvvYQQk/ProjectBuilder-pro?node-id=1-32268";

// ProjectBuilder Pro brand: lime on near-black. The darker olive keeps headings readable on white.
const BRAND = { "--cs-accent": "#4d7a00", "--cs-accent-light": "#d4ff5c" } as React.CSSProperties;

// soft tints for the visual tiles
const T = { lime: "#eef5d9", stone: "#efeee9", mint: "#e3f3ec", sky: "#e6f0fb", sand: "#f2eddf" };

const meta = [
  { k: "Role", v: "Product Designer (UI/UX)" },
  { k: "Type", v: "EdTech · AI platform" },
  { k: "Platforms", v: "Web + desktop app" },
  { k: "Status", v: "In development" },
];

const bets = [
  { tone: T.lime, n: "01", t: "Real projects, not toy tutorials", d: "Every project starts from a business problem, with requirements, a timeline and success criteria." },
  { tone: T.sky, n: "02", t: "AI as a mentor, not a cheat", d: "The assistant gives hints and pseudo-code first. The full solution costs credits." },
  { tone: T.mint, n: "03", t: "Proof at the end", d: "AI engineering review, GitHub workflow and a certificate turn work into a portfolio." },
];

function ProjectBuilderProCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero (dark, like the product) ---------- */}
        <CaseHero
          name="ProjectBuilder Pro"
          tagline="One AI-powered platform where developers learn, build and ship real projects."
          tone="#0c0c0c"
          dark
          actions={
            <>
              <CaseLink href={FIGMA_URL} variant="brand">
                View in Figma
              </CaseLink>
              <StatusBadge dark>In development</StatusBadge>
            </>
          }
        >
          <Reveal className="relative mx-auto max-w-[min(820px,(100dvh-470px)*1.5)]">
            <Browser src={`${IMG}/website-hero.webp`} w={1440} h={800} alt="ProjectBuilder Pro landing page" priority />
          </Reveal>
        </CaseHero>

        {/* ---------- meta ---------- */}
        <Section className="pt-6 pb-0 sm:pt-8 sm:pb-0">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-ink/10 lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k} className="bg-white p-4 sm:p-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-ink/50 uppercase">{m.k}</p>
                <p className="mt-1.5 text-[15px] font-bold sm:text-base">{m.v}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ---------- context & solution ---------- */}
        <Section className="space-y-10 sm:space-y-20">
          <TextBlock title="The Context">
            <p>
              Developers learn from tutorials, but rarely build anything close to real work. Projects are scattered across
              YouTube, GitHub and blog posts, with no feedback and nothing to show at the end.
            </p>
            <p>Tutorial knowledge doesn&rsquo;t turn into job-ready skill.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              ProjectBuilder Pro puts the whole journey in one place: pick a real-world project, follow a structured brief, build
              in an AI-assisted workspace, get an engineering review and earn a certificate.
            </p>
            <p>Mentors, discussions and a learning dashboard keep developers moving from start to ship.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="9" label="Parts in every project brief" tone={T.lime} />
            <Stat value="2" label="Phases: learn, then build" tone={T.sky} />
            <Stat value="~130" label="Screens designed" tone={T.mint} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the platform</Heading>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:mt-10 md:grid-cols-3">
            {bets.map((b, i) => (
              <Reveal key={b.n} delay={i * 0.06}>
                <div className="h-full rounded-lg p-6" style={{ background: b.tone }}>
                  <p className="text-3xl font-bold text-[var(--cs-accent)]">{b.n}</p>
                  <p className="mt-4 text-lg font-bold">{b.t}</p>
                  <p className="mt-1.5 text-[15px] text-ink/65">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---------- gallery ---------- */}
        <div className="mx-auto w-full max-w-[1400px] space-y-3 px-4 sm:px-6">
          <Tile tone={T.stone} caption="Library · real-world projects, filtered by level, tech and time">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/library.webp`} w={1440} h={2084} alt="Project library with filters and project cards" />
              <Callout top="12%">Filter by level, tech and time</Callout>
              <Callout top="22%" side="right" dark>Production-style projects</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.lime} className="md:aspect-[4/5]" caption="Project brief · overview, timeline and success criteria">
              <Browser src={`${IMG}/overview.webp`} w={1440} h={2064} alt="Project overview with timeline" className="w-full" />
            </Tile>
            <Tile tone={T.sky} className="md:aspect-[4/5]" caption="Execution flow · how the system works, step by step">
              <Browser src={`${IMG}/execution.webp`} w={1440} h={1849} alt="Execution flow diagram" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.stone} caption="AI workspace · code, run tests and get hints without leaving the editor">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/workspace-ai.webp`} w={1440} h={970} alt="AI coding workspace with BuildSpace AI chat" />
              <Callout top="14%" side="right">Tests run live</Callout>
              <Callout top="40%" side="right" dark>Hints before answers</Callout>
              <Callout top="74%">Solution costs credits</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.mint} className="md:aspect-[4/5]" caption="AI review · scores architecture, security and scale">
              <Browser src={`${IMG}/ai-review.webp`} w={1440} h={1140} alt="AI engineering review with scores" className="w-full" />
            </Tile>
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Mentors · book a 1:1 session with an industry engineer">
              <Browser src={`${IMG}/mentor.webp`} w={1440} h={1426} alt="Connect with a mentor" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.lime} caption="Dashboard · progress, streaks and what to build next">
            <Browser src={`${IMG}/dashboard.webp`} w={1440} h={1746} alt="Learner dashboard" className="w-full max-w-[1000px]" />
          </Tile>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Learners wanted the AI to just give answers. But learning needs a little struggle. So the assistant leads with hints,
              pseudo-code and explanations, and the full solution is there only when they choose to spend a credit.
            </p>
          </TextBlock>
        </Section>

        {/* ---------- where it stands ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Where it stands</Label>
            <Heading>Designed end to end, now in development</Heading>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat value="31" label="Design sections" tone={T.lime} />
            <Stat value="~130" label="Screens" tone={T.lime} />
            <Stat value="11" label="Onboarding screens" tone={T.lime} />
            <Stat value="Web + app" label="Mac & Windows downloads" tone={T.lime} />
          </div>
        </Section>

        <MoreWorks items={otherWork("projectbuilder-pro")} />
      </main>
      <Footer />
    </>
  );
}

/** Password-protected: the case study only renders once the visitor has unlocked it. */
export default function Page() {
  return (
    <Suspense fallback={null}>
      <Locked slug="projectbuilder-pro" title="ProjectBuilder Pro">
        <ProjectBuilderProCaseStudy />
      </Locked>
    </Suspense>
  );
}
