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
  title: "ERP24K, jewellery retail ERP — Akula Sai",
  description: "Case study: ERP24K, three connected products that run a jewellery store from the counter to the customer's phone.",
};

const IMG = "/case-studies/erp24k";

// ERP24K brand blue (website primary), used for this case study's accents
const BRAND = { "--cs-accent": "#009ef7", "--cs-accent-light": "#4cc3ff" } as React.CSSProperties;

const LIVE_URL = "https://www.erp24k.com/";
const FIGMA_URL = "https://www.figma.com/design/wympAvGFcCMM8kVLjBLQ83/ERP-Project?node-id=1-92248";

// soft tints used for the visual tiles
const T = { cream: "#f3ead6", blue: "#e3ecfb", mint: "#dff1e8", lilac: "#ebe7fa", sage: "#e3e9da", sand: "#ede5cf" };

const meta = [
  { k: "Role", v: "UI/UX Designer" },
  { k: "Company", v: "Cixcent Technologies" },
  { k: "Platforms", v: "Web + 2 Android apps" },
  { k: "Timeline", v: "May – Dec 2025" },
];

const bets = [
  { tone: T.cream, n: "01", t: "Dashboard as a launchpad", d: "Lead with today’s numbers and put every module one tap away." },
  { tone: T.blue, n: "02", t: "Barcode first", d: "Start every flow with a scan, so staff confirm instead of re-typing." },
  { tone: T.mint, n: "03", t: "One pattern everywhere", d: "Same tabs and layout in all 33 modules, so learning one teaches all." },
];



export default function Erp24kCaseStudy() {
  return (
    <>
      <CaseHeader />
      <main className="bg-white text-ink" style={BRAND}>
        {/* ---------- hero: giant name over the product ---------- */}
        <CaseHero
          name="ERP24K"
          tagline="Running a jewellery store, from the counter to the customer’s phone."
          tone="#e6f5fe"
          actions={
            <>
              <CaseLink href={LIVE_URL}>Visit live website</CaseLink>
              <CaseLink href={FIGMA_URL} variant="outline">
                View in Figma
              </CaseLink>
            </>
          }
        >
          <Reveal className="relative mx-auto max-w-[min(780px,(100dvh-470px)*1.45)]">
            <Browser src={`${IMG}/d-dashboard.webp`} w={1920} h={1319} alt="ERP24K dashboard" priority />
            <Phone src={`${IMG}/s-home.webp`} alt="Store24K home" className="absolute -bottom-10 -left-1 w-[24%] -rotate-6 md:-bottom-6 md:-left-6 md:w-[170px]" max={170} />
            <Phone src={`${IMG}/m-home.webp`} alt="My Jewellery home" className="absolute -right-1 -bottom-12 w-[24%] rotate-6 md:-right-6 md:-bottom-10 md:w-[170px]" max={170} />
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

        {/* ---------- context & solution (Two26 style) ---------- */}
        <Section className="space-y-10 sm:space-y-20">
          <TextBlock title="The Context">
            <p>
              A jewellery store runs on grams and gold rates. Every price changes with the day&rsquo;s rate, purity, weight and
              making charges, and stores also juggle custom orders, repairs and monthly savings schemes.
            </p>
            <p>Most of it lived in registers, Excel sheets and WhatsApp threads.</p>
          </TextBlock>
          <TextBlock title="The Solution">
            <p>
              ERP24K brings everything into one system with three views: a web ERP for the back office, Store24K for staff on the
              shop floor, and My Jewellery for customers.
            </p>
            <p>Barcode-first flows and one shared pattern across 33 modules keep it fast at the counter and easy to learn.</p>
          </TextBlock>
          <div className="grid grid-cols-3 gap-3 lg:ml-[34%]">
            <Stat value="33" label="Web modules" tone={T.cream} />
            <Stat value="3" label="Connected apps" tone={T.blue} />
            <Stat value="~390" label="Screens designed" tone={T.mint} />
          </div>
        </Section>

        {/* ---------- strategy ---------- */}
        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Design strategy</Label>
            <Heading className="max-w-[18ch]">Three bets that shaped the system</Heading>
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

        {/* ---------- gallery (Two26 style: full width, then pairs) ---------- */}
        <div className="mx-auto w-full max-w-[1400px] space-y-3 px-4 sm:px-6">
          <Tile tone={T.lilac} caption="Dashboard · today’s numbers first, every module one tap away">
            <div className="relative w-full max-w-[1000px]">
              <Browser src={`${IMG}/d-dashboard.webp`} w={1920} h={1319} alt="Dashboard with today's numbers and quick actions" />
              <Callout top="18%">Today&rsquo;s numbers first</Callout>
              <Callout top="36%" side="right" dark>Pinned favourites</Callout>
              <Callout top="62%">Every module, one tap</Callout>
            </div>
          </Tile>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.blue} className="md:aspect-[4/5]" caption="Billing · scan a barcode, the row fills itself">
              <div className="relative w-full">
                <Browser src={`${IMG}/d-billing.webp`} w={1920} h={2028} alt="Sales billing with live totals" />
                <Callout top="28%">Scan to add a row</Callout>
                <Callout top="54%" side="right" dark>Totals always in sight</Callout>
              </div>
            </Tile>
            <Tile tone={T.sand} className="md:aspect-[4/5]" caption="Store24K · the counter in the salesperson’s hand">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/s-home.webp`} alt="Store24K home" className="mt-10" />
                <Phone src={`${IMG}/s-estimation.webp`} alt="Store24K estimation keypad" />
                <Phone src={`${IMG}/s-product.webp`} alt="Store24K product details" className="mt-10" />
              </div>
            </Tile>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Tile tone={T.sage} className="md:aspect-[4/5]" caption="Inventory · photo-first stock with clear status">
              <Browser src={`${IMG}/d-inventory.webp`} w={1920} h={1412} alt="Inventory stock cards" className="w-full" />
            </Tile>
            <Tile tone={T.mint} className="md:aspect-[4/5]" caption="My Jewellery · track orders and pay by UPI">
              <div className="grid w-full max-w-[460px] grid-cols-3 gap-3">
                <Phone src={`${IMG}/m-home.webp`} alt="My Jewellery home" className="mt-10" />
                <Phone src={`${IMG}/m-orders.webp`} alt="My Jewellery order tracking" />
                <Phone src={`${IMG}/m-upi.webp`} alt="My Jewellery UPI payment" className="mt-10" />
              </div>
            </Tile>
          </div>

          <Tile tone={T.cream} caption="Schemes · every instalment marked Paid, Late or Pending">
            <Browser src={`${IMG}/d-schemes.webp`} w={1920} h={1158} alt="Savings scheme member details" className="w-full max-w-[1000px]" />
          </Tile>
        </div>

        {/* ---------- trade-off + outcome ---------- */}
        <Section>
          <TextBlock title="The trade-off">
            <p>
              Owners wanted every field on screen. The counter needed speed. So full detail lives in the web ERP, and speed lives in
              the staff app: same data, two levels of detail.
            </p>
          </TextBlock>
        </Section>

        <Section className="pt-0 sm:pt-0">
          <Reveal>
            <Label>Outcome</Label>
            <Heading>What shipped</Heading>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat value="v1.17" label="Live in stores" tone="#e6f5fe" />
            <Stat value="226" label="Web ERP screens" tone="#e6f5fe" />
            <Stat value="102" label="Staff app screens" tone="#e6f5fe" />
            <Stat value="60" label="Customer app screens" tone="#e6f5fe" />
          </div>
        </Section>

        <MoreWorks items={otherWork("erp24k")} />
      </main>
      <Footer />
    </>
  );
}
