import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { JournalTeaser } from "@/components/site/journal-teaser";
import { Navbar } from "@/components/site/navbar";
import {
  BuiltByViztech,
  ClientsPartners,
  FounderStrip,
  ProcessStrip,
  SelectedWork,
  StartAProject,
  WhatWeDo,
  WhyViztech,
} from "@/components/site/home-sections";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 1 — Hero: statement, services in one line, primary actions */}
        <Hero />
        {/* 2 — Selected projects (full portfolio: /work/) */}
        <SelectedWork />
        {/* 3 — Services overview (dedicated pages: /services/[slug]/) */}
        <WhatWeDo />
        {/* 4 — What makes Viztech different */}
        <WhyViztech />
        {/* 5 — Development process (full detail: /process/) */}
        <ProcessStrip />
        {/* 6 — Products built by Viztech (showcase: /products/) */}
        <BuiltByViztech />
        {/* 7 — Founder introduction (full story: /studio/) */}
        <FounderStrip />
        {/* 8 — Client & partnership information */}
        <ClientsPartners />
        {/* 9 — Recent journal entries (publishing section: /journal/) */}
        <JournalTeaser />
        {/* 10 — Contact */}
        <StartAProject />
      </main>
      <Footer />
    </div>
  );
}
