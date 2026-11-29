import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { TESTIMONIALS_NOTE, STUDIO_STATS } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work — Viztech Studios",
  description:
    "The Viztech Studios portfolio: Aiserie Tracks (a personal finance app on Android, iOS and web), its official product website, and the Indulge Playas Club e-commerce storefront. Every project live, every link real.",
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

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Work"
          title="Built, shipped and"
          accentTitle="still running."
          lede="Three products in production right now — a cross-platform finance app, the product website that sells it, and a streetwear storefront engineered for drop day. Each project opens a full case study: the objective, the challenge, the process and the outcome."
        />

        {/* Category summary */}
        <Reveal className="mx-auto mt-10 max-w-6xl">
          <div className="flex flex-wrap gap-2">
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
              const count = PROJECTS.filter((p) => p.category === key).length;
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {label}
                  <span className="rounded-full bg-mint/15 px-1.5 py-0.5 font-mono text-[10px] text-mint">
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
                <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card/50 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]">
                  <Link href={project.caseStudy} className="block">
                    <div
                      className={`relative overflow-hidden ${
                        i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"
                      } bg-[#0a1511]`}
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
                      <span className="absolute left-4 top-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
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
                          className="rounded-full border border-border bg-card/60 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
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
                          className="group/link inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-4 py-2 text-[13px] font-medium transition-colors hover:bg-accent"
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
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <p className="text-3xl font-semibold tracking-tight text-mint">{stat.value}</p>
                  <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-6">
            <div className="rounded-3xl border border-dashed border-border bg-card/30 p-6 sm:p-7">
              <h3 className="text-base font-semibold tracking-tight">{TESTIMONIALS_NOTE.heading}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {TESTIMONIALS_NOTE.body}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/10 via-card to-lime/8 p-7 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">Have something that should exist?</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  The next project on this page could be yours — start with the seven-step wizard.
                </p>
              </div>
              <Link
                href="/start/"
                className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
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
