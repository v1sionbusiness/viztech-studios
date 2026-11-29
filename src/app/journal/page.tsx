import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { JournalFilter } from "@/components/site/journal-filter";
import { formatDate, getSortedPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal — Viztech Studios",
  description:
    "Development updates, product announcements, technical notes, design insights and behind-the-scenes stories from the Viztech Studios build table.",
  alternates: { canonical: "/journal/" },
  openGraph: {
    title: "Journal — Viztech Studios",
    description:
      "Development updates, product announcements and behind-the-scenes stories from the studio.",
    url: "/journal/",
  },
};

export default function JournalPage() {
  const posts = getSortedPosts();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Studio journal
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              Notes from the build.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Development updates, product announcements, technical articles, design
              insights and behind-the-scenes stories — written by the people shipping the
              work, dated the day things actually happen.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <JournalFilter
              posts={posts.map((p) => ({
                slug: p.slug,
                title: p.title,
                date: p.date,
                category: p.category,
                excerpt: p.excerpt,
                cover: p.cover,
                coverAlt: p.coverAlt,
                minutes: p.minutes,
              }))}
            />
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <p className="rounded-2xl border border-border bg-card/50 p-5 text-sm leading-relaxed text-muted-foreground">
              This journal is data-driven: publishing a new article means adding one
              entry to the studio&apos;s content file — no redesign, no template work.
              Expect one post per release and per major project milestone.
            </p>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
