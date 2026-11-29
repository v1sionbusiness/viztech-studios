import type { Metadata } from "next";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { ProcessCta, ProcessExplorer } from "@/components/site/process-explorer";
import { PROCESS_STAGES } from "@/lib/process-stages";
import { PRICING_FAQS } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Process — Viztech Studios",
  description:
    "How a Viztech Studios project runs: discovery, planning & design, development, testing & refinement, launch, and support & maintenance — what happens and what you get at every stage.",
  alternates: { canonical: "/process/" },
  openGraph: {
    title: "Process — Viztech Studios",
    description:
      "Six stages from discovery to support — what clients can expect at every step, and what each stage delivers.",
    url: "/process/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Viztech Studios — process" }],
  },
};

export default function ProcessPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Process"
          title="Six stages,"
          accentTitle="zero surprises."
          lede="Every Viztech project runs the same six-stage path. You always know where the build is, what happens next, and what lands in your hands at the end of each stage. Explore each stage below."
        />

        {/* Interactive explorer */}
        <Reveal className="mx-auto mt-14 max-w-6xl">
          <ProcessExplorer />
        </Reveal>

        {/* Written summary — every stage in text, for scanning and SEO */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="The whole path, in writing"
            title="What clients"
            accentTitle="can expect."
            copy="The same six stages in prose — because agreements should be readable, not just clickable."
          />
          <div className="mt-12 space-y-8">
            {PROCESS_STAGES.map((stage, i) => (
              <Reveal key={stage.step} delay={i * 0.04}>
                <article
                  id={stage.title
                    .toLowerCase()
                    .replace(/&/g, "and")
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "")}
                  className="grid scroll-mt-28 gap-6 border-t border-border pt-8 sm:grid-cols-12"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-3xl font-semibold tracking-tight text-mint/80">
                      {stage.step}
                    </span>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {stage.duration}
                    </p>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-semibold tracking-tight">{stage.title}</h3>
                    <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                      {stage.body}
                    </p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <ul className="rounded-2xl border border-border bg-card/50 p-4">
                        {stage.whatHappens.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 py-1 text-[13px] leading-relaxed text-foreground/80"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <ul className="rounded-2xl border border-mint/25 bg-mint/6 p-4">
                        {stage.whatYouGet.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 py-1 text-[13px] leading-relaxed text-foreground/80"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Stage-adjacent FAQ */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="Working together"
            title="Questions clients"
            accentTitle="ask early."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {PRICING_FAQS.slice(0, 6).map((faq, i) => (
              <Reveal key={faq.q} delay={i * 0.05}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <h3 className="text-[15px] font-semibold tracking-tight">{faq.q}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mx-auto mt-16 max-w-6xl">
          <ProcessCta />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
