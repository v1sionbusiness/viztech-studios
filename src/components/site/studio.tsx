import { Reveal } from "@/components/site/reveal";
import { STUDIO } from "@/lib/site";

export function Studio() {
  return (
    <section id="studio" className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/40 to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
                The studio
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                A studio, not an agency.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Viztech Studios stays small on purpose. Every build gets the people who
                actually make it — the same pair of hands scopes the work, designs the
                screens and signs the release.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We work best with founders and small teams who already know what problem
                they are solving and need someone to ship the thing.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                The plan from here is simple: keep building products we run ourselves —
                Aiserie Tracks is already one of them — and hold client work to the same
                bar. Every app, site and interface that leaves this studio should be
                something we would be happy to maintain ourselves.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <div className="surface rounded-3xl p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  At a glance
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  {[
                    ["Disciplines", "Application development · websites · UI/UX design"],
                    ["Stack", "TypeScript, React Native, Next.js, Tailwind"],
                    ["Release", "Signed APKs, GitHub Actions, free-tier hosting"],
                    ["Data", "On-device first — no cloud, no trackers"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
                      <dt className="w-24 shrink-0 text-muted-foreground">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {STUDIO.principles.map((principle, i) => (
                <Reveal key={principle.title} delay={i * 0.06}>
                  <article className="surface h-full rounded-3xl p-6 transition-colors hover:bg-card">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {principle.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-4">
              <div className="relative overflow-hidden rounded-3xl border border-border bg-[#07130d] p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-mint/20 blur-3xl"
                />
                <p className="relative font-mono text-[10px] uppercase tracking-[0.24em] text-mint">
                  What we are using right now
                </p>
                <div className="relative mt-4 flex flex-wrap gap-2">
                  {[
                    "TypeScript",
                    "React Native",
                    "Expo",
                    "Next.js",
                    "Tailwind",
                    "ML Kit",
                    "Figma",
                    "GitHub Actions",
                    "EAS",
                    "Render",
                    "GitHub Pages",
                  ].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-white/6 px-3 py-1.5 text-xs text-white/70 ring-1 ring-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
