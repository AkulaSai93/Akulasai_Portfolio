import type { Metadata } from "next";
import Footer from "@/components/footer/Footer";
import { CaseHeader } from "@/components/case-study/ui";
import AllWork from "@/components/work/AllWork";

export const metadata: Metadata = {
  title: "All work — Akula Sai",
  description: "More work by Akula Sai: event, business and AI product websites.",
};

export default function WorkPage() {
  return (
    <>
      <CaseHeader back={{ href: "/", label: "Home" }} />
      <main className="bg-paper pb-24 text-ink sm:pb-32">
        <section className="mx-auto w-full max-w-[1400px] px-4 pt-10 pb-8 sm:px-6 sm:pt-16 sm:pb-12">
          <h1 className="font-display text-[22vw] leading-[0.8] text-accent uppercase sm:text-[15vw] lg:text-[11vw]">More work</h1>
        </section>
        <AllWork />
      </main>
      <Footer />
    </>
  );
}
