import type { Metadata } from "next";
import { Suspense } from "react";
import Locked from "@/components/case-study/Locked";
import Image from "next/image";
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
  TextBlock,
  Tile,
} from "@/components/case-study/ui";
import { otherWork } from "@/components/case-study/projects";

export const metadata: Metadata = {
  title: "FDE Program, website and LMS — Akula Sai",
  description:
    "Case study: the AI Forward Deployed Engineer program by upGrad School of Technology, its website and the learning platform behind it.",
};

const IMG = "/case-studies/fde";

// FDE brand: upGrad red on near-black. The deeper red keeps headings readable on white.
const BRAND = { "--cs-accent": "#d3202a", "--cs-accent-light": "#ff3b3b" } as React.CSSProperties;

const WEBSITE_URL = "https://sot.upgrad.com/courses/fde";
const LMS_URL = "https://fde-dashboard-ten.vercel.app/dashboard";

// soft tints for the visual tiles
const T = { rose: "#fbe9e8", stone: "#efeee9", sand: "#f3ece0", mist: "#eceef2", blush: "#f7e4e1" };

const meta = [
  { k: "Role", v: "Product Designer (UI/UX)" },
  { k: "Company", v: "upGrad School of Technology" },
  { k: "Platforms", v: "Website + LMS" },
  { k: "Status", v: "Live" },
];

const bets = [
  { tone: T.rose, n: "01", t: "Free to watch, paid to build", d: "Every video is free. ₹99 unlocks notes, practice, community and the certificate." },
  { tone: T.mist, n: "02", t: "Progress you can feel", d: "Streaks, a progress ring and a leaderboard make every topic count." },
  { tone: T.sand, n: "03", t: "Ship, don’t just study", d: "Real projects with a brief, tasks and a repo, so learners leave with proof." },
];

/** a cropped product card floating over the hero dashboard */
function Float({ src, w, h, alt, className }: { src: string; w: number; h: number; alt: string; className: string }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-lg border border-white/10 bg-[#141414] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] ${className}`}
    >
      <Image src={src} width={w} height={h} sizes="(min-width: 768px) 360px, 45vw" alt={alt} className="h-auto w-full" />
    </div>
  );
}

function FdeCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero (dark, like the product) ---------- */}
        <CaseHero
          name="FDE"
          fullName="Forward Deployed Engineer"
          tagline="A website and LMS for engineers who take AI from demo to deployment."
          tone="#0c0c0c"
          dark
          actions={
            <>
              <CaseLink href={WEBSITE_URL} variant="accent">
                Visit website
              </CaseLink>
              <CaseLink href={LMS_URL} variant="ghost">
                Open the LMS
              </CaseLink>
            </>
          }
        >
          <Reveal className="relative mx-auto mb-6 max-w-[min(1040px,(100dvh-390px)*1.45)] md:mb-10">
            <Browser src={`${IMG}/hero-dash.webp`} w={1512} h={1000} alt="FDE learning dashboard" priority />
            {/* floating product moments around the dashboard */}
            <Float
              src={`${IMG}/f-paid.webp`}
              w={635}
              h={437}
              alt="Payment successful"
              className="-top-4 -left-2 w-[30%] -rotate-3 md:top-[10%] md:-left-20 md:w-[250px]"
            />
            <Float
              src={`${IMG}/f-community.webp`}
              w={384}
              h={206}
              alt="FDE WhatsApp community"
              className="top-[34%] -right-2 w-[34%] rotate-2 md:-right-20 md:w-[280px]"
            />
            <Float
              src={`${IMG}/f-streak.webp`}
              w={378}
              h={206}
              alt="11 day streak"
              className="-bottom-6 left-[6%] w-[34%] -rotate-2 md:-bottom-10 md:left-[10%] md:w-[280px]"
            />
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
              Building an AI demo is easy. Making it work inside a real business is the hard part, and that&rsquo;s the job of a
              Forward Deployed Engineer. upGrad School of Technology wanted a program to teach it.
            </p>
            <p>It needed a website that sells the idea, and a platform that keeps learners going.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              A bold, dark website that explains the role in one scroll, and an LMS built around one loop: watch, read, practise,
              ship. All the videos are free on YouTube. A one-time ₹99 unlocks everything else.
            </p>
            <p>Both share one look, so moving from the site to the platform feels seamless.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="371" label="Lessons" tone={T.rose} />
            <Stat value="9" label="Phases" tone={T.mist} />
            <Stat value="₹99" label="One-time unlock" tone={T.sand} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the program</Heading>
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
          <Tile tone={T.stone} caption="Website · the role, the loop and the mentor, in one scroll">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/web-hero.webp`} w={1440} h={1450} alt="FDE program website hero" />
              <Callout top="18%">One clear promise</Callout>
              <Callout top="58%" side="right" dark>Discover, build, deploy, own</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.rose} className="md:aspect-[4/5]" caption="Unlock · one price, everything listed, no surprises">
              <Browser src={`${IMG}/unlock.webp`} w={1512} h={980} alt="Unlock access for ₹99" className="w-full" />
            </Tile>
            <Tile tone={T.mist} className="md:aspect-[4/5]" caption="Welcome · a quick tour of what’s inside">
              <Browser src={`${IMG}/welcome.webp`} w={1512} h={1046} alt="Welcome screen" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.blush} caption="Dashboard · pick up where you left off, with streaks and progress in view">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/dashboard-v2.webp`} w={1512} h={1425} alt="Learner dashboard" />
              <Callout top="14%">Resume in one click</Callout>
              <Callout top="12%" side="right" dark>Progress ring</Callout>
              <Callout top="84%" side="right">Weekly streak</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Videos · every lesson, searchable by phase">
              <Browser src={`${IMG}/videos-v2.webp`} w={1512} h={1100} alt="Video library" className="w-full" />
            </Tile>
            <Tile tone={T.stone} className="md:aspect-[4/5]" caption="Notes · structured by phase, readable in minutes">
              <Browser src={`${IMG}/notes.webp`} w={1512} h={1100} alt="Structured notes" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.mist} caption="Projects · real builds with a brief, tasks and a repo">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/projects.webp`} w={1512} h={1150} alt="Projects to ship" />
              <Callout top="20%" side="right" dark>Portfolio-ready builds</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.rose} className="md:aspect-[4/5]" caption="Quizzes · quick MCQ checks after every phase">
              <Browser src={`${IMG}/quiz-list.webp`} w={1512} h={952} alt="MCQ checks" className="w-full" />
            </Tile>
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Leaderboard · a little competition keeps the streak alive">
              <Browser src={`${IMG}/leaderboard.webp`} w={1512} h={1100} alt="Leaderboard" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.blush} caption="Certificate · the finish line, always in sight">
            <Browser src={`${IMG}/certificate.webp`} w={1512} h={831} alt="Certificate progress" className="w-full max-w-[1000px]" />
          </Tile>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Free videos could make the paid tier feel pointless. So the platform shows exactly what ₹99 adds, and locked items stay
              visible with a small lock instead of disappearing.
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
            <Stat value="Live" label="Website + LMS" tone={T.rose} />
            <Stat value="1,240+" label="Community members" tone={T.rose} />
            <Stat value="132 hr" label="Of learning content" tone={T.rose} />
            <Stat value="11" label="LMS sections designed" tone={T.rose} />
          </div>
        </Section>

        <MoreWorks items={otherWork("fde")} />
      </main>
      <Footer />
    </>
  );
}

/** Password-protected: the case study only renders once the visitor has unlocked it. */
export default function Page() {
  return (
    <Suspense fallback={null}>
      <Locked slug="fde" title="FDE Program">
        <FdeCaseStudy />
      </Locked>
    </Suspense>
  );
}
