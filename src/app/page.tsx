import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { HeroPillars } from "@/components/HeroPillars";
import { AudienceCards } from "@/components/AudienceCards";
import { SectorsSection } from "@/components/SectorsSection";
import { HomeCtaSection } from "@/components/HomeCtaSection";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "ZILOLEX | Συνδέουμε Ανθρώπους, Ευκαιρίες & Τόπους",
  description:
    "Συντονισμός αναζήτησης και επιλογής προσωπικού, μετάκλησης, μετακίνησης και διαμονής εργαζομένων και φοιτητών από τρίτες χώρες στην Ελλάδα.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <div className="min-h-dvh flex flex-col bg-white text-slate-900 w-full antialiased">
      <Navbar />
      <main className="flex-1 w-full">
        {/* Hero with Athens panorama */}
        <Hero />

        {/* 4 Dedicated Infrastructure Pillars (high contrast pure white strip) */}
        <HeroPillars />

        {/* 4 Dedicated Audience Pathways */}
        <AudienceCards />

        {/* Industry Sectors Overview */}
        <SectorsSection />

        {/* Executive Action Banner */}
        <HomeCtaSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
