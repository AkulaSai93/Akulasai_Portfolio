import type { Metadata } from "next";
import Footer from "@/components/footer/Footer";
import { CaseHeader } from "@/components/case-study/ui";
import AllWork from "@/components/work/AllWork";

export const metadata: Metadata = {
  title: "All work — Akula Sai",
  description: "Every project by Akula Sai: case studies, shipped products and design explorations.",
};

export default function WorkPage() {
  return (
    <>
      <CaseHeader back={{ href: "/", label: "Home" }} />
      <main className="bg-paper pb-24 text-ink sm:pb-32">
        <section className="mx-auto w-full max-w-[1400px] px-4 pt-10 pb-8 sm:px-6 sm:pt-16 sm:pb-12">
          <p className="text-sm font-semibold tracking-[0.16em] text-ink/50 uppercase">Portfolio</p>
          <h1 className="mt-3 font-display text-[22vw] leading-[0.8] text-accent uppercase sm:text-[15vw] lg:text-[11vw]">All work</h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-snug font-medium text-ink/70 sm:text-xl">
            Case studies, shipped products and the explorations in between.
          </p>
        </section>
        <AllWork />
      </main>
      <Footer />
    </>
  );
}
