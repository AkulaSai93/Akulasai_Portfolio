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
  title: "Capstone, flight booking platform — Akula Sai",
  description: "Case study: Capstone, a flight booking website and the admin panel that runs it, from search to seat to refund.",
};

const IMG = "/case-studies/capstone";
const FIGMA_URL = "https://www.figma.com/design/WJ9YdoaAf0LDFJyR6UfqRI/Capestone-Project?node-id=1-14410";

// Capstone brand blue (from the product's theme settings)
const BRAND = { "--cs-accent": "#335988", "--cs-accent-light": "#9cbbe0" } as React.CSSProperties;

// soft tints for the visual tiles
const T = { sky: "#e8eff8", sand: "#f3ece0", mint: "#e3f1ea", stone: "#efeee9", lilac: "#ebe8f6" };

const meta = [
  { k: "Role", v: "UI/UX Designer" },
  { k: "Type", v: "Travel · Flight booking" },
  { k: "Platforms", v: "Website + admin panel" },
  { k: "Scope", v: "End-to-end product" },
];

const bets = [
  { tone: T.sky, n: "01", t: "Search is the homepage", d: "The search card sits in the hero, with popular routes one tap away." },
  { tone: T.sand, n: "02", t: "Price never hides", d: "The total and any discount stay in view at every step, down to the seat." },
  { tone: T.mint, n: "03", t: "One admin pattern", d: "Stats, table, filters and a modal. Learn one module and you know all 13." },
];

function CapstoneCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero ---------- */}
        <CaseHero name="Capstone" tagline="Flight booking that stays calm, from search to seat to refund." tone="#e8eff8"
          actions={
            <CaseLink href={FIGMA_URL} variant="accent">
              View in Figma
            </CaseLink>
          }
        >
          <Reveal className="relative mx-auto max-w-[min(780px,(100dvh-470px)*1.6)]">
            <Browser src={`${IMG}/home-hero.webp`} w={1440} h={820} alt="Capstone homepage with flight search" priority />
            <div className="absolute -right-1 -bottom-10 w-[30%] rotate-3 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-[0_24px_50px_-28px_rgba(20,20,20,0.45)] md:-right-8 md:-bottom-8 md:w-[190px]">
              <Image src={`${IMG}/travellers.webp`} width={259} height={268} sizes="(min-width: 768px) 190px, 30vw" alt="Traveller and cabin class picker" className="h-auto w-full" />
            </div>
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
              Booking a flight should take minutes, but most sites bury it under banners, pop-ups and prices that change at the
              last step. Behind the scenes, ops teams juggle bookings, refunds and fares across separate tools.
            </p>
            <p>Travellers lose trust. Admins lose time.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              Capstone is two products on one system: a booking website that gets travellers from search to seat in four clear
              steps, and an admin panel that runs flights, bookings, refunds and even the site&rsquo;s own look.
            </p>
            <p>Same blue, same patterns, so both sides feel like one product.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="4" label="Steps from search to pay" tone={T.sky} />
            <Stat value="13" label="Admin modules" tone={T.sand} />
            <Stat value="2" label="Sides, one system" tone={T.mint} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the product</Heading>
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

        {/* ---------- gallery: traveller side ---------- */}
        <div className="mx-auto w-full max-w-[1400px] space-y-3 px-4 sm:px-6">
          <Tile tone={T.sky} caption="Results · filter by stops, airline and time, book in one tap">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/results.webp`} w={1440} h={1060} alt="Flight results with filters" />
              <Callout top="22%">Filters with live prices</Callout>
              <Callout top="44%" side="right" dark>Duration and stops at a glance</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Fares · compare what each fare includes, side by side">
              <div className="relative w-full">
                <Browser src={`${IMG}/fare.webp`} w={997} h={850} alt="Choose your fare modal" />
                <Callout top="30%" side="right" dark>Recommended fare</Callout>
              </div>
            </Tile>
            <Tile tone={T.stone} className="md:aspect-[4/5]" caption="Login · phone number and OTP, no passwords">
              <div className="w-full space-y-3">
                <Browser src={`${IMG}/login.webp`} w={900} h={470} alt="Login with phone number" />
                <Browser src={`${IMG}/otp.webp`} w={900} h={470} alt="Verify OTP" />
              </div>
            </Tile>
          </div>

          <Tile tone={T.mint} caption="Add-ons · pick a seat and a meal, the trip summary updates as you go">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/addons.webp`} w={1440} h={953} alt="Seat map and meals" />
              <Callout top="20%">4-step progress</Callout>
              <Callout top="52%" side="right" dark>Trip summary always visible</Callout>
              <Callout top="86%" side="right">Total before you pay</Callout>
            </div>
          </Tile>
        </div>

        {/* ---------- admin ---------- */}
        <Section>
          <TextBlock title="The admin side">
            <p>
              Every module follows one layout: stats on top, a filterable table, and actions in a modal. A new admin learns it once.
            </p>
          </TextBlock>
        </Section>

        <div className="mx-auto w-full max-w-[1400px] space-y-3 px-4 sm:px-6">
          <Tile tone={T.lilac} caption="Dashboard · revenue, bookings and pending refunds at a glance">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/a-dashboard.webp`} w={1440} h={1330} alt="Admin dashboard" />
              <Callout top="12%">Today&rsquo;s numbers first</Callout>
              <Callout top="40%" side="right" dark>Popular routes</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sky} className="md:aspect-[4/5]" caption="Bookings · every status in one colour-coded table">
              <Browser src={`${IMG}/a-bookings.webp`} w={1440} h={1024} alt="Bookings table" className="w-full" />
            </Tile>
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Refunds · approve with a clear summary of what happens next">
              <Browser src={`${IMG}/a-refund-approve.webp`} w={1440} h={1024} alt="Approve refund dialog" className="w-full" />
            </Tile>
          </div>

          <Tile tone={T.stone} caption="Theme settings · change the brand and preview the live site before publishing">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/a-theme.webp`} w={1440} h={1095} alt="Theme settings with live preview" />
              <Callout top="46%" side="right" dark>Live preview</Callout>
            </div>
          </Tile>
        </div>

        {/* ---------- trade-off ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Offers sell tickets, but they also crowd the search. So deals live below the fold and inside the fare cards, never
              between the traveller and the Search button.
            </p>
          </TextBlock>
        </Section>

        {/* ---------- scope ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Scope</Label>
            <Heading>Designed end to end</Heading>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat value="25" label="Key flows designed" tone={T.sky} />
            <Stat value="4" label="Booking steps" tone={T.sky} />
            <Stat value="13" label="Admin modules" tone={T.sky} />
            <Stat value="OTP" label="Password-free login" tone={T.sky} />
          </div>
        </Section>

        <MoreWorks items={otherWork("capstone")} />
      </main>
      <Footer />
    </>
  );
}

/** Password-protected: the case study only renders once the visitor has unlocked it. */
export default function Page() {
  return (
    <Suspense fallback={null}>
      <Locked slug="capstone" title="Capstone Flight Booking">
        <CapstoneCaseStudy />
      </Locked>
    </Suspense>
  );
}
