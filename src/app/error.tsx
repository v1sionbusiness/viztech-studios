"use client";

// Global error boundary — Next.js renders this when a route throws at render
// time. Branded, actionable, and honest: the rest of the site still works.
// (Note: static-export builds rarely hit this at runtime, but server/client
// exceptions during navigation land here instead of a blank white page.)

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surfaced in the browser console / server logs for diagnosis — never
    // shown raw to visitors (error messages can contain internal details).
    console.error("[viztech] route error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8">
        <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
            Something broke on this page
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            A glitch, not a{" "}
            <span className="font-display italic text-mint">shutdown.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            This page hit an unexpected error while rendering. The rest of the site is fine —
            try again, or head back and pick up where you left off. If it keeps happening,
            the studio would genuinely like to hear about it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try this page again
            </button>
            <Link
              href="/"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold backdrop-blur transition-colors hover:bg-accent"
            >
              Back to the homepage
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
