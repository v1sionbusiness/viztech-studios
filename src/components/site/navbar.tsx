"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/site/logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { NAV_LINKS, SECONDARY_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

function hrefMatches(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => hrefMatches(href, pathname);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary"
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5",
            scrolled || open
              ? "border border-border bg-card/80 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              : "border border-transparent"
          )}
        >
          <Logo />

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-mint to-transparent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/start/"
              className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              Start a project
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-accent lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          className={cn(
            "mt-2 origin-top rounded-2xl border border-border bg-card/95 p-3 shadow-2xl backdrop-blur-xl transition-all duration-200 lg:hidden",
            open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
          )}
        >
          <ul className="flex flex-col" role="list">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active
                        ? "bg-mint/10 text-foreground"
                        : "text-foreground/85 hover:bg-accent"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
                    )}
                  </Link>
                </li>
              );
            })}
            <li aria-hidden="true" className="mt-1 border-t border-border px-4 pb-1 pt-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                More
              </p>
            </li>
            {SECONDARY_LINKS.filter((link) => link.href !== "/start/").map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-foreground/75 transition-colors hover:bg-accent",
                      active && "bg-mint/10 text-foreground"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
                    )}
                  </Link>
                </li>
              );
            })}
            <li className="mt-1 border-t border-border pt-2">
              <Link
                href="/start/"
                className="block rounded-xl bg-primary px-4 py-3 text-center text-base font-semibold text-primary-foreground"
              >
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
