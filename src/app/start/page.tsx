import type { Metadata } from "next";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { InquiryWizard, WizardAside } from "@/components/site/inquiry-wizard";

export const metadata: Metadata = {
  title: "Start a project — Viztech Studios",
  description:
    "Seven short steps turn your idea into a structured project brief — service, description, features, budget range, timeline and contact details — delivered straight to the studio. No account, no storage, no tracking.",
  alternates: { canonical: "/start/" },
  openGraph: {
    title: "Start a project — Viztech Studios",
    description:
      "A seven-step guided inquiry that assembles a structured project brief and delivers it to the studio.",
    url: "/start/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Start a project — Viztech Studios" }],
  },
};

export default function StartPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Start a project"
          title="Tell us what"
          accentTitle="should exist."
          lede="Seven short steps — about three minutes — turn your idea into a structured project brief the studio can actually quote from. Your draft is saved in your browser as you go, and nothing is sent anywhere until you press send in your own email app."
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <InquiryWizard />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <WizardAside />
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
