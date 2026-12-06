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
  title: "Getikk, WhatsApp automation website — Akula Sai",
  description:
    "Case study: the Getikk website, a WhatsApp Business API platform for broadcasts, chatbots, catalogues and in-chat payments.",
};

const IMG = "/case-studies/getikk";

// Getikk WhatsApp green. A deeper shade keeps headings readable on white.
const BRAND = { "--cs-accent": "#2e9b3c", "--cs-accent-light": "#4cc85a" } as React.CSSProperties;

const LIVE_URL = "https://www.getikk.com/home";

// screenshot sizes
const D = { w: 1440, h: 900 };
const M = { w: 720, h: 1558 };

// soft tints for the visual tiles
const T = { leaf: "#e6f4e8", stone: "#efeee9", sand: "#f3ece0", mist: "#eceef2", mint: "#e3f1ea", sky: "#e8eef7" };

const meta = [
  { k: "Role", v: "UI/UX Designer & Developer" },
  { k: "Company", v: "Cixcent Technologies" },
  { k: "Type", v: "SaaS · Marketing website" },
  { k: "Status", v: "Live" },
];

const bets = [
  { tone: T.leaf, n: "01", t: "Feel like WhatsApp", d: "Familiar green, chat bubbles and phone mockups, so the product feels known on sight." },
  { tone: T.mist, n: "02", t: "One feature, one block", d: "Broadcasts, chatbots, forms, payments, catalogues. Each gets its own visual and a single action." },
  { tone: T.sand, n: "03", t: "Explain the API simply", d: "WhatsApp vs Business app vs Business API, side by side, so buyers see why they need it." },
];

export default function GetikkCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero ---------- */}
        <CaseHero
          name="Getikk"
          tagline="A website that sells WhatsApp automation to businesses, in one scroll."
          tone="#e6f4e8"
          actions={
            <CaseLink href={LIVE_URL} variant="accent">
              Visit live website
            </CaseLink>
          }
        >
          <Reveal className="relative mx-auto mb-8 max-w-[min(820px,(100dvh-470px)*1.6)] md:mb-6">
            <Browser src={`${IMG}/g-hero.webp`} {...D} alt="Getikk homepage" priority />
            <Phone src={`${IMG}/gm-hero.webp`} {...M} alt="Getikk homepage on mobile" className="absolute -bottom-10 -left-1 w-[22%] -rotate-6 md:-bottom-8 md:-left-10 md:w-[160px]" max={160} />
            <Phone src={`${IMG}/gm-chatbot.webp`} {...M} alt="WhatsApp chatbot on mobile" className="absolute -right-1 -bottom-12 w-[22%] rotate-6 md:-right-10 md:-bottom-10 md:w-[160px]" max={160} />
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
              Getikk gives businesses the official WhatsApp Business API: bulk messages, chatbots, catalogues, forms and payments.
              But most buyers don&rsquo;t know what an &ldquo;API&rdquo; is, or why the free WhatsApp Business app isn&rsquo;t enough.
            </p>
            <p>The website had to explain a technical product to non-technical owners, and get them to book a demo.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              A clean, green marketing site that shows instead of tells. Every feature gets a real chat or dashboard visual, the API
              is compared side by side with the apps people already know, and &ldquo;Get Free Demo&rdquo; is always close.
            </p>
            <p>I designed it and built it, end to end.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="7" label="Features, one page" tone={T.leaf} />
            <Stat value="98%" label="WhatsApp open rate, up front" tone={T.mist} />
            <Stat value="1" label="Goal: book a demo" tone={T.sand} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the site</Heading>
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
          <Tile tone={T.stone} caption="Why the API · three options side by side, the right one highlighted">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/g-api.webp`} {...D} alt="Why choose WhatsApp Business API" />
              <Callout top="62%" side="right" dark>The one you need</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.leaf} className="md:aspect-[4/5]" caption="Connect · real chats and dashboards, not stock icons">
              <Browser src={`${IMG}/g-connect.webp`} {...D} alt="Connect with your customers through WhatsApp" className="w-full" />
            </Tile>
            <Tile tone={T.mint} className="md:aspect-[4/5]" caption="Mobile · every section rebuilt for the phone">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/gm-connect.webp`} {...M} alt="Connect section on mobile" className="mt-10" />
                <Phone src={`${IMG}/gm-broadcast.webp`} {...M} alt="Broadcasting on mobile" />
                <Phone src={`${IMG}/gm-stats.webp`} {...M} alt="Why WhatsApp marketing on mobile" className="mt-10" />
              </div>
            </Tile>
          </div>

          <Tile tone={T.mist} caption="Chatbots · a drag-and-drop flow for FAQs, orders and leads">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/g-chatbots.webp`} {...D} alt="WhatsApp chatbots" />
              <Callout top="24%">Flow builder</Callout>
              <Callout top="56%" side="right" dark>Replies in the chat</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Broadcasting · bulk messages for launches and offers">
              <Browser src={`${IMG}/g-broadcast.webp`} {...D} alt="WhatsApp broadcasting" className="w-full" />
            </Tile>
            <Tile tone={T.sky} className="md:aspect-[4/5]" caption="Click tracking · every ad click followed into the chat">
              <Browser src={`${IMG}/g-tracking.webp`} {...D} alt="WhatsApp click tracking" className="w-full" />
            </Tile>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.leaf} className="md:aspect-[4/5]" caption="Catalogue · browse, cart and pay, all inside WhatsApp">
              <Browser src={`${IMG}/g-catalogue.webp`} {...D} alt="WhatsApp catalogue" className="w-full" />
            </Tile>
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Benefits · no setup fees, templates, a free 24-hour window">
              <Browser src={`${IMG}/g-features.webp`} {...D} alt="Streamlined WhatsApp communication" className="w-full" />
            </Tile>
          </div>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Seven features could easily become seven walls of text. So each one gets a short line and a picture of the real thing,
              and the details wait for the demo call.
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
            <Stat value="Live" label="On getikk.com" tone={T.leaf} />
            <Stat value="7" label="Feature sections" tone={T.leaf} />
            <Stat value="2" label="Breakpoints, fully designed" tone={T.leaf} />
            <Stat value="End to end" label="Designed and developed" tone={T.leaf} />
          </div>
        </Section>

        <MoreWorks items={otherWork("getikk")} />
      </main>
      <Footer />
    </>
  );
}
