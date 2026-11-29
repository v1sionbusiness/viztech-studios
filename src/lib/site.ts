export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Process", href: "/#process" },
  { label: "Studio", href: "/#studio" },
  { label: "Journal", href: "/journal/" },
  { label: "FAQ", href: "/#faq" },
] as const;

export type Project = {
  id: string;
  index: string;
  kind: string;
  title: string;
  blurb: string;
  stack: string[];
  facts: string[];
  links: { label: string; href: string; external?: boolean }[];
  caseStudy: string;
  cover: string;
  coverAlt: string;
  accent: "mint" | "slate" | "mono";
};

export const PROJECTS: Project[] = [
  {
    id: "aiserie-app",
    index: "01",
    kind: "Android APK · iOS PWA · Web",
    title: "Aiserie Tracks",
    blurb:
      "A personal finance tracker that ships as a signed Android APK, an installable iPhone PWA and a web app. Jungle-green glassmorphism, 22 bank and e-wallet tiles, on-device receipt OCR, purchase detection, a privacy shield and a PIN lock — all data stays on the device.",
    stack: ["Expo SDK 58", "React Native", "TypeScript", "ML Kit OCR", "AsyncStorage"],
    facts: [
      "v4.5.0 is the latest stable release — a signed APK on GitHub Releases",
      "48 dependency-free test assertions on the finance engine",
      "₱0 distribution cost: GitHub Releases + GitHub Pages",
    ],
    links: [
      {
        label: "Get the APK — v4.5.0",
        href: "https://github.com/ViztechStudios/aiserie-tracks/releases/tag/v4.5.0",
        external: true,
      },
      {
        label: "Official website",
        href: "https://v1sionbusiness.github.io/aiserie-tracks-site/",
        external: true,
      },
      { label: "GitHub repo", href: "https://github.com/ViztechStudios/aiserie-tracks", external: true },
    ],
    caseStudy: "/work/aiserie-tracks/",
    cover: "/screenshots/aiserie-app-wallets.jpg",
    coverAlt:
      "Aiserie Tracks wallets screen showing the GCash wallet card with an official brand tile, monthly total and expense, income and transfer actions",
    accent: "mint",
  },
  {
    id: "aiserie-site",
    index: "02",
    kind: "Marketing website · Product tour",
    title: "Aiserie Tracks — Site",
    blurb:
      "The showroom for the app: a single-page product tour with the feature list, wallet catalogue, install guides and a one-click APK download pinned to a tagged release. Plain HTML, CSS and JavaScript — no build step, no dependencies, fully static.",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    facts: [
      "Zero dependencies, zero build step",
      "Download button pinned to the v4.5.0 APK release",
      "Served free from GitHub Pages with scroll reveals",
    ],
    links: [
      { label: "Live site", href: "https://v1sionbusiness.github.io/aiserie-tracks-site/", external: true },
      { label: "GitHub repo", href: "https://github.com/v1sionbusiness/aiserie-tracks-site", external: true },
    ],
    caseStudy: "/work/aiserie-tracks-site/",
    cover: "/screenshots/aiserie-site-hero.jpg",
    coverAlt:
      "Aiserie Tracks marketing site hero with the headline Track every peso, privately and a phone mockup on a jungle-green background",
    accent: "slate",
  },
  {
    id: "ipc",
    index: "03",
    kind: "E-commerce website · Brand storefront",
    title: "Indulge Playas Club",
    blurb:
      "A storefront for a Manila-born streetwear label: numbered small-batch drops, a QR checkout (IPC Pay) with manual verification, membership tiers from ROOKIE to VIP, and location-based shipping rates. Black-and-white, minimal, built to sell out fast.",
    stack: ["HTML/CSS/JS", "QR code payments", "Accounts & tiers", "Render"],
    facts: [
      "IPC Pay QR checkout with manual verification",
      "ROOKIE → HOMIE → OG → VIP membership tiers",
      "Metro Manila flat rate, zone rates elsewhere",
    ],
    links: [{ label: "Live store", href: "https://indulgeplayasclub.onrender.com/", external: true }],
    caseStudy: "/work/indulge-playas-club/",
    cover: "/screenshots/ipc-hero.jpg",
    coverAlt:
      "Indulge Playas Club storefront hero in black and white with oversized INDULGE PLAYAS CLUB typography and a model photo",
    accent: "mono",
  },
];

