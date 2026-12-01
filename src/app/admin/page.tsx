import type { Metadata } from "next";

import { AdminDashboard, type ContentInventoryItem } from "@/components/site/admin-client";
import { CASE_STUDIES } from "@/lib/case-studies";
import { Footer } from "@/components/site/footer";
import { INSIDE_ENTRIES } from "@/lib/inside";
import { JOURNAL_CATEGORIES, POSTS } from "@/lib/journal";
import { Navbar } from "@/components/site/navbar";
import { PRICING_TIERS } from "@/lib/pricing";
import { PRODUCTS } from "@/lib/products";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";

// The admin area is unlisted: no index, no archive, no Open Graph preview.
export const metadata: Metadata = {
  title: "Studio admin — Viztech Studios",
  robots: { index: false, follow: false, nocache: true },
};

// The public pages are file-based (see the Content tab): the counts below are
// computed from the real data files at build time, so they can never go stale.
const contentInventory: ContentInventoryItem[] = [
  {
    label: "portfolio case studies",
    value: CASE_STUDIES.length,
    file: "src/lib/case-studies.ts",
    note: "Overview, objectives, challenges, process, technologies, screenshots, results — one object per case study.",
  },
  {
    label: "portfolio cards",
    value: PROJECTS.length,
    file: "src/lib/projects.ts",
    note: "Cards on /work with stack, facts, product-vs-supporting-site labels and live links.",
  },
  {
    label: "journal articles",
    value: POSTS.length,
    file: "src/lib/journal.ts",
    note: `Across ${JOURNAL_CATEGORIES.length - 1} categories, with search, reading time and related articles.`,
  },
  {
    label: "services (incl. Roblox)",
    value: SERVICES.length,
    file: "src/lib/services.ts",
    note: "One page per service under /services.",
  },
  {
    label: "pricing tiers",
    value: PRICING_TIERS.length,
    file: "src/lib/pricing.ts",
    note: "Plus add-on services and FAQs in the same file.",
  },
  {
    label: "studio products",
    value: PRODUCTS.length,
    file: "src/lib/products.ts",
    note: "The /products catalogue, backed by live GitHub release data.",
  },
  {
    label: "behind-the-scenes entries",
    value: INSIDE_ENTRIES.length,
    file: "src/lib/inside.ts",
    note: "Real workspace and process captures on /studio.",
  },
];

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <AdminDashboard contentInventory={contentInventory} />
      </main>
      <Footer />
    </div>
  );
}
