import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import {
  ADDITIONAL_SERVICES,
  PRICING_FAQS,
  PRICING_NOTE,
  PRICING_TIERS,
} from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing — Viztech Studios",
  description:
    "Website development from ₱15,000, application development from ₱40,000, UI/UX design from ₱80,000 — indicative starting prices, timelines, inclusions, and the full pricing FAQ. Final quotes are fixed in writing after scoping.",
  alternates: { canonical: "/pricing/" },
  openGraph: {
    title: "Pricing — Viztech Studios",
    description:
      "Honest starting prices for websites, applications and UI/UX design — with timelines, inclusions and FAQs.",
    url: "/pricing/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Viztech Studios — pricing" }],
  },
};

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Pricing"
          title="Starting prices,"
          accentTitle="stated honestly."
          lede="Three disciplines, three indicative starting points. A starting price tells you where a conversation begins; a scoped project gets a fixed, written quote — and that quote is the number you pay."
        />

        {/* Pricing honesty banner */}
        <Reveal className="mx-auto mt-8 max-w-6xl">
          <div className="rounded-3xl border border-mint/25 bg-mint/6 p-6 sm:p-7">
            <p className="text-sm leading-relaxed text-foreground/85">
              <span className="font-semibold">Read this first: </span>
              {PRICING_NOTE}
            </p>
          </div>
        </Reveal>

        {/* Tiers */}
        <div className="mx-auto mt-12 max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier, i) => (
              <Reveal key={tier.id} delay={i * 0.07}>
                <article
                  className={
                    tier.featured
                      ? "relative flex h-full flex-col rounded-3xl border border-mint/35 bg-mint/5 p-7 shadow-[0_30px_70px_-40px_rgba(16,185,129,0.5)]"
                      : "relative flex h-full flex-col rounded-3xl border border-border bg-card/50 p-7"
                  }
                >
                  {tier.featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-mint px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-accent-ink">
                      Most requested
                    </span>
                  )}
                  <h2 className="text-lg font-semibold tracking-tight">{tier.name}</h2>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-4xl font-semibold tracking-tight text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-xs text-muted-foreground">starting</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="whitespace-nowrap">{tier.priceNote}</span>
                    {" · "}
                    <span className="whitespace-nowrap">{tier.turnaround}</span>
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{tier.blurb}</p>

                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                    What&apos;s included
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-foreground/85">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Not in the starting price
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {tier.notIncluded.map((item) => (
                      <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
                        <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/70" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <Link
                      href={`/start/?service=${tier.id}`}
                      className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      Request a quotation
                    </Link>
                    <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
                      Scoped and quoted in writing before any work starts
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Scope explanation */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="How scoping works"
            title="Same discipline,"
            accentTitle="different builds."
            copy={`Two projects can both be "a website" and be weeks of work apart. Scope — not the category — decides the price. That is why every quote follows a written brief, and why these starting prices are honest but not final.`}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "You describe the build",
                body: "The wizard captures service, features, budget range and timeline — the same details a discovery call would.",
              },
              {
                step: "02",
                title: "We write the scope",
                body: "A short brief: what ships in v1, what waits, and the fixed price for exactly that work. No placeholders, no \"discussed separately\" traps.",
              },
              {
                step: "03",
                title: "The quote is the price",
                body: "You approve the scope and the number in writing. Change requests get their own written price before work starts.",
              },
            ].map((item, i) => (
              <Reveal key={item.step} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <span className="font-mono text-xs text-mint">{item.step}</span>
                  <h3 className="mt-3 text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Additional services */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Additional services"
            title="Beyond"
            accentTitle="the build."
            copy="Work that starts after or alongside the main engagement — always quoted separately, never slipped in."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {ADDITIONAL_SERVICES.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                  <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Custom quotation */}
        <Reveal className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-mint/5 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Need something that doesn&apos;t fit a tier?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Takeovers, hybrid builds, product partnerships, long retainers — describe it in
                the wizard and choose &ldquo;Other / custom project&rdquo;. The reply comes back
                with questions first, then a quote.
              </p>
            </div>
            <Link
              href="/start/"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
            >
              Get a custom quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        {/* FAQ */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Pricing FAQ"
            title="The questions,"
            accentTitle="answered straight."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {PRICING_FAQS.map((faq, i) => (
              <Reveal key={faq.q} delay={i * 0.04}>
                <details className="group h-full rounded-3xl border border-border bg-card/50 p-6 transition-colors open:border-mint/30 open:bg-card/80">
                  <summary className="cursor-pointer list-none text-[15px] font-semibold tracking-tight marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-3">
                      {faq.q}
                      <span
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 font-mono text-lg leading-none text-mint transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
