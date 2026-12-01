import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { EmailActions } from "@/components/site/email-actions";
import { FOUNDER } from "@/lib/founder";
import { INSIDE_ENTRIES } from "@/lib/inside";
import { PROJECTS } from "@/lib/projects";
import {
  ACHIEVEMENTS,
  STUDIO_STATS,
  TESTIMONIALS_NOTE,
} from "@/lib/site";

// Technologies in production across the studio's shipped work and this site
// itself — every item is verifiable in a live deployment or public repository.
const STACK_GROUPS = [
  {
    group: "Product applications",
    items: ["Expo SDK", "React Native", "TypeScript", "ML Kit OCR", "AsyncStorage"],
  },
  {
    group: "Websites",
    items: ["Next.js 16", "Tailwind CSS 4", "TypeScript", "HTML / CSS / JavaScript"],
  },
  {
    group: "Backend & data",
    items: ["Node.js", "MongoDB Atlas", "REST APIs", "PBKDF2 / SHA-256 auth"],
  },
  {
    group: "Infrastructure",
    items: ["Render", "GitHub Pages", "GitHub Releases"],
  },
] as const;

export const metadata: Metadata = {
  title: "Studio — Viztech Studios",
  description:
    "Who is behind Viztech Studios: the founder, why the studio was established, how it solves problems, its perspective on technology and design — and a look inside the actual development work.",
  alternates: { canonical: "/studio/" },
  openGraph: {
    title: "Studio — Viztech Studios",
    description:
      "An independent technology and digital product studio: the founder, the philosophy, and the work behind the claims.",
    url: "/studio/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Viztech Studios — the studio" }],
  },
};

