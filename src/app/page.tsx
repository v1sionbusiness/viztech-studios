import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import {
  BuiltByViztech,
  FounderStrip,
  SelectedWork,
  StartAProject,
  WhatWeDo,
} from "@/components/site/home-sections";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 1 — Hero introduction */}
        <Hero />
        {/* 2 — Selected work (full list: /work/) */}
        <SelectedWork />
        {/* 3 — What we do (full services: /services/) */}
        <WhatWeDo />
        {/* 4 — Built by Viztech (full product pages: /products/) */}
        <BuiltByViztech />
        {/* 5 — The founder (full story: /studio/) */}
        <FounderStrip />
        {/* 6 — Start a project (wizard: /start/) */}
        <StartAProject />
      </main>
      <Footer />
    </div>
  );
}
