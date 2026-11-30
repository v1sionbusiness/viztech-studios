"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import type { Project } from "@/lib/projects";

const RELATION_LABELS: Record<NonNullable<Project["relation"]>, string> = {
  product: "Viztech product",
  "product-website": "Product website",
};

/**
 * Filterable portfolio grid. Categories appear only when at least one project
 * uses them — empty categories are never shown as filler. Adding a project
 * with a new category activates the chip automatically.
 */
export function WorkGallery({ projects }: { projects: Project[] }) {
  const usedCategories = useMemo(
    () => [...new Set(projects.map((p) => p.category))],
    [projects],
  );
  const [active, setActive] = useState<string>("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="mx-auto mt-10 max-w-6xl">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {["All", ...usedCategories].map((cat) => {
          const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
          const selected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                selected
                  ? "border-mint/40 bg-mint/10 text-mint"
                  : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {cat === "Application" ? "Applications" : cat === "Website" ? "Websites" : cat}
              <span className="rounded-full bg-background px-1.5 py-0.5 font-mono text-[10px]">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.07} className={i === 0 && active === "All" ? "md:col-span-2" : ""}>
            <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-mint/40">
              <Link href={project.caseStudy} className="block">
                <div
                  className={`relative overflow-hidden ${
                    i === 0 && active === "All" ? "aspect-[21/9]" : "aspect-[16/10]"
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
                  {project.relation && (
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mint backdrop-blur-sm">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
                      {RELATION_LABELS[project.relation]}
                    </span>
                  )}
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
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.blurb}</p>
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

      {filtered.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center text-sm text-muted-foreground">
          No projects in this category yet — new work appears here as it ships.
        </p>
      )}
    </div>
  );
}
