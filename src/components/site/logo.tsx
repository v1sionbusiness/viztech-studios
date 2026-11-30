"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

/**
 * The Viztech Studios mark — the V and its green cap.
 *
 * A bold metallic V whose right arm is cut, the missing fragment continuing
 * past the break in lime green: the same mark as the studio logo, drawn as
 * clean geometry so it stays crisp from favicon size to full scale.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 86 56"
      aria-hidden="true"
      className={cn("h-8 w-auto", className)}
      fill="none"
      role="presentation"
    >
      <defs>
        <linearGradient id="vz-arm-l" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EDEFF2" />
          <stop offset="1" stopColor="#A6ACB4" />
        </linearGradient>
        <linearGradient id="vz-arm-r" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CFD4DA" />
        </linearGradient>
        <linearGradient id="vz-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CFF5B" />
          <stop offset="1" stopColor="#3BC70F" />
        </linearGradient>
      </defs>
      <polygon points="0,2 16,2 40,30 42,54 34,54" fill="url(#vz-arm-l)" />
      <polygon points="40,30 58,10 65.7,21.9 48,54 41,54" fill="url(#vz-arm-r)" />
      <polygon points="61,6 77,5 83,16.5 68,18" fill="url(#vz-cap)" />
    </svg>
  );
}

/**
 * The lockup: mark · hairline divider · VIZTECH / STUDIOS — mirroring the
 * structure of the studio's logo.
 */
export function Logo({ className }: { className?: string }) {
  const pathname = usePathname();
  const onHome = pathname === "/";

  // On the homepage the logo smooth-scrolls to the top; on every other page
  // it navigates home normally — no preventDefault trap.
  const handleClick = (event: React.MouseEvent) => {
    if (!onHome) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={cn("group inline-flex items-center gap-3", className)}
      aria-label="Viztech Studios — home"
    >
      <LogoMark className="h-8 w-auto transition-transform duration-300 group-hover:-rotate-3 sm:h-9" />
      <span aria-hidden="true" className="h-8 w-px self-center bg-border sm:h-9" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold uppercase tracking-[0.05em]">
          Viztech
        </span>
        <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.42em] text-muted-foreground">
          Studios
        </span>
      </span>
    </Link>
  );
}
