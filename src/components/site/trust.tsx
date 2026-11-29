import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/services";
import { TRUST } from "@/lib/site";

export function Trust() {
  return (
    <section id="trust" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Trust & credibility"
          title="Proof over promises."
          copy="Everything below is verifiable right now — the links open live products, and the commitments come from the same terms we put in writing for clients."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="surface h-full rounded-3xl p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Live projects — click to verify
              </p>
              <ul className="mt-5 space-y-4">
                {TRUST.proof.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-start gap-3 rounded-2xl border border-border bg-card/50 p-4 transition-colors hover:bg-accent/60"
                    >
                      <span className="relative mt-1 flex h-2.5 w-2.5 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                          {item.name}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                          {item.detail}
                        </span>
                        <span className="mt-2 inline-block rounded-full bg-mint/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mint">
                          {item.status}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {TRUST.commitments.map((item, i) => (
              <Reveal key={item.title} delay={0.08 + i * 0.06}>
                <article className="surface h-full rounded-3xl p-6 transition-colors hover:bg-card">
                  <ShieldCheck className="h-5 w-5 text-mint" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="sm:col-span-2">
              <p className="rounded-2xl border border-border bg-card/50 p-4 text-xs leading-relaxed text-muted-foreground">
                We don&apos;t publish testimonials, client counts or award badges. What we
                publish is what exists: three live products you can open right now, and
                written terms you can hold us to.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
