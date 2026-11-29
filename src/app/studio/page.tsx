import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { EmailActions } from "@/components/site/email-actions";
import { PROJECTS } from "@/lib/projects";
import {
  ACHIEVEMENTS,
  STUDIO,
  STUDIO_PRINCIPLES,
  STUDIO_STATS,
  TESTIMONIALS_NOTE,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio — Viztech Studios",
  description:
    "Who Viztech Studios is: an independent technology and digital product studio — its vision, philosophy, design and development principles, and what makes it different. No invented history, no fabricated headcount.",
  alternates: { canonical: "/studio/" },
  openGraph: {
    title: "Studio — Viztech Studios",
    description:
      "An independent technology and digital product studio: vision, philosophy, principles and values.",
    url: "/studio/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Viztech Studios — the studio" }],
  },
};

const VISION = {
  vision:
    "A studio where serious software ships without a serious price tag — where individuals, labels and small businesses get the same engineering discipline a large company pays agency rates for: real process, real testing, real ownership.",
  mission:
    "Design, build, launch and maintain digital products that work in the real world — for our own ventures and for clients — and hand over everything we make with nothing held hostage.",
};

const DESIGN_PRINCIPLES = [
  "Content first — layout serves the message, never decorates it",
  "Systems over screens: tokens, components and states, so change stays cheap",
  "Dark mode and accessibility are defaults, not add-ons",
  "Motion only where it helps understanding — calm, brief, purposeful",
];

const DEV_PRINCIPLES = [
  "Typed code throughout; the compiler catches what review might miss",
  "Automated tests on logic that touches money, data or correctness",
  "A build pipeline from week one — releases are routine, not events",
  "Free, boring infrastructure by default; paid only when it earns its place",
];

const VALUES = [
  {
    title: "Honesty over polish",
    body: "We don't publish numbers we can't prove, testimonials that don't exist, or roadmaps dressed as features. When something isn't live, we say so.",
  },
  {
    title: "Ownership",
    body: "On final payment, the repository, the design files and the pipelines are yours. No lock-in, no hostage repos, no monthly ransom.",
  },
  {
    title: "Privacy as craft",
    body: "On-device storage by default, no trackers, no data hoarding. Our own product runs the same way we build for clients.",
  },
  {
    title: "Small on purpose",
    body: "Small means the person scoping your build is the person writing it. We grow only when quality survives the growth.",
  },
];

export default function StudioPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="The studio"
          title="Small studio."
          accentTitle="Full stack. Shipped."
          lede={STUDIO.intro}
        />

        {/* Verifiable numbers */}
        <Reveal className="mx-auto mt-12 max-w-6xl">
          <dl className="grid gap-4 rounded-3xl border border-border bg-card/50 p-7 sm:grid-cols-4 sm:p-8">
            {STUDIO_STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="text-3xl font-semibold tracking-tight text-mint">{stat.value}</dd>
                <dt className="mt-1.5 text-[12px] leading-snug text-muted-foreground">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Vision & mission */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Vision & mission"
            title="Why the studio"
            accentTitle="exists."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-border bg-card/50 p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">Vision</p>
                <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">
                  {VISION.vision}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-border bg-card/50 p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  Mission
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">
                  {VISION.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Philosophy"
            title="How we think"
            accentTitle="about the work."
            copy="Four working principles, in use on every project that leaves the studio."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {STUDIO_PRINCIPLES.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-7">
                  <h3 className="text-base font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Approach to technology */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Approach to technology"
            title="Boring infrastructure,"
            accentTitle="bold products."
            copy="The stack is chosen for the project, not for the résumé — but a strong default runs underneath: TypeScript everywhere, React where it earns its keep, and free, proven infrastructure by default."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-border bg-card/50 p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  Design principles
                </p>
                <ul className="mt-4 space-y-3">
                  {DESIGN_PRINCIPLES.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-border bg-card/50 p-7 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  Development principles
                </p>
                <ul className="mt-4 space-y-3">
                  {DEV_PRINCIPLES.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Values */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading eyebrow="Studio values" title="What we hold" accentTitle="the line on." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <h3 className="text-base font-semibold tracking-tight">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* What makes Viztech different */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="What makes Viztech different"
            title="Products, not"
            accentTitle="promises."
            copy="Most studios sell hours. Viztech ships products it uses itself — and offers clients the same discipline that runs them."
          />
          <div className="mt-10 space-y-4">
            <Reveal>
              <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-foreground/85">
                  <span className="font-semibold">We run our own products in production.</span>{" "}
                  Aiserie Tracks is not a portfolio piece — it is a live product with{" "}
                  {STUDIO_STATS[0].value} public releases, real users on real devices, and a
                  release cadence measured in days. Clients get the same pipeline, not a
                  demonstration of it.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-foreground/85">
                  <span className="font-semibold">Zero-cost infrastructure is a craft.</span>{" "}
                  This site, the product site and every release of the app run on free
                  infrastructure by design. We pass that engineering on: hosting that costs ₱0
                  unless something better justifies paying for it.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-foreground/85">
                  <span className="font-semibold">The honesty policy.</span> No invented
                  testimonials, no fake client logos, no padded roadmaps. Everything this studio
                  claims is linkable — which is why this page shows you the artifacts instead of
                  adjectives.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Credibility: live work + achievements */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Credibility"
            title="Everything here"
            accentTitle="is checkable."
            copy="Live projects, verifiable achievements, honest delivery terms — the three things a serious client actually needs."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.06}>
                <a
                  href={project.links[0].href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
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
            <div className="grid gap-4 rounded-3xl border border-border bg-card/30 p-6 sm:grid-cols-2 sm:p-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  Delivery expectations
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <li>· A fixed, written quote before work starts — the number you pay</li>
                  <li>· 50% to start, 50% on delivery; milestones on longer builds</li>
                  <li>· Milestones demoed on real devices, not reported in slides</li>
                  <li>· 30 days of free fixes after delivery, on every project</li>
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  Ownership & support
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <li>· Code, designs and pipelines transfer to you on final payment</li>
                  <li>· Support and maintenance available by retainer or per request</li>
                  <li>· Clients keep every account and credential — set up in your name</li>
                  <li>· See the full terms on the{" "}
                    <Link href="/terms/" className="text-foreground underline-offset-2 hover:underline">
                      terms page
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Honest testimonials empty state */}
          <Reveal delay={0.2} className="mt-6">
            <div className="rounded-3xl border border-dashed border-border bg-card/30 p-6 sm:p-7">
              <h3 className="text-base font-semibold tracking-tight">
                {TESTIMONIALS_NOTE.heading}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {TESTIMONIALS_NOTE.body}
              </p>
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/10 via-card to-lime/8 p-7 sm:flex-row sm:items-center sm:p-9">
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
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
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
