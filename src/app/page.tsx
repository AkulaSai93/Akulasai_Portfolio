import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import WorkStrip from "@/components/work/WorkStrip";
import SelectedWorks from "@/components/work/SelectedWorks";
import Certificates from "@/components/work/Certificates";
import Approach from "@/components/approach/Approach";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <WorkStrip />
      <SelectedWorks />
      <Certificates />
      <Approach />
    </main>
  );
}
