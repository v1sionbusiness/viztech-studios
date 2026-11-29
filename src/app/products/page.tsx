import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { PageHero } from "@/components/site/page-hero";
import { PhoneFrame } from "@/components/site/frames";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { CHANGELOG, FLAGSHIP_VERSION, PRODUCTS } from "@/lib/products";
import { formatDate, getSortedPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Built by Viztech — products in production",
  description:
    "Products developed and maintained by Viztech Studios itself — starting with Aiserie Tracks, a personal finance app in production on Android, iOS and web. Current version verified against GitHub Releases on every deploy.",
  alternates: { canonical: "/products/" },
  openGraph: {
    title: "Built by Viztech — products in production",
    description:
      "Viztech develops and maintains its own digital products. Current release data verified against the GitHub Releases API.",
    url: "/products/",
    images: [
      {
        url: "/screenshots/aiserie-app-home.jpg",
        alt: "Aiserie Tracks — home screen with the safe-to-spend advisor",
      },
    ],
  },
};

export default function ProductsPage() {
  const flagship = FLAGSHIP_VERSION;
  const productJournal = getSortedPosts().filter(
    (p) => p.slug.startsWith("aiserie") || p.category === "Product Updates"
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <PageHero
          eyebrow="Built by Viztech"
          title="Products we build"
          accentTitle="for ourselves."
          lede="Viztech Studios doesn't just build for clients — it designs, develops, launches and maintains its own products. Everything below is in production, serving real users, with version data pulled straight from the release pipeline."
        />

        {/* Version status strip — API-verified */}
        <Reveal className="mx-auto mt-10 max-w-6xl">
          <div className="flex flex-col gap-4 rounded-3xl border border-mint/25 bg-gradient-to-r from-mint/10 via-card to-lime/8 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Current stable
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-mint">
                  {flagship.version}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Release name
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground/90">
                  “{flagship.releaseName}”
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Published
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground/90">{flagship.date}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Total releases
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground/90">
                  {flagship.totalReleases} public
                </p>
              </div>
            </div>
            <a
              href={flagship.apkUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-mint px-5 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download the APK
            </a>
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Version, date and download link read from the GitHub Releases API at every deploy —
            never hardcoded
          </p>
        </Reveal>

        {/* Product showcase */}
        {PRODUCTS.map((product) => (
          <div key={product.id} className="mx-auto mt-16 max-w-6xl">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                    {product.kind}
                  </p>
                  <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {product.name}
                  </h2>
                  <p className="mt-4 max-w-xl text-pretty font-display text-xl italic text-mint">
                    {product.tagline}
                  </p>
                  <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>
                  <p className="mt-5 rounded-2xl border border-border bg-card/50 p-5 text-sm leading-relaxed text-foreground/80">
                    <span className="font-semibold text-foreground">Product identity: </span>
                    {product.identity}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div className="grid grid-cols-3 gap-3">
                    {product.screenshots.map((shot, i) => (
                      <PhoneFrame
                        key={shot.src}
                        src={shot.src}
                        alt={shot.alt}
                        className={i === 1 ? "mt-6" : undefined}
                        priority={i === 0}
                      />
                    ))}
                  </div>
                  <div className="mt-5 grid gap-2.5">
                    {product.platforms.map((platform) => (
                      <div
                        key={platform.name}
                        className="flex items-start gap-3 rounded-2xl border border-border bg-card/50 p-4"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-mint/12 font-mono text-[10px] text-mint ring-1 ring-mint/20">
                          {platform.name.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{platform.name}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {platform.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Feature highlights */}
            <div className="mt-16">
              <SectionHeading
                eyebrow="Feature highlights"
                title="What the product does."
                copy="Every feature below ships in the current stable release — nothing aspirational."
              />
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {product.features.map((feature, i) => (
                  <Reveal key={feature.title} delay={i * 0.05}>
                    <div className="h-full rounded-3xl border border-border bg-card/50 p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-base font-semibold tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {feature.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Download & access */}
            <Reveal className="mt-16">
              <div className="rounded-3xl border border-mint/25 bg-gradient-to-br from-mint/10 via-card to-lime/8 p-7 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mint">
                  Download &amp; access
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {product.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  {product.status}. Downloads resolve to the exact tagged release on GitHub — no
                  shorteners, no third-party mirrors.
                </p>
              </div>
            </Reveal>
          </div>
        ))}

        {/* Release notes + changelog */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Release notes"
            title="The changelog,"
            accentTitle="straight from the pipeline."
            copy="The current release in brief, then the last releases. Full notes for every version live on GitHub."
          />

          <Reveal className="mt-10">
            <div className="rounded-3xl border border-mint/25 bg-card/60 p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight">
                  {flagship.version} — “{flagship.releaseName}”
                </h3>
                <span className="font-mono text-xs text-muted-foreground">{flagship.date}</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {flagship.notes}
              </p>
              <a
                href={flagship.notesUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-mint hover:underline"
              >
                Read the full release notes
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          <div className="mt-5 space-y-3">
            {CHANGELOG.slice(1).map((entry, i) => (
              <Reveal key={entry.version} delay={i * 0.04}>
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group grid gap-2 rounded-2xl border border-border bg-card/50 p-5 transition-colors hover:border-mint/30 sm:grid-cols-12 sm:items-center sm:gap-5"
                >
                  <span className="font-mono text-sm font-semibold text-mint sm:col-span-2">
                    {entry.version}
                  </span>
                  <span className="text-sm font-medium text-foreground/90 sm:col-span-5">
                    “{entry.title}”
                  </span>
                  <span className="line-clamp-1 text-xs text-muted-foreground sm:col-span-3">
                    {entry.excerpt}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground sm:col-span-2 sm:justify-end">
                    {entry.date}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Development updates from the journal */}
        <div className="mx-auto mt-20 max-w-6xl">
          <SectionHeading
            eyebrow="Development updates"
            title="From the"
            accentTitle="studio journal."
            copy="Product announcements and release notes also land in the journal, dated the day they ship."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {productJournal.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/journal/${post.slug}/`}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card/50 p-6 transition-all hover:-translate-y-1 hover:border-mint/30"
                >
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="rounded-full bg-mint/15 px-2.5 py-1 text-mint">
                      {post.category}
                    </span>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight">
                    {post.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-mint">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-10">
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              More products from the studio will be added here as they ship — this page is built
              to grow.
            </p>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
