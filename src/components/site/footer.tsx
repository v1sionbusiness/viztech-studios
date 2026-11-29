import Link from "next/link";

import { EmailActions } from "@/components/site/email-actions";
import { Logo } from "@/components/site/logo";
import { PROJECTS } from "@/lib/projects";
import { LEGAL_LINKS, NAV_LINKS, SECONDARY_LINKS, STUDIO } from "@/lib/site";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string; external?: boolean }[];
}) {
  return (
    <nav aria-label={title}>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-sm text-foreground/75 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const liveWork: { label: string; href: string; external?: boolean }[] = [
    ...PROJECTS.map((project) => ({
      label: project.title,
      href: project.caseStudy,
    })),
    { label: "Built by Viztech — products", href: "/products/" },
  ];

  return (
    <footer className="mt-auto border-t border-border px-5 pb-8 pt-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              An independent technology and digital product studio — apps, websites and
              interfaces designed, built, launched and maintained by one team.
            </p>
            <div className="mt-5">
              <EmailActions size="sm" />
            </div>
            <a
              href={STUDIO.github}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              github.com/{STUDIO.githubOrgHandle}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <FooterColumn
            title="Explore"
            links={[{ label: "Home", href: "/" }, ...NAV_LINKS]}
          />

          <FooterColumn title="Work & products" links={liveWork} />

          <div className="md:col-span-2">
            <FooterColumn
              title="More"
              links={SECONDARY_LINKS.filter(
                (link) => link.href !== "/" && link.href !== "/start/"
              )}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STUDIO.legal}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </Link>
            ))}
            <span className="font-mono uppercase tracking-[0.16em]">
              Next.js · Tailwind · TypeScript
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
