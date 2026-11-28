import { Reveal } from "@/components/site/reveal";
import { FAQS } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
            FAQ
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            The questions{" "}
            <span className="font-display italic text-mint">
              clients always ask.
            </span>
          </h2>
        </div>

        <div className="mt-12 divide-y divide-border rounded-3xl border border-border bg-card/50">
          {FAQS.map((item) => (
            <details key={item.q} className="group px-6 py-5 sm:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold tracking-tight text-foreground [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm text-mint transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Something else on your mind?{" "}
          <a
            href="#contact"
            className="font-medium text-mint hover:underline"
          >
            Email us
          </a>{" "}
          — we answer the same day.
        </p>
      </Reveal>
    </section>
  );
}
