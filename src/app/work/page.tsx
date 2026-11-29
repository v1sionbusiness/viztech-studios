import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { TESTIMONIALS_NOTE, STUDIO_STATS } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { RELEASES, formatReleaseDate } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Work — Viztech Studios",
  description:
    "The Viztech Studios portfolio: Aiserie Tracks (a personal finance app on Android, iOS and web), its official product website, and the Indulge Playas Club e-commerce storefront — plus the development evidence behind them.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Work — Viztech Studios",
    description:
      "Live, shipped projects with full case studies — apps, websites and storefronts. Every link real.",
    url: "/work/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Viztech Studios — selected work" }],
  },
};

const CATEGORY_LABELS: Record<string, string> = {
  Application: "Applications",
  Website: "Websites",
  "E-commerce": "E-commerce",
};

/** Real fixes and improvements from the Aiserie Tracks release notes. */
const REAL_FIXES = [
  {
    version: "v4.5.0",
    what: "Fixed the bottom tab rail vanishing behind the screens layer on Android's new architecture — buttons were 'missing' but still clickable. The rail now carries an explicit, deterministic z-index.",
  },
  {
    version: "v4.4.0",
    what: "Re-cut all 22 bank and e-wallet brand tiles to one uniform squircle — same optical weight everywhere.",
  },
  {
    version: "v4.2.0",
    what: "Fixed the startup crash reported on v4.1.0 — an app-wide shared animation value was fighting a native driver. Every animated value is now owned by its component.",
  },
  {
    version: "v4.0.0",
    what: "Fixed the crash when adding a balance — two animation drivers were attached to the same view. Added the privacy shield that hides balances whenever you leave the app.",
  },
];

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Work"
          title="Built, shipped and"
          accentTitle="still running."
          lede="Three products in production right now. Each one has a case study written as a development record — and each claim on this page links to a live deployment, a public repository or a public release."
        />

        {/* Category summary */}
        <Reveal className="mx-auto mt-10 max-w-6xl">
          <div className="flex flex-wrap gap-2">
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
              const count = PROJECTS.filter((p) => p.category === key).length;
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {label}
                  <span className="rounded-full bg-mint/10 px-1.5 py-0.5 font-mono text-[10px] text-mint">
                    {count}
                  </span>
                </span>
              );
            })}
          </div>
        </Reveal>

        {/* Project grid */}
        <div className="mx-auto mt-10 max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.07} className={i === 0 ? "md:col-span-2" : ""}>
                <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-mint/40">
                  <Link href={project.caseStudy} className="block">
                    <div
                      className={`relative overflow-hidden ${
                        i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"
                      } bg-[#0b0d0f]`}
                    >
                      <img
                        src={project.cover}
                        alt={project.coverAlt}
                        width={1200}
                        height={700}
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                        {project.category}
                      </span>
                    </div>
                  </Link>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">{project.index}</span>
                      <span className="h-px w-6 bg-border" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                        {project.kind}
                      </span>
                    </div>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                      <Link href={project.caseStudy} className="transition-colors hover:text-mint">
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.blurb}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Link
                        href={project.caseStudy}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-4.5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                      >
                        Read the case study
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group/link inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium transition-colors hover:bg-accent"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* MADE, TESTED & IMPROVED */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="Made, tested & improved"
            title="Evidence, not"
            accentTitle="adjectives."
            copy="Development work leaves a trail: releases, fixes, tests and layouts that can be checked. Here is the studio's — pulled from the public record."
          />

          {/* Aiserie Tracks release progression */}
          <Reveal className="mt-12">
            <div className="rounded-3xl border border-border bg-card p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight">
                  Aiserie Tracks — the release progression
                </h3>
                <a
                  href="https://github.com/ViztechStudios/aiserie-tracks/releases"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-mint hover:underline"
                >
                  All {RELEASES.length} releases on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Every release is public, tagged and signed, with notes written the day it shipped.
                The list below is generated from the GitHub Releases API at build time — nothing
                is typed in by hand.
              </p>
              <ol className="mt-7 space-y-0 border-l border-border">
                {RELEASES.slice(0, 8).reverse().map((r) => (
                  <li key={r.tag} className="relative pl-7 pb-5 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-mint"
                    />
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <span className="font-mono text-sm font-semibold text-mint">{r.tag}</span>
                      <span className="text-sm font-medium text-foreground/90">“{r.title}”</span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {formatReleaseDate(r.date)}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                      {r.excerpt}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-border pt-5 text-[13px] leading-relaxed text-muted-foreground">
                Earlier releases — v1.2.0 through v4.4.0 — carried the same cadence: the first
                offline ledger, wallets and categories, backup &amp; restore, reports, recurring
                transactions, budget alerts, goals, the privacy shield and the PIN lock.
              </p>
            </div>
          </Reveal>

          {/* Real fixes + testing */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-border bg-card p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  Bugs actually found and fixed
                </p>
                <ul className="mt-5 space-y-4">
                  {REAL_FIXES.map((fix) => (
                    <li key={fix.version} className="rounded-2xl border border-border bg-background/40 p-4">
                      <span className="font-mono text-xs font-semibold text-mint">{fix.version}</span>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{fix.what}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  Source: the public release notes for each version, linked above.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col gap-6">
                <div className="rounded-3xl border border-border bg-card p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                    Testing
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                    The finance engine behind Aiserie Tracks — safe-to-spend, month-end
                    projections, savings rate — runs behind{" "}
                    <span className="font-semibold">48 dependency-free test assertions</span>.
                    Websites get functional passes across phone, tablet and desktop viewports
                    before anything ships, and this site itself is link-audited on every build.
                  </p>
                </div>
                <div className="flex-1 rounded-3xl border border-border bg-card p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                    Websites — desktop &amp; mobile
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <figure>
                      <img
                        src="/screenshots/aiserie-site-hero.jpg"
                        alt="Aiserie Tracks website at desktop width"
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full rounded-xl border border-border object-cover object-top"
                      />
                      <figcaption className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                        Desktop
                      </figcaption>
                    </figure>
                    <figure>
                      <img
                        src="/screenshots/inside-mobile.jpg"
                        alt="The studio's websites at mobile width"
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full rounded-xl border border-border object-cover object-top"
                      />
                      <figcaption className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                        Mobile
                      </figcaption>
                    </figure>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                    Every layout gets a mobile pass on real viewports before shipping.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Verified numbers + honest testimonials note */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Why you can trust this page"
            title="Numbers you can check."
            copy="Nothing on this page is a mockup: every project links to its live deployment and public repository. The counts below are verifiable the same way."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card p-6">
                  <p className="text-3xl font-semibold tracking-tight text-mint">{stat.value}</p>
                  <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-6">
            <div className="rounded-3xl border border-dashed border-border bg-card/60 p-6 sm:p-7">
              <h3 className="text-base font-semibold tracking-tight">{TESTIMONIALS_NOTE.heading}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {TESTIMONIALS_NOTE.body}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-mint/5 p-7 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  Have something that should exist?
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  The next project on this page could be yours — start with the seven-step wizard.
                </p>
              </div>
              <Link
                href="/start/"
                className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
