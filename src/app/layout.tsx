import type { Metadata } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/common/SmoothScroll";
import DockNav from "@/components/nav/DockNav";

// Archivo at its narrowest width + Black weight: closest free match to MD Nichrome.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akula Sai — UI/UX Designer",
  description:
    "UI/UX designer making every tap a story. Designing for humans, not screens.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable} antialiased`}>
      <body className="min-h-dvh">
        <SmoothScroll />
        {children}
        <DockNav />
      </body>
    </html>
  );
}
