import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { POSTS, formatDate, getPost, getRelated } from "@/lib/journal";
import { PROJECTS } from "@/lib/projects";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Viztech Studios Journal`,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      url: `/journal/${post.slug}/`,
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
  };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getRelated(slug);
  const relatedProjects = (post.relatedProjects ?? [])
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <article className="mx-auto max-w-3xl">
          <Reveal>
            <Link
              href="/journal/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowRight className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              Journal
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="rounded-full bg-mint/15 px-2.5 py-1 text-mint">{post.category}</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.minutes} min read</span>
            </div>
            <h1 className="mt-5 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="mt-10 overflow-hidden rounded-3xl border border-border bg-[#0b0d0f]">
              <img
                src={post.cover}
                alt={post.coverAlt}
                width={1280}
                height={720}
                loading="eager"
                decoding="async"
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </figure>
          </Reveal>

          <div className="mt-12 space-y-10">
            {post.sections.map((section, i) => (
              <Reveal key={section.heading ?? `intro-${i}`} delay={0.04}>
                <section>
                  {section.heading ? (
                    <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                      {section.heading}
                    </h2>
                  ) : null}
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-muted-foreground">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="rounded-3xl border border-mint/25 bg-mint/5 p-7">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Working on something that should ship?{" "}
                <Link href="/start/" className="inline-flex items-center gap-1 font-medium text-mint hover:underline">
                  Send a project inquiry
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>{" "}
                — you get back a scope, a timeline and a fixed quote.
              </p>
            </div>
          </Reveal>

          {relatedProjects.length > 0 && (
            <Reveal className="mt-14">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Projects this article is about
              </p>
              <div className="mt-5 grid gap-4">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={project.caseStudy}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-4 transition-colors hover:bg-accent/60"
                  >
                    <img
                      src={project.cover}
                      alt={project.coverAlt}
                      width={112}
                      height={70}
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-20 shrink-0 rounded-xl border border-border object-cover object-top"
                    />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-semibold text-foreground">{project.title}</span>
                      <span className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {project.kind}
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-mint">
                      Case study
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}

          {related.length > 0 && (
            <Reveal className="mt-14">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Related articles
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/journal/${rel.slug}/`}
                    className="group flex flex-col rounded-2xl border border-border bg-card/50 p-5 transition-colors hover:bg-accent/60"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {rel.category} · <time dateTime={rel.date}>{formatDate(rel.date)}</time>
                    </span>
                    <span className="mt-2.5 text-sm font-semibold leading-snug text-foreground">
                      {rel.title}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium text-mint">
                      Read article
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
