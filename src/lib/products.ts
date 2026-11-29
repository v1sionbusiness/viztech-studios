// "Built by Viztech" — products developed and maintained by the studio itself.
// This is distinct from the client portfolio: it demonstrates that Viztech
// creates, ships and maintains its own digital products.
//
// Adding a future product = adding one object to PRODUCTS. Version data for
// Aiserie Tracks flows from releases.ts (fetched from the GitHub Releases API
// at build time), so it is always verified and current.

import { LATEST_RELEASE, RELEASES, RELEASE_COUNT, formatReleaseDate } from "@/lib/releases";

export type StudioProduct = {
  id: string;
  name: string;
  kind: string;
  tagline: string;
  description: string;
  identity: string;
  features: { title: string; body: string }[];
  platforms: { name: string; detail: string }[];
  links: { label: string; href: string }[];
  website: string;
  screenshots: { src: string; alt: string; caption: string; phone?: boolean }[];
  status: string;
};

export const PRODUCTS: StudioProduct[] = [
  {
    id: "aiserie-tracks",
    name: "Aiserie Tracks",
    kind: "Personal finance · Android · iOS · Web",
    tagline: "A personal finance tracker that keeps your money — and your data — to yourself.",
    description:
      "Aiserie Tracks is a Viztech Studios product: a jungle-green personal finance tracker that runs as a signed Android app, an installable iPhone PWA and a web app — all from one React Native codebase. It logs income and expenses across 22 official bank and e-wallet tiles, reads receipts on-device, and answers one question every day: how much is safe to spend? No account, no cloud, no trackers — all data stays on the device.",
    identity:
      "One product, one identity: the Ledger A monogram, frosted-glass panes over a jungle-night canvas, and a finance advisor that turns a ledger into a decision.",
    features: [
      {
        title: "22 official wallet tiles",
        body: "GCash, Maya, Coins.ph, GrabPay, ShopeePay, BPI, BDO, Metrobank and more — each tile carries the real brand mark, name and colour. Type the balance; the wallet fills itself in.",
      },
      {
        title: "Safe-to-spend advisor",
        body: "The app computes what is safe to spend today, projects month-end balances and tracks savings rate — the ledger answers a question instead of just recording.",
      },
      {
        title: "On-device receipt OCR",
        body: "Photograph a receipt and ML Kit reads it on the device. A grocery entry appears; nothing is uploaded anywhere.",
      },
      {
        title: "Purchase detection",
        body: "Paste an e-wallet or bank SMS and the amount, direction and merchant are parsed into a transaction automatically.",
      },
      {
        title: "Privacy shield + PIN lock",
        body: "Balances hide behind a branded curtain whenever you leave the app, and an optional PIN lock — stored as a salted, key-stretched hash — guards the gate.",
      },
      {
        title: "Offline-first, forever",
        body: "No accounts, no sync, no cloud. Backup and restore is a local file you own. The app works on a plane, on mobile data or on nothing at all.",
      },
    ],
    platforms: [
      { name: "Android", detail: "Signed APK published on GitHub Releases — install directly, no store required" },
      { name: "iOS", detail: "Installable PWA from the product website — full app on iPhone via Safari" },
      { name: "Web", detail: "Runs in any modern browser; install it as an app from the product website" },
    ],
    links: [
      { label: `Download the APK — ${LATEST_RELEASE.tag}`, href: LATEST_RELEASE.htmlUrl },
      { label: "Install the PWA", href: "https://viztechstudios.github.io/aiserie-tracks/" },
      { label: "Product website", href: "https://v1sionbusiness.github.io/aiserie-tracks-site/" },
      { label: "Source & releases on GitHub", href: "https://github.com/ViztechStudios/aiserie-tracks" },
    ],
    website: "https://v1sionbusiness.github.io/aiserie-tracks-site/",
    screenshots: [
      {
        src: "/screenshots/aiserie-app-home.jpg",
        alt: "Aiserie Tracks home screen showing safe to spend, total balance, savings rate and recent transactions",
        caption: "Home — the daily advisor",
        phone: true,
      },
      {
        src: "/screenshots/aiserie-app-wallets.jpg",
        alt: "Aiserie Tracks wallets screen with the official GCash card and month chips",
        caption: "Wallets — official brand tiles",
        phone: true,
      },
      {
        src: "/screenshots/aiserie-app-reports.jpg",
        alt: "Aiserie Tracks insights screen with monthly figures and a day-by-day calendar",
        caption: "Insights — monthly breakdowns",
        phone: true,
      },
    ],
    status: "In production — actively maintained",
  },
];

/** Current version card data for the flagship product (API-verified). */
export const FLAGSHIP_VERSION = {
  product: "Aiserie Tracks",
  version: LATEST_RELEASE.tag,
  releaseName: LATEST_RELEASE.title,
  date: formatReleaseDate(LATEST_RELEASE.date),
  notes: LATEST_RELEASE.excerpt,
  notesUrl: LATEST_RELEASE.htmlUrl,
  apkName: LATEST_RELEASE.apkName ?? "AiserieTracks.apk",
  apkUrl: LATEST_RELEASE.apkUrl ?? LATEST_RELEASE.htmlUrl,
  totalReleases: RELEASE_COUNT,
};

/** Recent changelog (newest first). */
export const CHANGELOG = RELEASES.slice(0, 8).map((r) => ({
  version: r.tag,
  title: r.title,
  date: formatReleaseDate(r.date),
  url: r.htmlUrl,
  excerpt: r.excerpt,
}));
