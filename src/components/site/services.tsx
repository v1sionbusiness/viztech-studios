import { Check, Globe, PenTool, Smartphone, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SERVICES } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS = { Smartphone, Globe, PenTool } as const;

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Services
            </p>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Three disciplines, one team.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            We deliberately keep the offering narrow. Everything we take on sits at the
            intersection of mobile, web and interface — so nothing gets handed off.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS];
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <article className="surface group flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {service.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.body}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm text-foreground/85">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex items-baseline justify-between border-t border-border pt-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        Starting at
                      </span>
                      <span className="font-display text-2xl italic text-mint">
                        {service.price}
                      </span>
                    </div>
                    <a
                      href="#contact"
                      className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/50 text-sm font-semibold text-foreground transition-colors hover:border-mint/50 hover:bg-mint/10 hover:text-foreground"
                    >
                      Inquire about {service.title.toLowerCase()}
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background/40 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Listed prices are starting points for typical builds, not guaranteed fixed
            quotations — final pricing depends on complexity, features, integrations and
            requirements.{" "}
            <a href="#contact" className="font-medium text-mint hover:underline">
              Ask for a fixed quote
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  className,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{copy}</p>
      ) : null}
    </Reveal>
  );
}
