import { ArrowUpRight, Github } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { PROJECTS, STUDIO } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#07130d] px-6 py-12 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mint/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-lime/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse 70% 80% at 30% 20%, #000, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 80% at 30% 20%, #000, transparent 75%)",
            }}
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
                Start a project
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Have something to ship?{" "}
                <span className="font-display italic text-mint">Tell us the problem.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
                Send a short brief — what it is, who it is for, and when you need it.
                We come back with a scope, a timeline and a number.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={STUDIO.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
                >
                  <Github className="h-4 w-4" />
                  Message the studio
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#work"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Browse the work
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Live work
                </p>
                <ul className="mt-3 space-y-2.5">
                  {PROJECTS.map((project) => (
                    <li key={project.id}>
                      <a
                        href={project.links[0].href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center justify-between gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/5"
                      >
                        <span className="text-sm text-white/80">{project.title}</span>
                        <ArrowUpRight className="h-4 w-4 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
