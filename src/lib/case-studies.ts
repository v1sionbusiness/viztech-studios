import { LATEST_RELEASE, formatReleaseDate } from "@/lib/releases";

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
  intro: string;
  objective: string;
  features: string[];
  role: string;
  status: string;
  release: string;
  challenge: CaseStudySection;
  solution: CaseStudySection;
  process: { step: string; title: string; body: string }[];
  tech: string[];
  implementation: { heading: string; paragraphs: string[] };
  screenshots: { src: string; alt: string; caption: string; phone?: boolean }[];
  links: { label: string; href: string; external?: boolean }[];
  accent: "mint" | "slate" | "mono";
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "aiserie-tracks",
    projectId: "aiserie-app",
    kind: "Android APK · iOS PWA · Web",
    title: "Aiserie Tracks",
    tagline: "A personal finance tracker that keeps your money — and your data — to yourself.",
    intro:
      "Aiserie Tracks is Viztech Studios' own product: a jungle-green personal finance tracker that runs as a signed Android app, an installable iPhone PWA and a web app — all from one React Native codebase. It logs income and expenses across 22 official bank and e-wallet tiles, reads receipts on-device, and answers one question every day: how much is safe to spend?",
    role: "Design + development + release engineering — built and maintained by Viztech Studios",
    objective:
      "Give Filipinos a private, offline-first money tracker that answers 'can I afford this today?' — designed and shipped outside the app stores at zero distribution cost.",
    features: [
      "22 official bank and e-wallet tiles with real brand marks",
      "Safe-to-spend daily advisor with month-end projections",
      "On-device receipt OCR (ML Kit) — nothing uploaded",
      "SMS purchase detection pasted straight into a transaction",
      "Privacy shield and optional PIN lock with lockout",
      "Backup and restore, CSV/PDF reports, recurring transactions, budget alerts and goals",
    ],
    status: "Live on Android, iOS and web",
    release: `${LATEST_RELEASE.tag} — ${formatReleaseDate(LATEST_RELEASE.date)}`,
    challenge: {
      heading: "The challenge",
      paragraphs: [
        "Personal money in the Philippines lives in fragments: GCash for rides and groceries, Maya for online orders, a BPI or BDO account for salary, coins.ph for crypto, plus cash that nobody counts. Most tracking tools either demand an account and cloud sync, hide the good features behind a subscription, or stop at \"record an expense\" without ever answering the only question that matters — can I afford this today?",
        "There was also a distribution problem. Shipping through app stores means review delays, developer fees and a gate between every update and the testers who asked for it. For a small studio shipping fast, that gate was the slowest part of the loop.",
      ],
    },
    solution: {
      heading: "The solution",
      paragraphs: [
        "An offline-first Expo app with on-device storage: no account, no cloud, no trackers. Twenty-two official brand tiles (GCash, Maya, Coins.ph, GrabPay, ShopeePay, BPI, BDO, Metrobank and more) fill in their own logo, name and colour — you just type the balance. Purchase detection reads an amount and direction straight from pasted e-wallet or bank SMS text, and receipt scanning uses on-device ML Kit OCR so a photo of a receipt becomes a grocery entry without anything being uploaded.",
        "On top of the ledger sits a finance advisor: safe-to-spend per day, month-end projections and savings rate. A privacy shield hides balances the moment you leave the app, and an optional PIN lock — stored as a salted, key-stretched hash with escalating lockout — guards the gate. The whole thing is dressed in frosted-glass panes on a deep-pine canvas, with two companions who wave from the lock screen and empty states.",
        "Distribution went around the store gate entirely: every tagged release compiles to a signed APK published on GitHub Releases, while an installable PWA covers iPhone and desktop from GitHub Pages. Both channels cost ₱0 per release.",
      ],
    },
    process: [
      {
        step: "01",
        title: "Scope",
        body: "v1 was cut to the bone: a ledger, wallets, categories and offline storage. Reports, OCR and the advisor waited for later versions rather than delaying the first shipped build.",
      },
      {
        step: "02",
        title: "Design",
        body: "A token-first visual system: type scale, frosted-glass panes, aurora orbs and a jungle-night palette by default with light mint one tap away. Every screen existed as a clickable concept before it existed as code.",
      },
      {
        step: "03",
        title: "Build",
        body: "Typed TypeScript throughout, with 48 dependency-free test assertions guarding the finance engine's math — safe-to-spend, projections and rate calculations — plus GitHub Actions doing the compile-and-sign work on every release.",
      },
      {
        step: "04",
        title: "Ship & iterate",
        body: "Six tagged v4 releases shipped in November 2026 (v4.0.0 through v4.5.0) — nineteen releases total that month, each driven by what testers reported on real devices — the fastest possible fix-to-hand loop with no store review in between.",
      },
    ],
    tech: ["Expo SDK 58", "React Native", "TypeScript", "ML Kit OCR", "AsyncStorage", "EAS Build", "GitHub Actions"],
    implementation: {
      heading: "Where it stands today",
      paragraphs: [
        "v4.5.0 shipped on November 28, 2026 as a repair-and-craft release: the bottom tab rail now carries an explicit z-index so Android's new-architecture screen layer can never paint over it again — fixing the \"buttons below are missing but still clickable\" bug — and the app icon was redrawn as the Ledger A, a single geometric monogram wired into every launcher layer including Android 13+ themed icons.",
        `The current stable release is ${LATEST_RELEASE.tag} (“${LATEST_RELEASE.title}”), published ${formatReleaseDate(LATEST_RELEASE.date)} — the version shown across this site is read from the GitHub Releases API at every deploy, so it stays correct by construction.`,
        "The launch sequence was rebuilt in the same pass: a transparent glyph on the jungle canvas for the native splash, a loop-free boot curtain roughly 15% shorter than before, and an inline theme-aware splash so the PWA never opens on a bare background. The next release is already being shaped by tester feedback, the same way every one before it was.",
      ],
    },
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
    accent: "mint",
  },
  {
    slug: "aiserie-tracks-site",
    projectId: "aiserie-site",
    kind: "Marketing website · Product tour",
    title: "Aiserie Tracks — Website",
    tagline: "The showroom that turns store-less distribution into a one-click download.",
    intro:
      "Because Aiserie Tracks ships outside the app stores, its website is its store listing. This single-page product tour has one job: explain the app in one scroll, convince on privacy, and put a signed APK one click away — while costing nothing to run.",
    role: "Design + development + deployment — built by Viztech Studios",
    objective:
      "Turn store-less distribution into a one-click download: a single-scroll product tour that explains the app, convinces on privacy and ends at a working APK link — at zero hosting cost.",
    features: [
      "One-scroll product tour written copy-first",
      "Wallet catalogue showing all 22 real brand tiles",
      "Step-by-step install guides for Android and iPhone",
      "Download button pinned to a tagged GitHub release",
      "Scroll reveals and a phone mockup, zero dependencies",
    ],
    status: "Live on GitHub Pages",
    release: `Serves the ${LATEST_RELEASE.tag} release`,
    challenge: {
      heading: "The challenge",
      paragraphs: [
        "Without an app-store listing, every first impression has to happen on a web page. Visitors arrive from links shared in group chats, mostly on phones and mobile data. The page had to load fast, explain what the app does and who it is for, show the jungle-green identity faithfully, and end with a download that never dead-ends.",
        "It also had to be nearly free to operate and simple enough that a non-developer could update copy without touching a build pipeline.",
      ],
    },
    solution: {
      heading: "The solution",
      paragraphs: [
        "A hand-written single page — plain HTML, CSS and JavaScript with zero dependencies and zero build step. The design borrows the app's frosted-glass language: deep green canvas, translucent panes, soft reveals on scroll. Sections walk a visitor through exactly the decision path: what the app is, the feature list, the 22-wallet catalogue, install guides for Android and iPhone, and a FAQ.",
        "The download button is pinned to a tagged GitHub release, so the link always resolves to the exact APK file — it cannot rot when hosting changes. When the hosting itself moved from Docker-and-nginx on Render to GitHub Pages, the site's relative links and pinned release button survived the move untouched, which is precisely why it was built dependency-free.",
      ],
    },
    process: [
      {
        step: "01",
        title: "Copy first",
        body: "The page was written before it was styled: one scroll, one argument per section, ending at the download. Features were lifted from what the app actually does — nothing aspirational.",
      },
      {
        step: "02",
        title: "Visual system",
        body: "The app's tokens translated to CSS custom properties: jungle palette, glass panes, type scale. The result reads as the same product on both sides of the install.",
      },
      {
        step: "03",
        title: "Build",
        body: "Hand-rolled responsive CSS, scroll-triggered reveals, and a phone mockup that mirrors the real interface. No framework means the whole page ships as a handful of static files.",
      },
      {
        step: "04",
        title: "Deploy",
        body: "First served from Docker and nginx on Render; later moved to GitHub Pages to make hosting permanently free. The move took minutes precisely because there was no build step to replicate.",
      },
    ],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages", "Docker + nginx (early hosting)"],
    implementation: {
      heading: "Where it stands today",
      paragraphs: [
        `The site is live at v1sionbusiness.github.io/aiserie-tracks-site, served from GitHub Pages at zero cost. It carries the current ${LATEST_RELEASE.tag} download and the full feature tour — glassmorphism, the wallet catalogue, purchase detection, receipt scanning, the advisor and the privacy tools.`,
        "Because it is plain static files, updates are as cheap as editing text: no dependencies to audit, no framework to upgrade, no pipeline to keep green. That is the point of the zero-build approach — the site will still build in ten years with nothing but a browser.",
      ],
    },
    screenshots: [
      {
        src: "/screenshots/aiserie-site-hero.jpg",
        alt: "Aiserie Tracks website hero section with the headline Track every peso, privately and a phone mockup",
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
    accent: "slate",
  },
  {
    slug: "indulge-playas-club",
    projectId: "ipc",
    kind: "E-commerce website · Brand storefront",
    title: "Indulge Playas Club",
    tagline: "A monochrome streetwear storefront built to survive drop day.",
    intro:
      "Indulge Playas Club is a Manila-born clothing label with a stark black-and-white identity. We designed and built the storefront that sells its numbered small-batch drops: QR checkout with manual verification, membership tiers from ROOKIE to VIP, and location-based shipping rates.",
    role: "Design + development — website and brand experience built by Viztech Studios",
    objective:
      "Sell numbered small-batch drops the way Manila actually pays — QR checkout with human verification, membership tiers and zone-based shipping — without a commerce platform or gateway fees.",
    features: [
      "Numbered drop pages led by oversized type and photography",
      "IPC Pay: per-order QR generation with manual payment verification",
      "Accounts with ROOKIE → HOMIE → OG → VIP membership tiers",
      "Location-based shipping: Metro Manila flat rate, provincial zones",
      "Carts and order history built for drop-day bursts",
    ],
    status: "Live on Render",
    release: "Serving live drops",
    challenge: {
      heading: "The challenge",
      paragraphs: [
        "IPC releases clothing in small, numbered batches that sell out fast — which means the storefront has to absorb a burst of traffic on drop day, present each piece like a lookbook page, and take payments the way Manila actually pays: QR codes and e-wallets, often verified by a human on the other end rather than an API.",
        "The label also did not want to dissolve into a marketplace or a template store. The site had to feel like the clothing — loud typography, strict monochrome, nothing decorative — while quietly running real commerce: accounts, tiers, carts and shipping.",
      ],
    },
    solution: {
      heading: "The solution",
      paragraphs: [
        "A hand-built storefront in HTML, CSS and JavaScript, served from Render. Drop pages lead with oversized type and product photography — \"FRESH OFF THE RUN\", numbered pieces, zero colour — so the brand stays unmistakably IPC from first pixel to receipt.",
        "Checkout runs through IPC Pay: the store generates a per-order QR code with a JavaScript QR library, the customer pays from any e-wallet or bank app, and the team verifies the payment manually before marking the order paid — a flow that matches how small Manila labels actually operate, with no gateway fees taking a cut. Accounts carry membership tiers from ROOKIE up to VIP, and shipping rates resolve by location: a flat rate for Metro Manila, zone-based rates elsewhere in the country.",
      ],
    },
    process: [
      {
        step: "01",
        title: "Brand immersion",
        body: "Type, spacing and photography rules came straight from the label's identity: strict black and white, heavy uppercase display type, product photos doing the talking.",
      },
      {
        step: "02",
        title: "Commerce flows",
        body: "The drop-day path was designed end to end first — browse, cart, QR payment, manual verification, order confirmation — then tiered memberships and zone shipping were layered on top.",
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
    tech: ["HTML/CSS/JS", "QR code generation (qrcode.min.js)", "Accounts & sessions", "Render"],
    implementation: {
      heading: "Where it stands today",
      paragraphs: [
        "The store is live at indulgeplayasclub.onrender.com, selling real drops with the full flow working: numbered pieces, IPC Pay QR checkout with manual verification, ROOKIE → HOMIE → OG → VIP tiers, and location-based shipping rates.",
        "It is proof that a storefront does not need a commerce platform to sell — it needs a brand worth wearing and a checkout that matches how customers already pay. Both are things we now bring to client work.",
      ],
    },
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
