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
  title: "Citrus, project management tool — Akula Sai",
  description:
    "Case study: Citrus, a project management tool built around weekly sprints, team-owned tasks and five simple statuses.",
};

const IMG = "/case-studies/citrus";

// Citrus orange. A deeper shade keeps headings readable on white.
const BRAND = { "--cs-accent": "#d9811c", "--cs-accent-light": "#f2a444" } as React.CSSProperties;

const LIVE_URL = "https://citrus.ugsot.com/";

// screenshot sizes
const D = { w: 1440, h: 900 };
const M = { w: 720, h: 1558 };

// soft tints for the visual tiles
const T = { peel: "#fdf0e1", stone: "#efeee9", sand: "#f3ece0", mist: "#eceef2", cream: "#fbf3e6", sky: "#e8eef7" };

const meta = [
  { k: "Role", v: "Product Designer (UI/UX)" },
  { k: "Type", v: "SaaS · Project management" },
  { k: "Platforms", v: "Web app + website" },
  { k: "Status", v: "Live, in daily use" },
];

const bets = [
  { tone: T.peel, n: "01", t: "Work belongs to the team", d: "Tasks live under a team and its projects, not in someone’s personal backlog." },
  { tone: T.mist, n: "02", t: "One week at a time", d: "Sunday to Sunday. Every task is either on this week, or parked for later." },
  { tone: T.sand, n: "03", t: "Five statuses, everywhere", d: "Upcoming, Ongoing, In review, Completed, Live. Same words on every team." },
];

export default function CitrusCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero ---------- */}
        <CaseHero
          name="Citrus"
          tagline="Project management built for weekly sprints, without the tool sprawl."
          tone="#fdf0e1"
          actions={
            <CaseLink href={LIVE_URL} variant="accent">
              Visit website
            </CaseLink>
          }
        >
          <Reveal className="relative mx-auto mb-8 max-w-[min(820px,(100dvh-470px)*1.6)] md:mb-6">
            <Browser src={`${IMG}/c-hero.webp`} {...D} alt="Citrus website hero with the product" priority />
            <Phone src={`${IMG}/cm-sprints.webp`} {...M} alt="Weekly sprints on mobile" className="absolute -bottom-10 -left-1 w-[22%] -rotate-6 md:-bottom-8 md:-left-10 md:w-[160px]" max={160} />
            <Phone src={`${IMG}/cm-overview.webp`} {...M} alt="Overview on mobile" className="absolute -right-1 -bottom-12 w-[22%] rotate-6 md:-right-10 md:-bottom-10 md:w-[160px]" max={160} />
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
              A fast-moving tech team was shipping websites, CRMs and AI agents every week, but the work lived in chats, sheets and
              stand-ups. Nobody could see, in one place, what each team was carrying this week.
            </p>
            <p>Tools like Jira felt too heavy for a small team that plans week by week.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              Citrus is a lighter project management tool built around how the team actually works: teams own projects, projects
              hold tasks, and every task moves through the same five statuses inside a Sunday-to-Sunday sprint.
            </p>
            <p>I designed the product and its website. Today the team runs on it every day.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="5" label="Statuses, one path" tone={T.peel} />
            <Stat value="7" label="Day sprints, Sun to Sun" tone={T.mist} />
            <Stat value="3" label="Roles: head, lead, member" tone={T.sand} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the tool</Heading>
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
          <Tile tone={T.cream} caption="Overview · counts, teams and the review queue, the first screen after sign-in">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/c-overview.webp`} {...D} alt="Citrus overview" />
              <Callout top="42%" side="right" dark>What needs your review</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.stone} className="md:aspect-[4/5]" caption="Board · the week’s work by status, with owners">
              <Browser src={`${IMG}/c-board.webp`} {...D} alt="See the week on one board" className="w-full" />
            </Tile>
            <Tile tone={T.peel} className="md:aspect-[4/5]" caption="Mobile · the product story, rebuilt for phones">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/cm-board.webp`} {...M} alt="Board on mobile" className="mt-10" />
                <Phone src={`${IMG}/cm-teams.webp`} {...M} alt="Teams on mobile" />
                <Phone src={`${IMG}/cm-tracker.webp`} {...M} alt="Tracker on mobile" className="mt-10" />
              </div>
            </Tile>
          </div>

          <Tile tone={T.mist} caption="Sprints · Sunday to Sunday, with a parked list for later">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/c-sprints.webp`} {...D} alt="Log every week with sprints" />
              <Callout top="30%">This week, at a glance</Callout>
              <Callout top="56%" side="right" dark>Parked, not lost</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Statuses · one path from Upcoming to Live">
              <Browser src={`${IMG}/c-statuses.webp`} {...D} alt="Move work without a meeting" className="w-full" />
            </Tile>
            <Tile tone={T.sky} className="md:aspect-[4/5]" caption="Tracker · what your team carries, not the whole building">
              <Browser src={`${IMG}/c-tracker.webp`} {...D} alt="Team tracker" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.cream} caption="Teams · spin up a team, invite people, collaborate in one place">
            <Browser src={`${IMG}/c-teams.webp`} {...D} alt="Spin up teams" className="w-full max-w-[1000px]" />
          </Tile>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Every extra field makes a tool slower to use. So Citrus skips story points, epics and custom workflows. Fewer choices,
              and the board stays honest because updating it takes seconds.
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
            <Stat value="Live" label="In daily use by the team" tone={T.peel} />
            <Stat value="1" label="Board for every team" tone={T.peel} />
            <Stat value="5" label="Statuses on every team" tone={T.peel} />
            <Stat value="2" label="Product + website" tone={T.peel} />
          </div>
        </Section>

        <MoreWorks items={otherWork("citrus")} />
      </main>
      <Footer />
    </>
  );
}
