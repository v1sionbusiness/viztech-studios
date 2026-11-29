import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { BrowserFrame, PhoneFrame } from "@/components/site/frames";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { CASE_STUDIES, getAdjacentCaseStudy, getCaseStudy } from "@/lib/case-studies";
import { cn } from "@/lib/utils";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} — Case study`,
    description: study.tagline,
    alternates: { canonical: `/work/${study.slug}/` },
    openGraph: {
      title: `${study.title} — Viztech Studios case study`,
      description: study.tagline,
      url: `/work/${study.slug}/`,
      images: [{ url: study.screenshots[0].src, alt: study.screenshots[0].alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — Viztech Studios case study`,
      description: study.tagline,
      images: [study.screenshots[0].src],
    },
  };
}

function frameUrlFor(study: { links: { href: string }[] }): string {
  try {
    const url = new URL(study.links[0].href);
    return `${url.host}${url.pathname.replace(/\/$/, "")}`;
  } catch {
    return "";
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const next = getAdjacentCaseStudy(slug);
  const phones = study.screenshots.filter((s) => s.phone);
  const browsers = study.screenshots.filter((s) => !s.phone);
  const frameUrl = frameUrlFor(study);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <article className="mx-auto max-w-5xl">
          {/* 1 — Project introduction */}
          <Reveal>
            <Link
              href="/work/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowRight className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              All work
            </Link>

            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              {study.kind}
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              {study.title}
            </h1>
            <p className="mt-5 max-w-3xl text-balance font-display text-xl italic text-mint sm:text-2xl">
              {study.tagline}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {study.introduction}
            </p>

            <dl className="mt-10 grid gap-4 rounded-3xl border border-border bg-card p-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Status
                </dt>
                <dd className="mt-1.5 flex items-center gap-2 text-sm font-medium text-foreground/90">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                  </span>
                  {study.meta.status}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Current release
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground/90">
                  {study.meta.release}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Platforms
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-foreground/90">
                  {study.meta.platforms}
                </dd>
              </div>
            </dl>
          </Reveal>

          <div className="mt-16 space-y-16">
            {/* 2 — Objective */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Objective</h2>
                <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                  {study.objective}
                </p>
              </section>
            </Reveal>

            {/* 3 — Challenge */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {study.challenge.heading}
                </h2>
                <div className="mt-5 max-w-3xl space-y-4">
                  {study.challenge.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* 4 — Our approach */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {study.approach.heading}
                </h2>
                <div className="mt-5 max-w-3xl space-y-4">
                  {study.approach.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* 5 — Design and development */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Design &amp; development
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {study.designAndDevelopment.map((step) => (
                    <div key={step.step} className="rounded-3xl border border-border bg-card p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                        {step.step}
                      </span>
                      <h3 className="mt-3 text-lg font-semibold tracking-tight">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* 6 — Important features */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Important features
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {study.features.map((feature) => (
                    <li key={feature} className="flex gap-3 rounded-2xl border border-border bg-card p-4">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                      <span className="text-sm leading-relaxed text-foreground/85">{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            {/* 7 — Technical implementation */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {study.technicalImplementation.heading}
                </h2>
                <div className="mt-5 max-w-3xl space-y-4">
                  {study.technicalImplementation.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
                <div className="mt-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    Technologies &amp; tools
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {study.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </Reveal>

            {/* 8 — Final result */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Final result</h2>
                <div className="mt-5 max-w-3xl space-y-4">
                  {study.finalResult.map((p) => (
                    <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            </Reveal>

            {/* 9 — Project screenshots */}
            <Reveal>
              <section>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Screenshots from the live product
                </h2>
                {browsers.length > 0 && (
                  <div className="mt-7 space-y-8">
                    {browsers.map((shot) => (
                      <figure key={shot.src}>
                        <BrowserFrame src={shot.src} alt={shot.alt} url={frameUrl} />
                        <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {phones.length > 0 && (
                  <div
                    className={cn(
                      "mt-7 grid gap-5",
                      phones.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                    )}
                  >
                    {phones.map((shot) => (
                      <figure key={shot.src}>
                        <PhoneFrame src={shot.src} alt={shot.alt} />
                        <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </section>
            </Reveal>
          </div>

          {/* 10 — Live project link */}
          <Reveal className="mt-16">
            <div className="rounded-3xl border border-mint/25 bg-mint/5 p-7 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mint">
                Live project
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {study.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Want something like this built for you?{" "}
                <Link href="/start/" className="inline-flex items-center gap-1 font-medium text-mint hover:underline">
                  Start a project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <Link
              href={`/work/${next.slug}/`}
              className="group flex items-center justify-between gap-6 rounded-3xl border border-border bg-card p-6 transition-colors hover:bg-accent sm:p-7"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Next case study
                </p>
                <p className="mt-2 text-lg font-semibold tracking-tight">{next.title}</p>
                <p className="mt-1 font-display text-sm italic text-mint">{next.tagline}</p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <Reveal className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {CASE_STUDIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/work/${c.slug}/`}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                      c.slug === slug
                        ? "border-mint/50 bg-mint/10 text-mint"
                        : "border-border bg-card text-muted-foreground hover:bg-accent"
                    )}
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </article>
      </main>
      <Footer />
    </div>
  );
}
