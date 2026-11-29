import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { formatDate, getSortedPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal — Viztech Studios",
  description:
    "Development updates, product announcements, technical notes and behind-the-scenes stories from the Viztech Studios build table.",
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
              Development updates, product announcements, technical articles and
              behind-the-scenes stories — written by the people shipping the work, dated
              the day things actually happen.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <Link
                  href={`/journal/${post.slug}/`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/50 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#0a1511]">
                    <img
                      src={post.cover}
                      alt={post.coverAlt}
                      width={800}
                      height={450}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      <span className="rounded-full bg-mint/15 px-2.5 py-1 text-mint">
                        {post.category}
                      </span>
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>{post.minutes} min read</span>
                    </div>
                    <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-foreground">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-mint">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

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
