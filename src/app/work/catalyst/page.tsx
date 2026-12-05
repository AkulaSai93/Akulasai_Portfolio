import type { Metadata } from "next";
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
  Phone,
  Reveal,
  Section,
  Stat,
  TextBlock,
  Tile,
} from "@/components/case-study/ui";
import { otherWork } from "@/components/case-study/projects";

export const metadata: Metadata = {
  title: "uGSOT Catalyst, technology accelerator — Akula Sai",
  description:
    "Case study: uGSOT Catalyst by upGrad School of Technology, a 2-year online tech accelerator students take alongside college. Website and engagement, designed end to end.",
};

const IMG = "/case-studies/catalyst";

// upGrad red, used for this case study's accents
const BRAND = { "--cs-accent": "#d71920", "--cs-accent-light": "#ff4d4f" } as React.CSSProperties;

const LIVE_URL = "https://sot.upgrad.com/catalyst";
// TODO: swap in the Figma link once it's shared
const FIGMA_URL = LIVE_URL;

// screenshot sizes
const D = { w: 1440, h: 900 };
const M = { w: 720, h: 1558 };

// soft tints for the visual tiles
const T = { rose: "#fbe9e8", stone: "#efeee9", sand: "#f3ece0", mist: "#eceef2", blush: "#f7e4e1", sky: "#e8eef7" };

const meta = [
  { k: "Role", v: "Product Designer (UI/UX)" },
  { k: "Company", v: "upGrad School of Technology" },
  { k: "Scope", v: "Website + engagement" },
  { k: "Status", v: "Live" },
];

const bets = [
  { tone: T.rose, n: "01", t: "A partner, not a replacement", d: "Catalyst sits beside the degree. Side by side, never against the college." },
  { tone: T.mist, n: "02", t: "Show all 24 months", d: "Classes, semesters, projects and milestones, so the two years feel real." },
  { tone: T.sand, n: "03", t: "Proof over promises", d: "Prize pools, internships, mentors and a Tech Score students can track." },
];

export default function CatalystCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero ---------- */}
        <CaseHero
          name="Catalyst"
          tagline="Your college gives you a degree. Catalyst helps you catalyze it."
          tone="#fdeceb"
          actions={
            <>
              <CaseLink href={LIVE_URL} variant="accent">
                Visit live website
              </CaseLink>
              <CaseLink href={FIGMA_URL} variant="outline">
                View in Figma
              </CaseLink>
            </>
          }
        >
          <Reveal className="relative mx-auto mb-8 max-w-[min(820px,(100dvh-380px)*1.6)] md:mb-6">
            <Browser src={`${IMG}/d-hero.webp`} {...D} alt="uGSOT Catalyst website hero" priority />
            <Phone src={`${IMG}/m-hero.webp`} {...M} alt="Catalyst hero on mobile" className="absolute -bottom-10 -left-1 w-[22%] -rotate-6 md:-bottom-8 md:-left-10 md:w-[160px]" max={160} />
            <Phone src={`${IMG}/m-win.webp`} {...M} alt="₹1 Cr hackathons on mobile" className="absolute -right-1 -bottom-12 w-[22%] rotate-6 md:-right-10 md:-bottom-10 md:w-[160px]" max={160} />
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
              Most engineering students get a degree, but not the skills, projects or exposure the industry asks for. So they buy
              one course after another and still don&rsquo;t know what to learn next.
            </p>
            <p>upGrad School of Technology built Catalyst to fix that. It was a new idea, and it needed to be explained.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              A story-led website that answers one question at a time: what Catalyst is, what students win, what the two years look
              like, and why it works alongside their college, not instead of it.
            </p>
            <p>The same voice carries into the engagement sessions, so the first click and the first live class feel connected.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="24" label="Months, alongside college" tone={T.rose} />
            <Stat value="350+" label="Live classes" tone={T.mist} />
            <Stat value="₹1 Cr" label="Hackathon prize pool" tone={T.sand} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the story</Heading>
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
          <Tile tone={T.stone} caption="Your college vs Catalyst · side by side, never against">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-college.webp`} {...D} alt="Your college and Catalyst, side by side" />
              <Callout top="22%">What your college gives</Callout>
              <Callout top="44%" side="right" dark>What Catalyst adds</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.rose} className="md:aspect-[4/5]" caption="Build. Compete. Win. · prizes and internships up front">
              <Browser src={`${IMG}/d-win.webp`} {...D} alt="₹1 Cr hackathons and guaranteed internships" className="w-full" />
            </Tile>
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Mobile · every section rebuilt for the phone">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/m-college.webp`} {...M} alt="College vs Catalyst on mobile" className="mt-10" />
                <Phone src={`${IMG}/m-courses.webp`} {...M} alt="Why buy 10 courses, on mobile" />
                <Phone src={`${IMG}/m-score.webp`} {...M} alt="Tech Score on mobile" className="mt-10" />
              </div>
            </Tile>
          </div>

          <Tile tone={T.mist} caption="Two years · seven stages, from Learn to Breakthrough">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-journey.webp`} {...D} alt="Two years, one serious transformation" />
              <Callout top="30%" side="right" dark>Scroll-driven journey</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.blush} className="md:aspect-[4/5]" caption="One journey · roadmap, peers, mentors, stacked as you scroll">
              <Browser src={`${IMG}/d-courses.webp`} {...D} alt="Why buy 10 courses when you can have one journey" className="w-full" />
            </Tile>
            <Tile tone={T.sky} className="md:aspect-[4/5]" caption="Complete Techie · six personas, one engineer">
              <Browser src={`${IMG}/d-techie.webp`} {...D} alt="Become a complete techie" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.stone} caption="Build with the world · a clear path from first PR to GSoC">
            <Browser src={`${IMG}/d-gsoc.webp`} {...D} alt="Open source and GSoC path" className="w-full max-w-[1000px]" />
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.mist} className="md:aspect-[4/5]" caption="ProjectBuilder Pro · the build playground, free inside Catalyst">
              <Browser src={`${IMG}/d-pbp.webp`} {...D} alt="ProjectBuilder Pro inside Catalyst" className="w-full" />
            </Tile>
            <Tile tone={T.rose} className="md:aspect-[4/5]" caption="Mentors · people who have done it, by role">
              <Browser src={`${IMG}/d-mentors.webp`} {...D} alt="Learn from people who have done it" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.sand} caption="Tech Score · an honest answer to “am I actually getting better?”">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-score.webp`} {...D} alt="The Catalyst Tech Score" />
              <Callout top="46%">One score, six signals</Callout>
            </div>
          </Tile>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              A new category needs a lot of explaining, and long pages lose people. So each screen carries one idea, the heavy parts
              move as you scroll, and the Apply button is never more than a section away.
            </p>
          </TextBlock>
        </Section>

        {/* ---------- outcome ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Outcome</Label>
            <Heading>What shipped</Heading>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat value="Live" label="On sot.upgrad.com" tone={T.rose} />
            <Stat value="20+" label="Story-led sections" tone={T.rose} />
            <Stat value="6" label="Learner personas" tone={T.rose} />
            <Stat value="2" label="Breakpoints, fully designed" tone={T.rose} />
          </div>
        </Section>

        <MoreWorks items={otherWork("catalyst")} />
      </main>
      <Footer />
    </>
  );
}
