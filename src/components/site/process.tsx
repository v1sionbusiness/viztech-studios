import { Reveal } from "@/components/site/reveal";
import { PROCESS } from "@/lib/site";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
            Process
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Four steps. No mystery.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Most projects run two to eight weeks from brief to release. You always know
            what is being built, what it costs and what ships next.
          </p>
        </Reveal>

        <ol className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />
          {PROCESS.map((step, i) => (
            <li key={step.step} className="relative">
              <Reveal delay={i * 0.07} className="h-full">
                <div className="surface relative h-full rounded-3xl p-6">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary font-mono text-xs font-semibold text-primary-foreground">
                    {step.step}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
