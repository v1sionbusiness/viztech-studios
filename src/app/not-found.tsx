import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PROJECTS } from "@/lib/projects";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8">
        <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              404 — page not found
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              This page shipped{" "}
              <span className="font-display italic text-mint">somewhere else.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              The URL you asked for doesn&apos;t exist — a moved page, a typo, or a link
              that never shipped. Nothing is broken; the rest of the studio is right where
              you left it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Back to the homepage
              </Link>
              <Link
                href="/start/"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold backdrop-blur transition-colors hover:bg-accent"
              >
                Start a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Probably what you were looking for
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  { label: "Work & case studies", href: "/work/" },
                  { label: "Services & pricing", href: "/services/" },
                  { label: "Built by Viztech — products", href: "/products/" },
                  { label: "Studio journal", href: "/journal/" },
                  { label: "Contact", href: "/contact/" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/85 transition-colors hover:bg-accent hover:text-foreground"
                    >
                      {link.label}
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                Looking for a project? {PROJECTS[0].title} lives at{" "}
                <a
                  href={PROJECTS[0].caseStudy}
                  className="text-mint underline-offset-2 hover:underline"
                >
                  its case study
                </a>{" "}
                — or download it from the{" "}
                <a
                  href={PROJECTS[0].links[0].href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-mint underline-offset-2 hover:underline"
                >
                  {PROJECTS[0].links[0].label}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
