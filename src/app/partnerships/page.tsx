import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { PartnershipForm } from "@/components/site/partnership-form";
import { PARTNERSHIP_CATEGORIES, PARTNERSHIP_EXPECTATIONS } from "@/lib/partnerships";

export const metadata: Metadata = {
  title: "Partnerships — Viztech Studios",
  description:
    "Collaborate with Viztech Studios: brand collaborations, product development, technology partnerships, creative projects and development partnerships. What to include in a proposal and what to expect.",
  alternates: { canonical: "/partnerships/" },
  openGraph: {
    title: "Partnerships — Viztech Studios",
    description:
      "Brand collaborations, product development, technology partnerships, creative projects and development partnerships — propose one.",
    url: "/partnerships/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Partnerships — Viztech Studios" }],
  },
};

export default function PartnershipsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Partnerships"
          title="Build with"
          accentTitle="the studio."
          lede="Viztech Studios partners with brands, creators, agencies and developers who want real software behind their ideas — storefronts, product sites, applications and full digital products. Bring the idea and the audience; the studio brings the build."
        />

        {/* Categories */}
        <div className="mx-auto mt-14 max-w-6xl">
          <SectionHeading
            eyebrow="Collaboration categories"
            title="Five ways"
            accentTitle="to team up."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERSHIP_CATEGORIES.map((category, i) => (
              <Reveal key={category.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold tracking-tight">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {category.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Expectations */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Realistic expectations"
            title="How proposals"
            accentTitle="are handled."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PARTNERSHIP_EXPECTATIONS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
                  <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="The form"
            title="Propose"
            accentTitle="a collaboration."
            copy="The form composes your proposal into your own email app — nothing is stored on this site, and nothing is sent until you press send there."
          />
          <div className="mt-10">
            <PartnershipForm />
          </div>
        </div>

        {/* Cross links */}
        <Reveal className="mx-auto mt-16 max-w-6xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/work/"
              className="group flex items-center justify-between gap-5 rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
            >
              <div>
                <p className="text-base font-semibold tracking-tight">See what we build</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Live work and full case studies — the portfolio speaks first.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services/"
              className="group flex items-center justify-between gap-5 rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
            >
              <div>
                <p className="text-base font-semibold tracking-tight">See how we work</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Services, process and honest starting prices for client builds.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
