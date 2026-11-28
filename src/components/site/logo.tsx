"use client";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
      fill="none"
    >
      <defs>
        <linearGradient id="viz-g" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--mint)" />
          <stop offset="1" stopColor="var(--lime)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="12" fill="url(#viz-g)" />
      <path
        d="M12 12.5 20 29l8-16.5"
        stroke="#04130c"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="9.4" r="2.1" fill="#04130c" />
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
      href="#top"
      onClick={scrollToTop}
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Viztech Studios home"
    >
      <LogoMark className="transition-transform duration-300 group-hover:rotate-6" />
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
