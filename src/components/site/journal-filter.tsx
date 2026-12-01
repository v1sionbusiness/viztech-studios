"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type PostCard = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  minutes: number;
};

export function JournalFilter({ posts }: { posts: PostCard[] }) {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const present = new Set(posts.map((p) => p.category));
    return ["All", ...Array.from(present)];
  }, [posts]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const inCategory = active === "All" || p.category === active;
      if (!inCategory) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [active, posts, query]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        {categories.map((category) => {
          const count =
            category === "All" ? posts.length : posts.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all",
                active === category
                  ? "border-mint/50 bg-mint/12 text-foreground"
                  : "border-border bg-card/60 text-muted-foreground hover:border-mint/25 hover:text-foreground"
              )}
            >
              {category}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                  active === category ? "bg-mint/20 text-mint" : "bg-border text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {visible.length} {visible.length === 1 ? "article" : "articles"}
          {active !== "All" ? ` in ${active}` : ""}
          {query.trim() ? ` matching “${query.trim()}”` : ""}
        </p>
        <label className="relative block w-full max-w-xs">
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            aria-label="Search articles"
            className="h-11 w-full rounded-full border border-border bg-card/60 px-5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-mint/50"
          />
        </label>
      </div>

      {visible.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-border bg-card/40 p-6 text-sm text-muted-foreground">
          No articles match that search. Try a different term, or clear the search to browse everything.
        </p>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {visible.map((post, i) => (
          <Link
            key={post.slug}
            href={`/journal/${post.slug}/`}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/50 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]"
          >
            <div className="aspect-[16/9] overflow-hidden bg-[#0b0d0f]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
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
                <span className="rounded-full bg-mint/15 px-2.5 py-1 text-mint">{post.category}</span>
                <time dateTime={post.date}>{formatDateSafe(post.date)}</time>
                <span>{post.minutes} min read</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-foreground">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-mint">
                Read article
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function formatDateSafe(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
