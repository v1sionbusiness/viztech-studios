import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  PenTool,
  Rocket,
  Smartphone,
} from "lucide-react";

import { PhoneFrame } from "@/components/site/frames";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { EmailActions } from "@/components/site/email-actions";
import { PROCESS_STAGES } from "@/lib/process-stages";
import { PROJECTS } from "@/lib/projects";
import { FLAGSHIP_VERSION } from "@/lib/products";
import { SERVICES } from "@/lib/services";
import { ACHIEVEMENTS, STUDIO, STUDIO_PRINCIPLES } from "@/lib/site";

const SERVICE_ICONS = { Globe, Smartphone, PenTool } as const;

/* ------------------------------------------------------------------ */
/* B. Featured projects                                                */
/* ------------------------------------------------------------------ */

export function FeaturedProjects() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="between"
          eyebrow="Featured work"
          title="Built and shipped,"
          accentTitle="not shelved."
          copy="Three products, three different problems: a cross-platform finance app, the product site that sells it, and a storefront built to survive a drop. Every card opens a full case study."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <Link
                href={project.caseStudy}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/50 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${
                    project.accent === "mint"
                      ? "bg-[#07130d]"
                      : project.accent === "slate"
                        ? "bg-[#0b1216]"
                        : "bg-[#0a0a0a]"
                  }`}
                >
                  <img
                    src={project.cover}
                    alt={project.coverAlt}
                    width={800}
                    height={500}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className={`h-full w-full ${
                      project.accent === "mint" ? "object-cover object-[50%_20%]" : "object-cover object-top"
                    } transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted-foreground">{project.index}</span>
                    <span className="h-px w-6 bg-border" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                      {project.kind.split("·")[0]}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                    {project.blurb}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-mint">
                    Read the case study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10 text-center">
          <Link
            href="/work/"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold transition-colors hover:bg-accent"
          >
            All work &amp; case studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* C. What we do                                                        */
/* ------------------------------------------------------------------ */

