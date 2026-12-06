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
  title: "Aimerz, website redesign — Akula Sai",
  description:
    "Case study: redesigning the Aimerz website, a job-focused learning platform with courses, internships, masterclasses and placements.",
};

const IMG = "/case-studies/aimerz";

// Aimerz yellow. A deeper gold keeps headings readable on white.
const BRAND = { "--cs-accent": "#c98a00", "--cs-accent-light": "#ffc21a" } as React.CSSProperties;

const LIVE_URL = "https://aimerz.ai/";

// screenshot sizes
const D = { w: 1440, h: 900 };
const M = { w: 720, h: 1558 };

// soft tints for the visual tiles
const T = { sun: "#fff4d6", stone: "#efeee9", sand: "#f3ece0", mist: "#eceef2", cream: "#fbf1dc", sky: "#e8eef7" };

const meta = [
  { k: "Role", v: "UI/UX Designer" },
  { k: "Type", v: "EdTech · Website redesign" },
  { k: "Platforms", v: "Desktop + mobile web" },
  { k: "Status", v: "Live" },
];

const bets = [
  { tone: T.sun, n: "01", t: "Lead with the job", d: "The headline, numbers and hiring logos all say one thing: this gets you hired." },
  { tone: T.mist, n: "02", t: "One card, every course", d: "Same card for every program: duration, language, format and projects at a glance." },
  { tone: T.sand, n: "03", t: "Proof in every scroll", d: "Internship certificates, before-and-after learners and real reviews, not just claims." },
];

export default function AimerzCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero ---------- */}
        <CaseHero
          name="Aimerz"
          tagline="Redesigning India’s first job-focused learning platform."
          tone="#fff4d6"
          actions={
            <CaseLink href={LIVE_URL} variant="solid">
              Visit live website
            </CaseLink>
          }
        >
          <Reveal className="relative mx-auto mb-8 max-w-[min(820px,(100dvh-470px)*1.6)] md:mb-6">
            <Browser src={`${IMG}/d-hero.webp`} {...D} alt="Aimerz homepage" priority />
            <Phone src={`${IMG}/m-hero.webp`} {...M} alt="Aimerz homepage on mobile" className="absolute -bottom-10 -left-1 w-[22%] -rotate-6 md:-bottom-8 md:-left-10 md:w-[160px]" max={160} />
            <Phone src={`${IMG}/m-lab.webp`} {...M} alt="Learning Lab on mobile" className="absolute -right-1 -bottom-12 w-[22%] rotate-6 md:-right-10 md:-bottom-10 md:w-[160px]" max={160} />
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
              Aimerz does a lot: job-focused courses, virtual internships, free masterclasses, projects and placements. But a student
              landing on the site had to work hard to see why it was different from every other course website.
            </p>
            <p>The promise was strong. The page wasn&rsquo;t telling it.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              A redesign built around one idea: Aimerz gets you a job. Every section moves a student one step closer, from the first
              number to the last FAQ, in a warm yellow that feels friendly, not corporate.
            </p>
            <p>Clear course cards, real proof and a talk-to-an-expert ending for anyone still unsure.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="5000+" label="Enrolled students" tone={T.sun} />
            <Stat value="350+" label="Placed students" tone={T.mist} />
            <Stat value="250+" label="Hiring partners" tone={T.sand} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the redesign</Heading>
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
          <Tile tone={T.cream} caption="Courses · one card format, so programs are easy to compare">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-courses.webp`} {...D} alt="Job-focused courses" />
              <Callout top="40%">Duration and format up front</Callout>
              <Callout top="60%" side="right" dark>One clear action</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.stone} className="md:aspect-[4/5]" caption="Internships · real company briefs, shown as cards">
              <Browser src={`${IMG}/d-internships.webp`} {...D} alt="Virtual internships with leading companies" className="w-full" />
            </Tile>
            <Tile tone={T.sun} className="md:aspect-[4/5]" caption="Mobile · every section rebuilt for the phone">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/m-hiring.webp`} {...M} alt="Hiring partners on mobile" className="mt-10" />
                <Phone src={`${IMG}/m-courses.webp`} {...M} alt="Courses on mobile" />
                <Phone src={`${IMG}/m-why.webp`} {...M} alt="Why Aimerz on mobile" className="mt-10" />
              </div>
            </Tile>
          </div>

          <Tile tone={T.mist} caption="Learning Lab · free masterclasses with the price cut shown clearly">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-lab.webp`} {...D} alt="Aimerz Learning Lab masterclasses" />
              <Callout top="30%" side="right" dark>Recent and upcoming</Callout>
              <Callout top="58%">Free, not ₹999</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Projects · 100+ builds, sorted by level">
              <Browser src={`${IMG}/d-projects.webp`} {...D} alt="Learn and apply projects" className="w-full" />
            </Tile>
            <Tile tone={T.cream} className="md:aspect-[4/5]" caption="Learners · from fresher to hired, side by side">
              <Browser src={`${IMG}/d-learners.webp`} {...D} alt="Learner before and after" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.sun} caption="#CodeKaregaBharat · a Republic Day campaign for a free, nationwide skill assessment">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-ckb-banner.webp`} w={1440} h={962} alt="This Republic Day, free skill assessment for Bharat" />
              <Callout top="78%">Tricolour, kept subtle</Callout>
              <Callout top="40%" side="right" dark>Founder-led</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.cream} className="md:aspect-[4/5]" caption="Campaign page · dates, eligibility and sign-up in one view">
              <Browser src={`${IMG}/d-ckb.webp`} {...D} alt="Code Karega Bharat registration page" className="w-full" />
            </Tile>
            <Tile tone={T.mist} className="md:aspect-[4/5]" caption="Campaign on mobile · register in a single scroll">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/m-ckb.webp`} {...M} alt="Code Karega Bharat on mobile" className="mt-10" />
                <Phone src={`${IMG}/m-ckb-banner.webp`} {...M} alt="Republic Day banner on mobile" />
                <Phone src={`${IMG}/m-ckb-highlights.webp`} {...M} alt="Event highlights on mobile" className="mt-10" />
              </div>
            </Tile>
          </div>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Yellow is loud, and too much of it tires the eye. So it marks only what matters: the key words, the buttons and the
              highlights. Everything else stays white and calm.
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
            <Stat value="Live" label="On aimerz.ai" tone={T.sun} />
            <Stat value="4" label="Courses, one card format" tone={T.sun} />
            <Stat value="4.5/5" label="From 2000+ reviews" tone={T.sun} />
            <Stat value="2" label="Breakpoints, fully designed" tone={T.sun} />
          </div>
        </Section>

        <MoreWorks items={otherWork("aimerz")} />
      </main>
      <Footer />
    </>
  );
}
