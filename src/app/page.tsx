import { Contact } from "@/components/site/contact";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Pricing } from "@/components/site/pricing";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { Studio } from "@/components/site/studio";
import { Work } from "@/components/site/work";

const CAPABILITIES = [
  "APK Development",
  "Website Creation",
  "UI Design",
  "Design Systems",
  "React Native",
  "Next.js",
  "TypeScript",
  "GitHub Actions",
  "PWA",
  "EAS Builds",
];

function Marquee() {
  const items = [...CAPABILITIES, ...CAPABILITIES];
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-border bg-card/40 py-3 backdrop-blur"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max marquee-track gap-8">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-mint/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Process />
        <Pricing />
        <Studio />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