export function WhatWeDo() {
  return (
    <section id="services" className="scroll-mt-24 border-y border-border bg-card/30 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What we do"
          title="Three disciplines,"
          accentTitle="one team."
          copy="Application development, website development and UI/UX design — scoped, designed, engineered and shipped by the same hands. Starting prices are indicative; every project gets a fixed written quote."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <Reveal key={service.slug} delay={i * 0.08}>
                <Link
                  href={`/services/#${service.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card/60 p-7 transition-all hover:-translate-y-1 hover:border-mint/30 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint/12 ring-1 ring-mint/20">
                      <Icon className="h-5 w-5 text-mint" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {service.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <ul className="mt-5 space-y-1.5">
                    {service.points.slice(0, 4).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[13px] text-foreground/80"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="text-sm">
                      <span className="font-semibold text-foreground">{service.price}</span>
                      <span className="ml-1.5 text-xs text-muted-foreground">starting</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-mint">
                      Details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* D. Built by Viztech                                                  */
/* ------------------------------------------------------------------ */

export function BuiltByViztech() {
  const flagship = FLAGSHIP_VERSION;
  return (
    <section id="products" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="between"
          eyebrow="Built by Viztech"
          title="We don't just build for clients —"
          accentTitle="we build products."
          copy="Aiserie Tracks is a Viztech product: designed, engineered, released and maintained by the studio, in production across Android, iOS and web."
        />

        <Reveal className="mt-14">
          <div className="grid items-center gap-10 rounded-[32px] border border-mint/20 bg-gradient-to-br from-mint/8 via-card to-lime/6 p-7 sm:p-10 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <PhoneFrame
                src="/screenshots/aiserie-app-home.jpg"
                alt="Aiserie Tracks home screen with safe-to-spend and total balance"
                priority
              />
              <PhoneFrame
                src="/screenshots/aiserie-app-wallets.jpg"
                alt="Aiserie Tracks wallets screen with the official GCash card"
                className="mt-8"
                priority
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mint ring-1 ring-mint/25">
                  <Rocket className="h-3 w-3" aria-hidden="true" />
                  Viztech product
                </span>
                <span className="rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {flagship.totalReleases} releases · ₱0 distribution
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                {flagship.product}
              </h3>
              <p className="mt-2 font-display text-lg italic text-mint">{flagship.releaseName}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                A personal finance tracker for the way the Philippines actually pays: 22 official
                bank and e-wallet tiles, on-device receipt OCR, purchase detection and a
                safe-to-spend advisor — with all data staying on the device.
              </p>

              <dl className="mt-6 grid gap-4 rounded-2xl border border-border bg-background/50 p-5 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Current stable
                  </dt>
                  <dd className="mt-1.5 text-base font-semibold text-mint">{flagship.version}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Released
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-foreground/90">{flagship.date}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Platforms
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-foreground/90">
                    Android · iOS PWA · Web
                  </dd>
                </div>
              </dl>

              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Version data read from the GitHub Releases API at every deploy
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/products/"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Explore the product
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={flagship.notesUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2 text-sm font-medium transition-colors hover:bg-accent"
                >
                  Download {flagship.version} — APK
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* E. Our approach                                                      */
/* ------------------------------------------------------------------ */

export function ApproachTeaser() {
  return (
    <section id="process" className="scroll-mt-24 border-y border-border bg-card/30 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="between"
          eyebrow="Our approach"
          title="Six stages,"
          accentTitle="zero surprises."
          copy="Every project runs the same six-stage path — clients always know where the build is, what happens next and what they get at the end of each stage."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STAGES.map((stage, i) => (
            <Reveal key={stage.step} delay={i * 0.06}>
              <Link
                href={`/process/#${stage.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`}
                className="group flex h-full flex-col rounded-3xl border border-border bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-mint">{stage.step}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {stage.summary}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10 text-center">
          <Link
            href="/process/"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold transition-colors hover:bg-accent"
          >
            See the full process
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* F. Studio introduction                                               */
/* ------------------------------------------------------------------ */

export function StudioIntro() {
  return (
    <section id="studio" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The studio"
              title="Small studio."
              accentTitle="Full stack. Shipped."
            />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Viztech Studios is a focused, independent technology studio. No layers between
              you and the build: the person who scopes your project designs it, engineers it,
              ships it and stands behind it after launch.
            </p>
            <Link
              href="/studio/"
              className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Meet the studio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {STUDIO_PRINCIPLES.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 0.07}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <h3 className="text-base font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* G. Selected achievements                                            */
/* ------------------------------------------------------------------ */

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 border-y border-border bg-card/30 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected achievements"
          title="Real things,"
          accentTitle="verifiable."
          copy="No invented numbers: every item below links to the public artifact that proves it — releases, deployments and live products."
        />

        <div className="mt-14 space-y-4">
          {ACHIEVEMENTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <Link
                href={item.href}
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className="group grid gap-3 rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-0.5 hover:border-mint/30 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <span className="font-mono text-sm text-mint sm:col-span-1">{item.year}</span>
                <div className="sm:col-span-7">
                  <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 justify-self-start font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-mint sm:col-span-4 sm:justify-self-end">
                  {item.href.startsWith("http") ? "View the proof" : "See the work"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* I. Project inquiry CTA                                               */
/* ------------------------------------------------------------------ */

export function CtaBand() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-mint/25 bg-gradient-to-br from-mint/12 via-card to-lime/10 px-6 py-12 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.45)] sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mint/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-lime/25 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Start a project
            </p>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Tell us what to build.{" "}
              <span className="font-display italic text-mint">We reply with a plan.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              Seven short steps turn your idea into a structured project brief — service,
              features, budget range and timeline — delivered straight to the studio. The
              person who reads it is the person who will build it.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/start/"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-mint px-7 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
              >
                Open the project wizard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold backdrop-blur transition-colors hover:bg-accent"
              >
                Other ways to reach us
              </Link>
            </div>
            <div className="mt-6 flex justify-center">
              <EmailActions size="sm" subject="Project inquiry for Viztech Studios" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* Browser preview used on the homepage journal section anchors */
