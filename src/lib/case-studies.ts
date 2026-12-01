// Case studies — structured as development records, not marketing essays.
// Everything below describes work that actually shipped; every project links
// to its live deployment. Version and download data for Aiserie Tracks is
// imported from releases.ts (fetched from the GitHub Releases API at build
// time) — never hardcode a version here.

import { LATEST_RELEASE, RELEASE_COUNT, formatReleaseDate } from "@/lib/releases";

export type CaseStudySection = {
  heading: string;
  paragraphs: string[];
};

export type CaseStudy = {
  slug: string;
  projectId: string;
  kind: string;
  title: string;
  tagline: string;

  // 1 — Project introduction
  introduction: string;
  // 2 — Objective
  objective: string;
  // 3 — Challenge
  challenge: CaseStudySection;
  // 4 — Our approach
  approach: CaseStudySection;
  // 5 — Design and development
  designAndDevelopment: { step: string; title: string; body: string }[];
  // 6 — Important features
  features: string[];
  // 7 — Technical implementation
  technicalImplementation: CaseStudySection;
  tech: string[];
  // 8 — Final result
  finalResult: string[];
  // 9 — Project screenshots
  screenshots: { src: string; alt: string; caption: string; phone?: boolean }[];
  // 10 — Live project link
  links: { label: string; href: string; external?: boolean }[];

  meta: {
    status: string;
    release: string;
    platforms: string;
  };
  accent: "mint" | "silver" | "mono";
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "aiserie-tracks",
    projectId: "aiserie-app",
    kind: "Personal finance app · Android APK · iOS PWA · Web",
    title: "Aiserie Tracks",
    tagline: "A personal finance tracker that keeps your money — and your data — to yourself.",

    introduction:
      "Aiserie Tracks is a Viztech Studios product: a personal finance tracker that runs as a signed Android app, an installable iPhone PWA and a web app, all from one React Native codebase. It logs income and expenses across 22 official bank and e-wallet tiles, reads receipts on-device, and answers one question every day: how much is safe to spend? No account, no cloud, no trackers — all data stays on the device.",

    objective:
      "Build a money tracker for the way the Philippines actually pays — GCash for rides, Maya for online orders, a bank account for salary, plus cash nobody counts — without demanding an account, a subscription or a cloud sync. It had to ship outside the app stores, so updates reach testers the same day they're cut.",

    challenge: {
      heading: "The challenge",
      paragraphs: [
        "Personal money in the Philippines lives in fragments. Most tracking tools either demand an account and cloud sync, hide the useful features behind a subscription, or stop at 'record an expense' without ever answering the only question that matters — can I afford this today?",
        "There was also a distribution problem. Shipping through app stores means review delays, developer fees and a gate between every update and the testers who asked for it. For a small studio shipping fast, that gate was the slowest part of the loop.",
      ],
    },

    approach: {
      heading: "Our approach",
      paragraphs: [
        "Offline-first with on-device storage: no account, no cloud, no trackers. Twenty-two official brand tiles — GCash, Maya, Coins.ph, GrabPay, ShopeePay, BPI, BDO, Metrobank and more — fill in their own logo, name and colour; you just type the balance. Purchase detection reads an amount and direction straight from pasted e-wallet or bank SMS text. Receipt scanning uses on-device ML Kit OCR, so a photo of a receipt becomes a grocery entry without anything being uploaded.",
        "On top of the ledger sits a finance advisor: safe-to-spend per day, month-end projections and savings rate. A privacy shield hides balances the moment you leave the app, and an optional PIN lock — stored as a salted, key-stretched hash with escalating lockout — guards the gate.",
        "Distribution went around the store gate entirely: every tagged release compiles to a signed APK published on GitHub Releases, while an installable PWA covers iPhone and desktop from the product's own site. Both channels cost ₱0 per release.",
      ],
    },

    designAndDevelopment: [
      {
        step: "01",
        title: "Scope",
        body: "v1 was cut to the bone: a ledger, wallets, categories and offline storage. Reports, OCR and the advisor waited for later versions rather than delaying the first shipped build.",
      },
      {
        step: "02",
        title: "Interface",
        body: "A token-first visual system: type scale, frosted-glass panes over a jungle-night canvas, aurora orbs and a light mode one tap away. Every screen existed as a clickable concept before it existed as code.",
      },
      {
        step: "03",
        title: "Build",
        body: "Typed TypeScript throughout. The finance engine's math — safe-to-spend, projections, rate calculations — runs behind 48 dependency-free test assertions. GitHub Actions does the compile-and-sign work on every release.",
      },
      {
        step: "04",
        title: "Ship and iterate",
        body: "Nineteen tagged releases shipped in November 2026, six of them v4.x. Each was driven by what testers reported on real devices — the fastest possible fix-to-hand loop, with no store review in between.",
      },
      {
        step: "05",
        title: "Improvements across releases",
        body: "v4.0.0 fixed a crash when adding a balance (two animation drivers on one view) and added the privacy shield. v4.2.0 fixed the startup crash from a shared animated value moved to native. v4.3.0 rebuilt the canvas to match the product mockups. v4.4.0 re-cut all 22 brand tiles to one uniform squircle and calmed the motion. v4.5.0 fixed the bottom rail vanishing behind the screens layer on Android's new architecture, and redrew the icon as the Ledger A.",
      },
    ],

    features: [
      "22 official bank and e-wallet tiles with real brand marks",
      "Safe-to-spend daily advisor with month-end projections",
      "On-device receipt OCR (ML Kit) — nothing uploaded",
      "SMS purchase detection pasted straight into a transaction",
      "Privacy shield and optional PIN lock with lockout",
      "Backup and restore, CSV/PDF reports, recurring transactions, budget alerts and goals",
    ],

    technicalImplementation: {
      heading: "Technical implementation",
      paragraphs: [
        "One Expo SDK 58 / React Native codebase targets three platforms. Android ships as a signed APK compiled by GitHub Actions on every tag; iOS and desktop get the same app as an installable PWA from the product's own site. Data lives in AsyncStorage on the device; the PIN is stored as a salted, key-stretched hash with escalating lockout; backups are local files the user owns.",
        `The current stable release is ${LATEST_RELEASE.tag} (“${LATEST_RELEASE.title}”), published ${formatReleaseDate(LATEST_RELEASE.date)} — ${RELEASE_COUNT} releases to date, all public. The version and download links on this site are read from the GitHub Releases API at every deploy, so they stay correct by construction.`,
      ],
    },
    tech: ["Expo SDK 58", "React Native", "TypeScript", "ML Kit OCR", "AsyncStorage", "EAS Build", "GitHub Actions"],

    finalResult: [
      "Aiserie Tracks is in production on Android, iOS and web, with every release public and every download resolving to an exact tagged build. The v4.5.0 release repaired the last of the tester-reported interface bugs and finished the launch sequence on every platform — the bottom tab rail now carries an explicit z-index, the icon is the Ledger A monogram wired into every launcher layer including Android 13+ themed icons, and the PWA paints a theme-aware splash instead of a bare background.",
      "The next release is already being shaped by tester feedback, the same way every one before it was.",
    ],

    screenshots: [
      {
        src: "/screenshots/aiserie-app-home.jpg",
        alt: "Aiserie Tracks home screen showing safe to spend, total balance, savings rate and recent transactions",
        caption: "Home — safe-to-spend, total balance and the daily advisor",
        phone: true,
      },
      {
        src: "/screenshots/aiserie-app-wallets.jpg",
        alt: "Aiserie Tracks wallets screen with an official GCash card, month chips and expense, income and transfer actions",
        caption: "Wallets — official brand tiles, balances and transfers",
        phone: true,
      },
      {
        src: "/screenshots/aiserie-app-reports.jpg",
        alt: "Aiserie Tracks insights screen with monthly in, out and kept figures, safe to spend per day and a day-by-day calendar",
        caption: "Insights — monthly breakdowns and the day-by-day calendar",
        phone: true,
      },
    ],

    links: [
      { label: `Download ${LATEST_RELEASE.tag} APK`, href: LATEST_RELEASE.htmlUrl, external: true },
      { label: "Official website", href: "https://v1sionbusiness.github.io/aiserie-tracks-site/", external: true },
      { label: "GitHub repository", href: "https://github.com/ViztechStudios/aiserie-tracks", external: true },
      { label: "Install the PWA", href: "https://viztechstudios.github.io/aiserie-tracks/", external: true },
    ],

    meta: {
      status: "Live on Android, iOS and web",
      release: `${LATEST_RELEASE.tag} — ${formatReleaseDate(LATEST_RELEASE.date)}`,
      platforms: "Android · iOS (PWA) · Web",
    },
    accent: "mint",
  },

  {
    slug: "aiserie-tracks-site",
    projectId: "aiserie-site",
    kind: "Marketing website · Product tour",
    title: "Aiserie Tracks — Website",
    tagline: "The showroom that turns store-less distribution into a one-click download.",

    introduction:
      "Because Aiserie Tracks ships outside the app stores, its website is its store listing. This single-page product tour has one job: explain the app in one scroll, convince on privacy, and put a signed APK one click away — while costing nothing to run.",

    objective:
      "Turn a link shared in a group chat into an installed app: a page that loads fast on mobile data, shows the jungle-green identity faithfully, and ends at a download that never dead-ends. It also had to be nearly free to operate and simple enough that a non-developer could update the copy.",

    challenge: {
      heading: "The challenge",
      paragraphs: [
        "Without an app-store listing, every first impression happens on a web page. Visitors arrive from links shared in group chats, mostly on phones and mobile data. The download button is the product — if it dead-ends, everything before it was wasted.",
        "The budget for running it was effectively zero, and a future hosting move had to be survivable without rework.",
      ],
    },

    approach: {
      heading: "Our approach",
      paragraphs: [
        "Plain HTML, CSS and JavaScript — zero dependencies, zero build step. Sections follow the visitor's decision path exactly: what the app is, the feature list, the 22-wallet catalogue, install guides for Android and iPhone, and a FAQ.",
        "The download button is pinned to a tagged GitHub release, so the link always resolves to the exact APK file — it cannot rot when hosting changes. The visual language borrows the app's own tokens: deep green canvas, translucent panes, soft scroll reveals. The result reads as the same product on both sides of the install.",
      ],
    },

    designAndDevelopment: [
      {
        step: "01",
        title: "Copy first",
        body: "The page was written before it was styled: one scroll, one argument per section, ending at the download. Features were lifted from what the app actually does — nothing aspirational.",
      },
      {
        step: "02",
        title: "Visual system",
        body: "The app's tokens translated to CSS custom properties: jungle palette, panes, type scale. A phone mockup mirrors the real interface.",
      },
      {
        step: "03",
        title: "Build",
        body: "Hand-rolled responsive CSS and scroll-triggered reveals — no framework, so the whole site ships as a handful of static files that still build in ten years with nothing but a browser.",
      },
      {
        step: "04",
        title: "Deploy",
        body: "First served from Docker and nginx on a rented cloud host; later moved to free static hosting to keep costs permanently at zero. The move took minutes precisely because there was no build step to replicate.",
      },
      {
        step: "05",
        title: "Staying current",
        body: `The download links and version badge are pinned to the latest tagged release — currently ${LATEST_RELEASE.tag} — and re-pinned on every app release, so the page never serves an outdated build.`,
      },
    ],

    features: [
      "One-scroll product tour written copy-first",
      "Wallet catalogue showing all 22 real brand tiles",
      "Step-by-step install guides for Android and iPhone",
      "Download button pinned to a tagged GitHub release",
      "Mobile-responsive layout with scroll reveals, zero dependencies",
    ],

    technicalImplementation: {
      heading: "Technical implementation",
      paragraphs: [
        "Hand-written HTML, CSS and JavaScript served as plain static files. No build step means no dependencies to audit, no framework to upgrade and no pipeline to keep green. The APK link resolves directly to the release asset on GitHub Releases.",
        `Serving the current ${LATEST_RELEASE.tag} release at ₱0 monthly hosting cost. The repository is public, so every change — including the version bumps — is visible in its history.`,
      ],
    },
    tech: ["HTML", "CSS", "JavaScript", "Static hosting", "Docker + nginx (early hosting)"],

    finalResult: [
      "The site is live at v1sionbusiness.github.io/aiserie-tracks-site, carrying the current release and the full feature tour — glassmorphism, the wallet catalogue, purchase detection, receipt scanning, the advisor and the privacy tools.",
      "As the app's distribution channel it has done its job: testers reach the APK in one click from a group-chat link, on mobile data, with no store in between.",
    ],

    screenshots: [
      {
        src: "/screenshots/aiserie-site-hero.jpg",
        alt: "Aiserie Tracks website hero with the headline Track every peso, privately and a phone mockup",
        caption: "Hero — one scroll from pitch to download",
      },
      {
        src: "/screenshots/aiserie-site-detail.jpg",
        alt: "Aiserie Tracks website features section listing glassmorphism, 22 wallet tiles, purchase detection, receipt scanning, finance advisor and things-to-do",
        caption: "Feature tour — six reasons, no filler",
      },
    ],

    links: [
      { label: "Visit the live site", href: "https://v1sionbusiness.github.io/aiserie-tracks-site/", external: true },
      { label: "GitHub repository", href: "https://github.com/v1sionbusiness/aiserie-tracks-site", external: true },
    ],

    meta: {
      status: "Live",
      release: `Serves the ${LATEST_RELEASE.tag} release`,
      platforms: "Web (mobile-first)",
    },
    accent: "silver",
  },

  {
    slug: "indulge-playas-club",
    projectId: "ipc",
    kind: "E-commerce website · Brand storefront",
    title: "Indulge Playas Club",
    tagline: "A monochrome streetwear storefront built to survive drop day.",

    introduction:
      "Indulge Playas Club is a Manila-born clothing label with a stark black-and-white identity. Viztech designed and built the storefront that sells its numbered small-batch drops: QR checkout with manual verification, membership tiers from ROOKIE to VIP, and location-based shipping rates.",

    objective:
      "Sell numbered small-batch drops the way Manila actually pays — QR codes scanned from e-wallet and bank apps, payments verified by a human — while the site feels like the clothing: loud typography, strict monochrome, nothing decorative. And it has to absorb a burst of traffic on drop night without a heavy commerce stack behind it.",

    challenge: {
      heading: "The challenge",
      paragraphs: [
        "IPC releases clothing in small, numbered batches that sell out fast. A drop is not a catalogue, it is an event — the storefront has to absorb a burst of traffic, present each piece like a lookbook page, and take payments the way customers actually pay: QR codes and e-wallets, often verified by a person on the other end rather than an API.",
        "The label also did not want to dissolve into a marketplace or a template store. Template storefronts arrive pre-decorated — gradients, badges, upsell banners — and stripping one back to monochrome is harder than building clean. So we built clean: hand-written HTML, CSS and JavaScript, no commerce platform underneath.",
        "The payment requirement ruled out conventional gateway integrations: for a small label, gateway fees shave the margin on every drop, and many customers already trust scanning a QR and confirming with a human.",
      ],
    },

    approach: {
      heading: "Our approach",
      paragraphs: [
        "Design the drop-day path first — browse, cart, QR payment, manual verification, order confirmation — then layer tiered memberships and zone shipping on top. Drop pages lead with oversized type and product photography: 'FRESH OFF THE RUN', numbered pieces, zero colour.",
        "Checkout runs through IPC Pay: the store generates a per-order QR code in the browser with a JavaScript QR library, the customer pays from any e-wallet or bank app, and the IPC team verifies and marks the order paid. Around that sit accounts with membership tiers from ROOKIE to HOMIE to OG to VIP, carts and order history, and shipping rates that resolve by location: a flat rate for Metro Manila, zone-based rates elsewhere in the country.",
      ],
    },

    designAndDevelopment: [
      {
        step: "01",
        title: "Brand immersion",
        body: "Type, spacing and photography rules came from the label's identity: strict black and white, heavy uppercase display type, product photos doing the talking.",
      },
      {
        step: "02",
        title: "Commerce flows",
        body: "The drop-day path was designed end to end first — browse, cart, QR payment, manual verification, confirmation — then tiers and zone shipping were layered on.",
      },
      {
        step: "03",
        title: "Build",
        body: "Lightweight hand-written frontend with QR generation in the browser, account flows, and shipping logic that switches between Metro Manila flat rates and provincial zones.",
      },
      {
        step: "04",
        title: "Ship",
        body: "Deployed on Render and opened for live drops. The storefront keeps running through release bursts without a heavy commerce stack behind it.",
      },
    ],

    features: [
      "Numbered drop pages led by oversized type and photography",
      "IPC Pay: per-order QR generation with manual payment verification",
      "Accounts with ROOKIE → HOMIE → OG → VIP membership tiers",
      "Location-based shipping: Metro Manila flat rate, provincial zones",
      "Carts and order history built for drop-day bursts",
    ],

    technicalImplementation: {
      heading: "Technical implementation",
      paragraphs: [
        "Hand-built HTML, CSS and JavaScript served from Render. QR codes are generated per order in the browser with qrcode.min.js — no payment gateway, no gateway fees. Payment verification is a human step by design: the team confirms each order manually before it is marked paid, which matches how small Manila labels already operate.",
        "Product presentation is drop-oriented: each release lands as a numbered set under 'FRESH OFF THE RUN'. Membership tiers and zone-based shipping resolve at checkout from the customer's location.",
      ],
    },
    tech: ["HTML/CSS/JS", "QR code generation (qrcode.min.js)", "Accounts & sessions", "Render"],

    finalResult: [
      "The store is live at indulgeplayasclub.onrender.com, running real drops: numbered pieces, the IPC Pay QR checkout with manual verification, the membership tiers, and location-based shipping rates.",
      "It is proof that a storefront does not need a commerce platform to sell — it needs a brand worth wearing and a checkout that matches how customers already pay. Both carried into how Viztech scopes client e-commerce work.",
    ],

    screenshots: [
      {
        src: "/screenshots/ipc-hero.jpg",
        alt: "Indulge Playas Club storefront hero in black and white with oversized INDULGE PLAYAS CLUB typography and a model photo",
        caption: "Hero — the label's monochrome identity, front and center",
      },
      {
        src: "/screenshots/ipc-products.jpg",
        alt: "Indulge Playas Club Fresh Off The Run section showing two black hoodie and crewneck products on white background",
        caption: "Fresh off the run — numbered pieces from the latest drop",
      },
    ],

    links: [{ label: "Visit the live store", href: "https://indulgeplayasclub.onrender.com/", external: true }],

    meta: {
      status: "Live on Render",
      release: "Serving live drops",
      platforms: "Web (mobile-first)",
    },
    accent: "mono",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function getAdjacentCaseStudy(slug: string): CaseStudy {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
}
