import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Hammer, Handshake, Mail } from "lucide-react";

import { EmailActions } from "@/components/site/email-actions";
import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Viztech Studios",
  description:
    "Reach Viztech Studios: start a project with the seven-step wizard, email the studio directly, or propose a partnership. GitHub is the studio's public workshop.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact — Viztech Studios",
    description: "Project inquiries, collaborations and every way to reach the studio.",
    url: "/contact/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Contact — Viztech Studios" }],
  },
};

const CHANNELS = [
  {
    icon: Hammer,
    title: "Project inquiry",
    body: "The seven-step wizard assembles a structured brief — service, features, budget range, timeline — and delivers it to the studio.",
    cta: { label: "Open the project wizard", href: "/start/" },
  },
  {
    icon: Handshake,
    title: "Collaboration & partnership",
    body: "Brands, creators, agencies and developers: propose a collaboration through the partnerships page.",
    cta: { label: "Propose a collaboration", href: "/partnerships/" },
  },
  {
    icon: Mail,
    title: "General email",
    body: "Questions, quotes, feedback — the buttons below open your mail app or copy the address. The studio reads and answers every message.",
    cta: null,
  },
  {
    icon: Github,
    title: "The public workshop",
    body: "Everything the studio makes is public on GitHub: source code, releases, issue trackers. Open an issue or start a discussion there too.",
    cta: { label: `github.com/${STUDIO.githubOrgHandle}`, href: STUDIO.github, external: true },
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Contact"
          title="Talk to"
          accentTitle="the builders."
          lede="No contact forms into the void: every channel here hands your message to the people who write the code. The studio aims to reply the same day, usually within a few hours."
        />

        {/* Channels */}
        <div className="mx-auto mt-14 max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2">
            {CHANNELS.map((channel, i) => (
              <Reveal key={channel.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-card/50 p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint/12 ring-1 ring-mint/20">
                    <channel.icon className="h-5 w-5 text-mint" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold tracking-tight">{channel.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {channel.body}
                  </p>
                  <div className="mt-auto pt-6">
                    {channel.cta ? (
                      channel.cta.external ? (
                        <a
                          href={channel.cta.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group inline-flex items-center gap-2 text-sm font-medium text-mint hover:underline"
                        >
                          {channel.cta.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={channel.cta.href}
                          className="group inline-flex items-center gap-2 text-sm font-medium text-mint hover:underline"
                        >
                          {channel.cta.label}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      )
                    ) : (
                      <EmailActions
                        size="sm"
                        subject="Hello Viztech Studios"
                        body="Hi Viztech Studios,\n\n\n— sent from the contact page"
                      />
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* What happens next */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Response expectations"
            title="What happens"
            accentTitle="after you reach out."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Same day, usually",
                body: "Inquiries and proposals are read the day they arrive; most get a reply within a few hours.",
              },
              {
                title: "Questions, then scope",
                body: "If anything is unclear you get honest questions back — then a written scope with a fixed quote.",
              },
              {
                title: "No mailing lists",
                body: "Your address is used to reply to you, and for nothing else. No newsletters, no sequences, no tracking.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="mt-6">
            <p className="rounded-2xl border border-border bg-card/40 p-5 text-xs leading-relaxed text-muted-foreground">
              How email works on this site: the studio&apos;s address is never published in the
              page source. Buttons build the message in your own mail app at click time — so
              nothing you type is stored on this site, and no third-party form service sees it.
              See the{" "}
              <Link href="/privacy/" className="text-foreground underline-offset-2 hover:underline">
                privacy page
              </Link>{" "}
              for the full story.
            </p>
          </Reveal>
        </div>

        {/* Final CTA */}
        <Reveal className="mx-auto mt-20 max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/10 via-card to-lime/8 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Ready when you are.</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                The wizard takes about three minutes and produces a brief the studio can quote
                from — the fastest route from idea to fixed price.
              </p>
            </div>
            <Link
              href="/start/"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
            >
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
