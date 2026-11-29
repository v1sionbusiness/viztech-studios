import Link from "next/link";

import { Logo } from "@/components/site/logo";
import { NAV_LINKS, PROJECTS, STUDIO } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border px-5 pb-8 pt-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Android apps, websites and interface systems — designed, built and shipped
              by one small team.
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 font-medium text-mint hover:underline"
              >
                Start a project
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={STUDIO.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                github.com/ViztechStudios
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <nav aria-label="Site" className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/75 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#contact"
                  className="text-sm text-foreground/75 transition-colors hover:text-foreground"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="text-sm text-foreground/75 transition-colors hover:text-foreground"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Live work
            </p>
            <ul className="mt-4 space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.links[0].href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-foreground/75 transition-colors hover:text-foreground"
                  >
                    {project.title}
                    <span aria-hidden="true" className="ml-1.5 text-xs">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Prefer social? Everything we make is public on{" "}
              <a
                href={STUDIO.github}
                target="_blank"
                rel="noreferrer noopener"
                className="text-foreground/80 underline-offset-2 hover:underline"
              >
                GitHub
              </a>{" "}
              — releases, source and issue trackers included.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Viztech Studios. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy/" className="hover:text-foreground">
              Privacy
            </Link>
            <span className="font-mono uppercase tracking-[0.16em]">
              Built with Next.js · Tailwind · TypeScript
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
