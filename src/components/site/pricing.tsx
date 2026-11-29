import { Check, Clock } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { PACKAGES } from "@/lib/site";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
            Pricing
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Honest starting prices.{" "}
            <span className="font-display italic text-mint">Fixed quotes after scoping.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Websites start at ₱15,000, applications at ₱40,000, UI/UX design at ₱80,000.
            These are starting points for typical builds — not guaranteed fixed
            quotations. After a short scoping conversation you receive a fixed quote in
            writing, based on complexity, features, integrations and requirements — and
            that quote is the number you pay.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={
                pkg.featured
                  ? "relative flex flex-col rounded-3xl border border-mint/40 bg-gradient-to-b from-mint/10 to-transparent p-7 shadow-[0_24px_60px_-32px_rgba(16,185,129,0.5)]"
                  : "relative flex flex-col rounded-3xl border border-border bg-card/60 p-7"
              }
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-mint px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#04130c]">
                  Most requested
                </span>
              )}
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {pkg.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {pkg.blurb}
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-3xl italic text-mint">
                  {pkg.price}
                </span>
              </div>
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Delivered in {pkg.turnaround}
              </p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6">
                {pkg.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-mint"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={
                  pkg.featured
                    ? "mt-7 inline-flex h-11 items-center justify-center rounded-full bg-mint px-5 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
                    : "mt-7 inline-flex h-11 items-center justify-center rounded-full border border-border bg-background/60 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                }
              >
                Inquire about this package
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Every quote is fixed before work starts, so there are no surprises halfway
          through. Something in between the packages?{" "}
          <a href="#contact" className="font-medium text-mint hover:underline">
            Send an inquiry
          </a>{" "}
          — we scope to your budget.
        </p>
      </Reveal>
    </section>
  );
}
