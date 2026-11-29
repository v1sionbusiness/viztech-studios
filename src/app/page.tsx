import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { JournalTeaser } from "@/components/site/journal-teaser";
import { Navbar } from "@/components/site/navbar";
import {
  BuiltByViztech,
  HowWeWork,
  InsideViztech,
  SelectedWork,
  StartAProject,
  StudioIntro,
  WhatWeDo,
} from "@/components/site/home-sections";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 1 — Hero introduction */}
        <Hero />
        {/* 2 — Selected work */}
        <SelectedWork />
        {/* 3 — Built by Viztech */}
        <BuiltByViztech />
        {/* 4 — What we do */}
        <WhatWeDo />
        {/* 5 — Inside Viztech */}
        <InsideViztech />
        {/* 6 — How we work */}
        <HowWeWork />
        {/* 7 — Studio introduction */}
        <StudioIntro />
        {/* 8 — Latest development updates */}
        <JournalTeaser />
        {/* 9 — Start a project */}
        <StartAProject />
      </main>
      <Footer />
    </div>
  );
}
