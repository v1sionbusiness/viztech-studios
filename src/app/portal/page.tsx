import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, Lock, Users } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { EmailActions } from "@/components/site/email-actions";
import {
  PORTAL_ADMIN_FEATURES,
  PORTAL_CLIENT_FEATURES,
  PORTAL_STATUS,
} from "@/lib/portal";

export const metadata: Metadata = {
  title: "Client portal — planned · Viztech Studios",
  description:
    "The Viztech Studios client portal: secure logins, project dashboards, milestones, deliverables, invoices and revision requests — currently planned, honestly previewed. Not live yet, and we say so.",
  alternates: { canonical: "/portal/" },
  openGraph: {
    title: "Client portal — planned · Viztech Studios",
    description:
      "A planned client portal with project dashboards, deliverables and invoices — previewed honestly, built when the backend is ready.",
    url: "/portal/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Client portal — Viztech Studios" }],
  },
};

export default function PortalPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Client portal"
          title="One place for"
          accentTitle="your project."
          lede="A private space for active clients: project status, milestones, deliverables, design previews, revision requests and invoices — behind secure, per-client logins."
          aside={
            <div className="rounded-3xl border border-dashed border-mint/35 bg-mint/5 p-6">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Status: {PORTAL_STATUS.state}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {PORTAL_STATUS.summary}
              </p>
            </div>
          }
        />

        {/* Why it isn't live */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Why you can't log in yet"
            title="Built when the"
            accentTitle="backend is real."
            copy="No fake dashboards, no simulated client data, no pretend logins. Here is exactly where the portal stands."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {PORTAL_STATUS.why.map((reason, i) => (
              <Reveal key={reason.slice(0, 24)} delay={i * 0.07}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                  <p className="text-[15px] leading-relaxed text-foreground/85">{reason}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-6">
            <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                The planned architecture
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {PORTAL_STATUS.architecture.map((item) => (
                  <li
                    key={item.slice(0, 24)}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Until this ships, project updates arrive the direct way: email from the person
                building your project, with milestone demos on real devices and staging links.
                Active clients will be invited individually the moment the portal goes live.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Planned features */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="What the portal will include"
            title="Designed for clients,"
            accentTitle="run by admins."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="h-full rounded-3xl border border-border bg-card/50 p-7 sm:p-8">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  For clients
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PORTAL_CLIENT_FEATURES.map((feature) => (
                    <div
                      key={feature.title}
                      className="rounded-2xl border border-border bg-background/50 p-4"
                    >
                      <p className="text-sm font-semibold">{feature.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {feature.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="h-full rounded-3xl border border-border bg-card/50 p-7 sm:p-8">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  For administrators
                </p>
                <div className="mt-5 grid gap-3">
                  {PORTAL_ADMIN_FEATURES.map((feature) => (
                    <div key={feature.title} className="rounded-2xl border border-border bg-background/50 p-4">
                      <p className="text-sm font-semibold">{feature.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {feature.body}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-mint/8 p-4">
                  <p className="flex gap-2 text-xs leading-relaxed text-foreground/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" aria-hidden="true" />
                    Separate client and administrator roles — clients only ever see their own
                    projects, enforced on the server.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* CTA */}
        <Reveal className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/10 via-card to-lime/8 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Want your project on it first?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Start a build now and it will be one of the first projects managed through the
                portal when it launches — with everything already recorded from day one.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:items-end">
              <Link
                href="/start/"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <EmailActions
                size="sm"
                subject="Client portal — question for Viztech Studios"
              />
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
