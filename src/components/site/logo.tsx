"use client";

import { cn } from "@/lib/utils";

/**
 * Viztech Studios mark — 3.0.
 * A precise geometric V inside a mint-to-lime tile, with a rotated-square
 * "vertex node" set above the apex: the spark where an idea becomes a product.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
      fill="none"
    >
      <defs>
        <linearGradient id="viz-g" x1="6" y1="3" x2="34" y2="37" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--mint)" />
          <stop offset="1" stopColor="var(--lime)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#viz-g)" />
      <path
        d="M11.5 12.4 20 28.8l8.5-16.4"
        stroke="#04130c"
        strokeWidth="3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="18.55"
        y="8.05"
        width="2.9"
        height="2.9"
        rx="0.8"
        transform="rotate(45 20 9.5)"
        fill="#04130c"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  // Scrolls to the top without appending "#top" to the URL.
  const scrollToTop = (event: React.MouseEvent) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <a
      href="/"
      onClick={scrollToTop}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Viztech Studios — home"
    >
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight">
          Viztech<span className="text-muted-foreground"> Studios</span>
        </span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          apps · web · ui
        </span>
      </span>
    </a>
  );
}
