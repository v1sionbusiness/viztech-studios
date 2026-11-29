"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { PROCESS_STAGES } from "@/lib/process-stages";
import { cn } from "@/lib/utils";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Interactive stage selector: click a stage (or step through with the buttons)
 * to see what happens, what you get and how long it takes.
 */
export function ProcessExplorer() {
  const [active, setActive] = useState(0);
  const stage = PROCESS_STAGES[active];

  function select(i: number) {
    setActive(Math.max(0, Math.min(PROCESS_STAGES.length - 1, i)));
  }

  return (
    <div>
      {/* Stage rail */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6" role="tablist" aria-label="Process stages">
        {PROCESS_STAGES.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.step}
              type="button"
              role="tab"
              id={`stage-tab-${i}`}
              aria-selected={selected}
              aria-controls={`stage-panel-${i}`}
              onClick={() => select(i)}
              className={cn(
                "group flex flex-col items-start gap-1.5 rounded-2xl border p-3.5 text-left transition-all sm:p-4",
                selected
                  ? "border-mint/40 bg-mint/10 shadow-[0_18px_40px_-24px_rgba(16,185,129,0.5)]"
                  : "border-border bg-card/50 hover:border-mint/25 hover:bg-card/80"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[10px] tracking-[0.18em]",
                  selected ? "text-mint" : "text-muted-foreground"
                )}
              >
                {s.step}
              </span>
              <span
                className={cn(
                  "text-[13px] font-semibold leading-tight tracking-tight",
                  selected ? "text-foreground" : "text-foreground/70"
                )}
              >
                {s.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active stage panel */}
      <div
        id={`stage-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`stage-tab-${active}`}
        className="mt-6 rounded-3xl border border-border bg-card/60 p-7 sm:p-9"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-2xl font-semibold tracking-tight">
            <span className="mr-3 font-mono text-base text-mint">{stage.step}</span>
            {stage.title}
          </h3>
          <span className="rounded-full border border-border bg-background/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {stage.duration}
          </span>
        </div>
        <p className="mt-4 max-w-3xl font-display text-lg italic text-mint">{stage.summary}</p>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          {stage.body}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background/50 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
              What happens
            </p>
            <ul className="mt-4 space-y-2.5">
              {stage.whatHappens.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-mint/25 bg-mint/6 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
              What you get
            </p>
            <ul className="mt-4 space-y-2.5">
              {stage.whatYouGet.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => select(active - 1)}
            disabled={active === 0}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card/60 px-5 text-sm font-semibold transition-colors hover:bg-accent",
              active === 0 && "pointer-events-none opacity-40"
            )}
          >
            <ArrowRight className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
            Previous stage
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Stage {active + 1} of {PROCESS_STAGES.length}
          </span>
          <button
            type="button"
            onClick={() => select(active + 1)}
            disabled={active === PROCESS_STAGES.length - 1}
            className={cn(
              "group inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5",
              active === PROCESS_STAGES.length - 1 && "pointer-events-none opacity-40"
            )}
          >
            Next stage
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Jump links for deep-linking from elsewhere */}
      <div className="mt-4 hidden">
        {PROCESS_STAGES.map((s) => (
          <span key={s.step} id={slugify(s.title)} aria-hidden="true" />
        ))}
      </div>
    </div>
  );
}

export function ProcessCta() {
  return (
    <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/10 via-card to-lime/8 p-7 sm:flex-row sm:items-center sm:p-8">
      <div>
        <h3 className="text-xl font-semibold tracking-tight">
          Ready to start at stage 01?
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          The wizard gathers everything discovery needs — it takes about three minutes.
        </p>
      </div>
      <Link
        href="/start/"
        className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
      >
        Start a project
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