export const SERVICES = [
  {
    icon: "Globe",
    eyebrow: "Fast by default",
    title: "Website Development",
    price: "₱15,000",
    body: "Marketing sites, storefronts and web apps that load in a blink and read well to search engines. Static where possible, server-rendered where it pays off — deployed to your own domain.",
    points: [
      "Business websites",
      "Portfolio websites",
      "Landing pages",
      "E-commerce websites",
      "Custom web applications",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "GitHub Pages"],
  },
  {
    icon: "Smartphone",
    eyebrow: "Android, first",
    title: "Application Development",
    price: "₱40,000",
    body: "Native-feeling Android apps built with Expo, React Native and TypeScript — compiled, signed and published as installable APKs, with a PWA build so iPhone users can install too.",
    points: [
      "Android applications",
      "Personal productivity applications",
      "Financial tracking applications",
      "Custom mobile solutions",
    ],
    tags: ["Expo", "React Native", "EAS", "GitHub Actions"],
  },
  {
    icon: "PenTool",
    eyebrow: "Systems, not screens",
    title: "UI/UX Design",
    price: "₱80,000",
    body: "Interfaces with a system behind them: type scales, colour tokens, motion rules and a component library that survives the next sprint instead of being redrawn.",
    points: [
      "Interface design",
      "Website layouts",
      "Mobile application interfaces",
      "Design systems",
      "Prototypes and interactive concepts",
    ],
    tags: ["Figma", "Design tokens", "Motion", "Accessibility"],
  },
] as const;

export const PACKAGES = [
  {
    id: "websites",
    name: "Website Development",
    price: "₱15,000",
    turnaround: "1–3 weeks typical",
    blurb:
      "Business sites, portfolios, landing pages, e-commerce storefronts and custom web applications — fast, findable and yours.",
    includes: [
      "Business or portfolio website, or a focused landing page",
      "E-commerce storefront or a custom web application",
      "Mobile-first responsive design, deployed to your domain with SSL",
      "SEO basics, analytics-ready, custom 404",
      "Contact and inquiry flows wired up from day one",
    ],
    featured: false,
  },
  {
    id: "apps",
    name: "Application Development",
    price: "₱40,000",
    turnaround: "4–10 weeks typical",
    blurb:
      "Android apps, personal productivity and financial tracking tools, and custom mobile solutions — shipped as signed builds, not mockups.",
    includes: [
      "Android application from discovery to signed APK",
      "Personal productivity or financial tracking features",
      "Installable PWA build so iPhone users get the same app",
      "Offline-first data that stays on the device",
      "30 days of post-launch fixes included",
    ],
    featured: true,
  },
  {
    id: "design",
    name: "UI/UX Design",
    price: "₱80,000",
    turnaround: "2–6 weeks typical",
    blurb:
      "Interfaces with a system behind them — from single screens to a full design language your developers can build on.",
    includes: [
      "Interface design for websites and mobile applications",
      "Design systems: tokens, components, documentation",
      "Prototypes and interactive concepts to validate before build",
      "Dark mode and accessibility built in by default",
      "Developer-ready handoff straight into code",
    ],
    featured: false,
  },
];

