import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, KeyRound, Lock, Server, ShieldCheck, Users } from "lucide-react";

import { EmailActions } from "@/components/site/email-actions";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { PortalClient } from "@/components/site/portal-client";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { PORTAL_CLIENT_FEATURES, PORTAL_STATUS } from "@/lib/portal";

export const metadata: Metadata = {
  title: "Client portal · Viztech Studios",
  description:
    "The Viztech Studios client portal is live: a private, encrypted page per client with project status, milestones, deliverables, announcements and invoices — behind a personal Access ID and access code.",
  alternates: { canonical: "/portal/" },
  openGraph: {
    title: "Client portal · Viztech Studios",
    description:
      "A private, encrypted project page per client — live status, milestones, deliverables and invoices, behind a personal access code.",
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
          lede="A private, encrypted page per client: live project status, milestones, deliverables, design previews, announcements and invoices — behind your personal access code. This is the real portal, not a preview of one."
          aside={
            <div className="rounded-3xl border border-mint/30 bg-mint/5 p-6">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Status: {PORTAL_STATUS.state}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {PORTAL_STATUS.summary}
              </p>
            </div>
          }
        />

        {/* The portal itself */}
        <Reveal className="mx-auto mt-16 max-w-6xl">
          <PortalClient />
        </Reveal>

        {/* How access works */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="How access works"
            title="Invited, verified,"
            accentTitle="yours alone."
            copy="No public sign-up exists — every client page is created when work begins, and access travels by email."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PORTAL_STATUS.howAccessWorks.map((step, i) => (
              <Reveal key={step.slice(0, 24)} delay={i * 0.07}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* What's inside */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="What's inside"
            title="Your project,"
            accentTitle="kept current."
            copy="Everything the studio tracks about your build, mirrored to the page you can open any time."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PORTAL_CLIENT_FEATURES.map((feature, i) => (
              <Reveal key={feature.title} delay={Math.min(i * 0.04, 0.2)}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-5">
                  <p className="text-sm font-semibold">{feature.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{feature.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="mx-auto mt-24 max-w-6xl">
          <SectionHeading
            eyebrow="How your data is protected"
            title="Encrypted before"
            accentTitle="it ever ships."
            copy="The portal is built the same way the studio builds everything: real security, plainly explained."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {PORTAL_STATUS.security.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                  <p className="flex items-center gap-2.5 text-sm font-semibold">
                    <Lock className="h-4 w-4 text-mint" aria-hidden="true" />
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-4">
            <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
              <p className="flex items-center gap-2.5 text-sm font-semibold">
                <Server className="h-4 w-4 text-mint" aria-hidden="true" />
                {PORTAL_STATUS.accountMode.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {PORTAL_STATUS.accountMode.body}
              </p>
            </div>
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal className="mx-auto mt-24 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-mint/5 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Want a page here?</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Start a build with the studio and your project page is created when work begins — with
                everything recorded from day one.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:items-end">
              <Link
                href="/start/"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <EmailActions size="sm" subject="Client portal — question for Viztech Studios" />
            </div>
          </div>
        </Reveal>

        {/* Keys note — small honest footnote */}
        <p className="mx-auto mt-10 flex max-w-6xl items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
          <KeyRound className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Access codes are long and random on purpose — they cannot be guessed, only lost. If yours goes
          missing, email the studio and a new one is issued in one step; the old one stops working immediately.
        </p>
      </main>
      <Footer />
    </div>
  );
}
