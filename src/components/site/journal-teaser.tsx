import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { formatDate, getSortedPosts } from "@/lib/journal";

export function JournalTeaser({ limit = 3 }: { limit?: number }) {
  const posts = getSortedPosts().slice(0, limit);

  return (
    <section id="journal" className="scroll-mt-24 border-y border-border bg-card/30 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="between"
          eyebrow="Latest development updates"
          title="Notes from"
          accentTitle="the build."
          copy="Release announcements, development notes and studio updates — written when things actually ship, dated the day they happen."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                href={`/journal/${post.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/50 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#0b0d0f]">
                  <img
                    src={post.cover}
                    alt={post.coverAlt}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="rounded-full bg-mint/15 px-2.5 py-1 text-mint">{post.category}</span>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-foreground">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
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

        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            href="/journal/"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold transition-colors hover:bg-accent"
          >
            Browse the journal
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
