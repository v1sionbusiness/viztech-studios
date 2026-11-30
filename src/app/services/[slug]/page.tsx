import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronDown, ChevronRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SERVICES, getService } from "@/lib/services";
import { PRICING_NOTE } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service — Viztech Studios" };
  return {
    title: `${service.title} — Viztech Studios`,
    description: `${service.title} at Viztech Studios: ${service.whatItIs.slice(0, 130)}… Indicative starting price ${service.price}, ${service.turnaround}.`,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title: `${service.title} — Viztech Studios`,
      description: `${service.shortTitle}: deliverables, process, requirements and honest starting prices.`,
      url: `/services/${service.slug}/`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `Viztech Studios — ${service.title}` }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl">
          <ol className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <li>
              <Link href="/services/" className="transition-colors hover:text-foreground">
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li className="text-foreground">{service.shortTitle}</li>
          </ol>
        </nav>

        <PageHero
          eyebrow={service.eyebrow}
          title={service.title.replace(/ Development$/, "") + "."}
          accentTitle={service.price + " starting."}
          lede={service.whatItIs}
        />

        {/* Price panel — indicative, clearly labelled */}
        <Reveal className="mx-auto mt-10 max-w-6xl">
          <div className="grid gap-4 rounded-3xl border border-border bg-card p-7 sm:grid-cols-3 sm:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Indicative starting price
              </p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-mint">{service.price}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Fixed, written quote after scoping — the number does not move after signing.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Typical turnaround
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight">{service.turnaround}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Typical toolchain
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* What it is + who it suits */}
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-border bg-card p-7 sm:p-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                What this service provides
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">{service.whatItIs}</p>
              <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                Included deliverables
              </h3>
              <ul className="mt-4 space-y-3">
                {service.whatYouReceive.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-border bg-card p-7 sm:p-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                Who it is suitable for
              </h2>
              <ul className="mt-4 space-y-2.5">
                {service.suitable.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground/85"
                  >
                    {item}
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                Typical requirements to start
              </h3>
              <ul className="mt-4 space-y-3">
                {service.whatYouNeedToStart.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Development process */}
        <div className="mx-auto mt-14 max-w-6xl">
          <Reveal>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
              How the engagement runs
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.howTheEngagementWorks.map((step, i) => (
                <div key={step.step} className="rounded-3xl border border-border bg-card p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-mint">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight">{step.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">The full picture: </span>
              every engagement runs the studio&apos;s eight-stage process — see{" "}
              <Link href="/process/" className="font-medium text-mint hover:underline">
                how we work
              </Link>{" "}
              for timelines, payments and terms.
            </p>
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-14 max-w-6xl">
          <Reveal>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
              Frequently asked questions
            </h2>
            <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card">
              {service.faqs.map((faq, i) => (
                <details
                  key={faq.q}
                  className={cn(
                    "group border-border",
                    i > 0 && "border-t",
                  )}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-[15px] font-medium text-foreground transition-colors hover:bg-accent/60 [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Inquiry CTA */}
        <Reveal className="mx-auto mt-14 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-mint/25 bg-mint/5 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Request a quotation for {service.shortTitle.toLowerCase()}.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                The project wizard collects scope, features, budget and timeline in about three
                minutes — the reply comes back with a fixed, written quote.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:items-end">
              <Link
                href={`/start/?service=${service.slug}`}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
              >
                Start the inquiry
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/pricing/"
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-card px-5 text-sm font-semibold transition-colors hover:bg-accent"
              >
                Compare all pricing
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Other services */}
        <div className="mx-auto mt-14 max-w-6xl">
          <Reveal>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
              The other disciplines
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}/`}
                  className="group rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-mint/40"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {other.eyebrow}
                  </p>
                  <p className="mt-2 text-lg font-semibold tracking-tight">{other.title}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    From {other.price} · {other.turnaround}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-mint">
                    Open the service page
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
