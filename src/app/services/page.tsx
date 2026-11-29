import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Globe, PenTool, Smartphone } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SERVICES } from "@/lib/services";
import { PRICING_NOTE } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Services — Viztech Studios",
  description:
    "Website development from ₱15,000, application development from ₱40,000 and UI/UX design from ₱80,000 — indicative starting prices, clearly explained. What each service includes, who it suits and how it runs.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Services — Viztech Studios",
    description:
      "Website development, application development and UI/UX design — starting prices, deliverables and process, explained honestly.",
    url: "/services/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Viztech Studios — services" }],
  },
};

const SERVICE_ICONS = { Globe, Smartphone, PenTool } as const;

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Services"
          title="Three disciplines,"
          accentTitle="end to end."
          lede="Application development, website development and UI/UX design — each scoped, designed, engineered and shipped by the same team. Prices below are indicative starting points; every project gets a fixed, written quote after scoping."
        />

        {/* Pricing honesty note */}
        <Reveal className="mx-auto mt-8 max-w-6xl">
          <p className="rounded-2xl border border-border bg-card/50 p-5 text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">How to read these prices: </span>
            {PRICING_NOTE}
          </p>
        </Reveal>

        {/* Service sections */}
        <div className="mx-auto mt-16 max-w-6xl space-y-20">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <section key={service.slug} id={service.slug} className="scroll-mt-28">
                <Reveal>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/12 ring-1 ring-mint/20">
                      <Icon className="h-5 w-5 text-mint" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {service.eyebrow}
                      </p>
                      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {service.title}
                      </h2>
                    </div>
                    <span className="ml-auto rounded-2xl border border-mint/25 bg-mint/8 px-5 py-2.5 text-right">
                      <span className="block text-xl font-semibold tracking-tight text-mint">
                        {service.price}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                        {service.priceNote} · {service.turnaround}
                      </span>
                    </span>
                  </div>
                  <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </Reveal>

                <div className="mt-10 grid gap-6 lg:grid-cols-12">
                  {/* Deliverables */}
                  <Reveal className="lg:col-span-6">
                    <div className="h-full rounded-3xl border border-border bg-card/50 p-7">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                        Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>

                  {/* Suitable + process */}
                  <div className="grid gap-6 lg:col-span-6">
                    <Reveal>
                      <div className="rounded-3xl border border-border bg-card/50 p-7">
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                          Suitable project types
                        </h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {service.suitable.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-[13px] text-foreground/80"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                    <Reveal>
                      <div className="rounded-3xl border border-border bg-card/50 p-7">
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                          How it runs
                        </h3>
                        <ol className="mt-4 space-y-3">
                          {service.process.map((step, i) => (
                            <li key={step.step} className="flex gap-3">
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 font-mono text-[10px] text-mint">
                                {i + 1}
                              </span>
                              <div>
                                <p className="text-sm font-medium text-foreground/90">{step.step}</p>
                                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                  {step.body}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </Reveal>
                  </div>
                </div>

                <Reveal className="mt-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-mint/25 bg-gradient-to-r from-mint/10 via-card to-lime/6 p-6 sm:p-7">
                    <p className="text-sm text-muted-foreground">
                      Starting at{" "}
                      <span className="font-semibold text-foreground">{service.price}</span> — final
                      quote fixed in writing after scoping.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/start/?service=${service.slug}`}
                        className="group inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                      >
                        Request a quotation
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href="/pricing/"
                        className="inline-flex h-10 items-center rounded-full border border-border bg-card/60 px-5 text-sm font-semibold transition-colors hover:bg-accent"
                      >
                        Compare pricing
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </section>
            );
          })}
        </div>

        {/* Cross-links */}
        <Reveal className="mx-auto mt-20 max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              href="/work/"
              className="group rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">Proof</p>
              <p className="mt-2 font-semibold tracking-tight">See the work</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Three live products, each with a full case study.
              </p>
            </Link>
            <Link
              href="/process/"
              className="group rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">Method</p>
              <p className="mt-2 font-semibold tracking-tight">How it runs</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Six stages, from discovery to post-launch support.
              </p>
            </Link>
            <Link
              href="/partnerships/"
              className="group rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">Team up</p>
              <p className="mt-2 font-semibold tracking-tight">Partnerships</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Collaboration proposals from brands and builders.
              </p>
            </Link>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
