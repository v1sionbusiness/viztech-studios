import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { BrowserFrame, PhoneFrame } from "@/components/site/frames";
import { Reveal } from "@/components/site/reveal";
import { PROJECTS } from "@/lib/site";
import { cn } from "@/lib/utils";

const BROWSER_URLS: Record<string, string> = {
  "aiserie-site": "v1sionbusiness.github.io/aiserie-tracks-site",
  ipc: "indulgeplayasclub.onrender.com",
};

function ProjectVisual({ projectId }: { projectId: string }) {
  if (projectId === "aiserie-app") {
    return (
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-mint/20 blur-3xl"
        />
        <div className="relative grid grid-cols-2 gap-4">
          <PhoneFrame
            src="/screenshots/aiserie-app-home.jpg"
            alt="Aiserie Tracks home screen with safe-to-spend, total balance and recent transactions"
            priority
          />
          <PhoneFrame
            src="/screenshots/aiserie-app-wallets.jpg"
            alt="Aiserie Tracks wallets screen with the official GCash card and month chips"
            className="mt-8"
            priority
          />
        </div>
        <figcaption className="relative mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Actual screens · Home &amp; Wallets
        </figcaption>
      </div>
    );
  }

  return (
    <BrowserFrame
      src={projectId === "aiserie-site" ? "/screenshots/aiserie-site-hero.jpg" : "/screenshots/ipc-hero.jpg"}
      alt={
        projectId === "aiserie-site"
          ? "Aiserie Tracks marketing site hero — Track every peso, privately"
          : "Indulge Playas Club storefront hero in black and white"
      }
      url={BROWSER_URLS[projectId]}
      priority
    />
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Selected work
            </p>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Shipped, not shelved.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Three builds, three different problems: a cross-platform app, the marketing
            site that sells it, and a storefront that has to survive a drop. Every card
            opens a full case study.
          </p>
        </Reveal>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {PROJECTS.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={project.id}>
                <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className={cn("lg:col-span-6", flip && "lg:order-2")}>
                    <ProjectVisual projectId={project.id} />
                  </div>

                  <div className={cn("lg:col-span-6", flip && "lg:order-1")}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.index}
                      </span>
                      <span className="h-px w-8 bg-border" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                        {project.kind}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {project.blurb}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {project.facts.map((fact) => (
                        <li key={fact} className="flex gap-2.5 text-sm text-foreground/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                          {fact}
                        </li>
                      ))}
                    </ul>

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

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={project.caseStudy}
                        className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                      >
                        Read the case study
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
