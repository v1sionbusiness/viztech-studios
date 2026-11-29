import type { ReactNode } from "react";

import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * Shared editorial page header for subpages: eyebrow, large title, lede,
 * optional right-aligned aside. Keeps every page's opening rhythm consistent.
 */
export function PageHero({
  eyebrow,
  title,
  accentTitle,
  lede,
  aside,
  className,
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  lede?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-6xl", className)}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">{eyebrow}</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            {title}
            {accentTitle && (
              <>
                {" "}
                <span className="font-display italic tracking-normal text-mint">{accentTitle}</span>
              </>
            )}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {lede}
            </p>
          )}
        </div>
        {aside && <div className="lg:col-span-4">{aside}</div>}
      </div>
    </Reveal>
  );
}