export const FAQS = [
  {
    q: "Are the prices on this site final?",
    a: "No. The prices you see are starting points for typical builds, not guaranteed fixed quotations. Final pricing depends on project complexity, features, integrations and your requirements. We scope the work first, then hand you a fixed quote in writing — and that quote is the number you pay.",
  },
  {
    q: "Who owns the code and designs?",
    a: "You do. On final payment the repository, design files and build pipelines are transferred to your own GitHub account. No lock-in, no license fees, no hostage repos.",
  },
  {
    q: "How do payments work?",
    a: "50% to reserve a build slot, 50% on delivery. Longer projects are split into milestones, so you only ever pay for work that has already shipped and been demoed to you.",
  },
  {
    q: "What will hosting cost me every month?",
    a: "Usually nothing. We build on free infrastructure by default — GitHub Pages for sites, on-device storage for apps — the same setup running Aiserie Tracks and this site at ₱0/month. Paid extras (your domain, premium payment gateways) are billed directly to you at cost.",
  },
  {
    q: "Do you maintain things after launch?",
    a: "Every project includes 30 days of free fixes after delivery. After that you choose: a small monthly retainer for updates and monitoring, or per-request work — we stay reachable either way.",
  },
  {
    q: "Can you finish or fix an existing project?",
    a: "Yes. We can take over an existing repository, rescue a half-built app, complete a design system, or implement directly from your designer's Figma file. We start with a short audit so you know exactly what you're inheriting.",
  },
  {
    q: "How fast do you reply, and how do we start?",
    a: "Same day, usually within a few hours. Send the inquiry form or an email with what you want to build, who it's for and your timeline — you get back a scope, a timeline and a fixed price, not a sales pitch.",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Scope",
    body: "A short call and a written brief: what ships in v1, what waits, and what it costs. No discovery theatre — just the smallest thing that solves the problem.",
  },
  {
    step: "02",
    title: "Design",
    body: "Tokens, type and screens in a clickable prototype. You see the interface before a single build step runs, so changes are cheap.",
  },
  {
    step: "03",
    title: "Build",
    body: "Typed code, automated tests and a build pipeline from day one. APKs come out signed; sites come out with a deploy already wired.",
  },
  {
    step: "04",
    title: "Ship & support",
    body: "Release, monitor, then iterate. Update nudges, crash recovery and backup paths are part of the build, not an afterthought.",
  },
] as const;

export const TRUST = {
  proof: [
    {
      name: "Aiserie Tracks — Android, iOS & web",
      detail: "v4.5.0 signed APK on GitHub Releases, installable PWA, product website",
      href: "https://github.com/ViztechStudios/aiserie-tracks/releases/tag/v4.5.0",
      status: "Live",
    },
    {
      name: "Aiserie Tracks website",
      detail: "Product tour and APK download, served from GitHub Pages",
      href: "https://v1sionbusiness.github.io/aiserie-tracks-site/",
      status: "Live",
    },
    {
      name: "Indulge Playas Club storefront",
      detail: "QR checkout, membership tiers and zone shipping, live on Render",
      href: "https://indulgeplayasclub.onrender.com/",
      status: "Live",
    },
  ],
  commitments: [
    {
      title: "Fixed quote, in writing",
      body: "We scope first, then quote. The number we agree on is the number you pay — the prices on this site are starting points, not estimates that quietly grow.",
    },
    {
      title: "30 days of fixes included",
      body: "Every delivery includes 30 days of free fixes. After that you choose a small monthly retainer or per-request work — we stay reachable either way.",
    },
    {
      title: "You own everything",
      body: "On final payment the repository, design files and build pipelines move to your own GitHub account. No lock-in, no license fees.",
    },
    {
      title: "₱0 hosting by default",
      body: "We build on free infrastructure first — GitHub Pages, on-device storage — the same setup running our own products today. Paid extras are billed at cost.",
    },
  ],
} as const;

export const STUDIO = {
  name: "Viztech Studios",
  github: "https://github.com/ViztechStudios",
  email: "ancel@viztechstudios.online",
  headline: "Small studio. Full stack. Shipped.",
  stats: [
    { value: "3", label: "core disciplines — APK, web, UI" },
    { value: "3", label: "products live — app, site, storefront" },
    { value: "48", label: "test assertions on the finance engine" },
    { value: "₱0", label: "distribution cost per release" },
  ],
  principles: [
    {
      title: "Ship, then polish",
      body: "A signed build in a user's hand beats a perfect mockup in a folder. We cut v1 to the bone, release it, and let real usage drive v1.1.",
    },
    {
      title: "Privacy is a feature",
      body: "On-device storage, no accounts, no trackers. It is cheaper to build, easier to trust and simpler to maintain than a cloud backend nobody asked for.",
    },
    {
      title: "Small team, direct line",
      body: "You talk to the people writing the code. No account managers, no handovers — the person who scopes your build is the one who ships it.",
    },
    {
      title: "Design that survives contact",
      body: "Every screen sits on tokens and components, so a rebrand is a palette swap rather than a rewrite.",
    },
  ],
} as const;
