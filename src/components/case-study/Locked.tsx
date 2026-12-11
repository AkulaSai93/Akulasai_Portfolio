import type { ReactNode } from "react";
import { isUnlocked } from "@/lib/caseLock";
import Footer from "@/components/footer/Footer";
import PasswordGate from "./PasswordGate";
import { CaseHeader } from "./ui";

/**
 * Renders the case study only after the password cookie checks out on the server;
 * until then the page's content is never sent to the browser.
 */
export default async function Locked({ slug, title, children }: { slug: string; title: string; children: ReactNode }) {
  return (await isUnlocked(slug)) ? children : (
    <>
      <CaseHeader />
      <PasswordGate slug={slug} title={title} />
      <Footer />
    </>
  );
}