export default function StudioPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="The studio"
          title="Small studio."
          accentTitle="Full stack. Shipped."
          lede="Viztech Studios is an independent technology and digital product studio: applications, websites, UI/UX design and digital experiences — for its own products and for clients. One team owns the whole stack, from product thinking to post-launch support."
        />

        {/* Verifiable numbers — every stat links to its proof */}
        <Reveal className="mx-auto mt-12 max-w-6xl">
          <dl className="grid gap-4 rounded-3xl border border-border bg-card p-7 sm:grid-cols-4 sm:p-8">
            {STUDIO_STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl font-semibold tracking-tight text-mint">{stat.value}</dd>
                <dt className="mt-1.5 text-[12px] leading-snug text-muted-foreground">
                  <a
                    href={stat.href}
                    target={stat.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="underline-offset-2 transition-colors hover:text-foreground hover:underline"
                  >
                    {stat.label}
                  </a>
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Founder introduction — edit in src/lib/founder.ts */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="The people behind Viztech"
            title="One founder,"
            accentTitle="one build line."
          />
          <Reveal className="mt-10">
            <div className="grid gap-8 rounded-3xl border border-border bg-card p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                {FOUNDER.photo ? (
                  <figure>
                    <img
                      src={FOUNDER.photo}
                      alt={FOUNDER.photoAlt}
                      className="aspect-[4/5] w-full max-w-[280px] rounded-3xl border border-border object-cover"
                      width={280}
                      height={350}
                    />
                  </figure>
                ) : (
                  <figure className="max-w-[280px]">
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-3xl border border-dashed border-mint/35 bg-mint/5">
                      <span
                        aria-hidden="true"
                        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-mint/10 font-mono text-2xl font-semibold text-mint ring-1 ring-mint/25"
                      >
                        {FOUNDER.initials}
                      </span>
                    </div>
                    <figcaption className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Placeholder — founder photo to come
                    </figcaption>
                  </figure>
                )}
                <p className="mt-5 text-lg font-semibold tracking-tight">{FOUNDER.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{FOUNDER.role}</p>
                <div className="mt-5">
                  <EmailActions size="sm" subject="Hello Viztech Studios" />
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  In the founder's words
                </p>
                <div className="mt-4 space-y-4">
                  {FOUNDER.bio.map((p) => (
                    <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-foreground/85">
                      {p}
                    </p>
                  ))}
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                      Why Viztech was established
                    </p>
                    <ul className="mt-3 space-y-3">
                      {FOUNDER.why.map((p) => (
                        <li key={p.slice(0, 32)} className="text-sm leading-relaxed text-muted-foreground">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                      What the studio wants to build
                    </p>
                    <ul className="mt-3 space-y-3">
                      {FOUNDER.wantsToBuild.map((p) => (
                        <li key={p.slice(0, 32)} className="text-sm leading-relaxed text-muted-foreground">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Approach to problems + perspective */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-border bg-card p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  How problems get solved
                </p>
                <ul className="mt-4 space-y-3">
                  {FOUNDER.approach.map((p) => (
                    <li key={p.slice(0, 32)} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-border bg-card p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  A perspective on technology &amp; design
                </p>
                <ul className="mt-4 space-y-3">
                  {FOUNDER.perspective.map((p) => (
                    <li key={p.slice(0, 32)} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Tech stack — what is actually in production */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="Tech stack"
            title="What the studio"
            accentTitle="actually ships with."
            copy="No preferred-vendor list for show — these are the technologies running inside the shipped products and this website right now, verifiable in each public repository."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_GROUPS.map((group, i) => (
              <Reveal key={group.group} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    {group.group}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-foreground/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* INSIDE VIZTECH */}
        <div className="mx-auto mt-24 max-w-6xl" id="inside">
          <SectionHeading
            eyebrow="Inside Viztech"
            title="The work behind"
            accentTitle="the claims."
            copy="Real artifacts from the studio's development work: the release history, the deploy pipeline, the code, the terminal, the mobile passes. Nothing staged — every image is a genuine capture."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIDE_ENTRIES.map((entry, i) => (
              <Reveal key={entry.id} delay={i * 0.06}>
                <figure className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0b0d0f]">
                    <img
                      src={entry.image}
                      alt={entry.imageAlt}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                      {entry.tag}
                    </span>
                  </div>
                  <figcaption className="flex flex-1 flex-col p-6">
                    <h3 className="text-base font-semibold tracking-tight">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.detail}</p>
                    <span className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {entry.caption}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="mt-6">
            <p className="rounded-2xl border border-border bg-card/60 p-5 text-xs leading-relaxed text-muted-foreground">
              This section is built to grow: every behind-the-scenes update — a new workspace
              capture, an interface iteration, a release preparation — is one entry in the
              studio&apos;s content file, added the day it happens.
            </p>
          </Reveal>
        </div>

        {/* Credibility: live work */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="Credibility"
            title="Everything here"
            accentTitle="is checkable."
            copy="Live projects, verifiable numbers, honest delivery terms — and an honest empty space where client feedback will appear once it's real."
          />

          {/* Verifiable achievements — each dated and linked to its proof */}
          <Reveal className="mt-10">
            <ol className="grid gap-4 lg:grid-cols-2">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="group flex h-full gap-4 rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-mint/40"
                  >
                    <span className="mt-0.5 flex h-9 shrink-0 items-center rounded-full bg-mint/10 px-3 font-mono text-[11px] font-semibold text-mint">
                      {item.year}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-start justify-between gap-3 text-sm font-semibold text-foreground/90">
                        {item.title}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.06}>
                <a
                  href={project.links[0].href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-mint/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mint">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                      Live
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {project.blurb}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-mint">
                    Visit the live product
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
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
        </div>

        {/* CTA */}
        <Reveal className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-mint/25 bg-mint/5 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Work with the people who ship.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Bring the idea — the wizard turns it into a structured brief, and the reply comes
                back with scope, timeline and a fixed price.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:items-end">
              <Link
                href="/start/"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <EmailActions size="sm" subject="Project inquiry for Viztech Studios" />
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
