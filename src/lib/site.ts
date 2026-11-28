export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
  { label: "FAQ", href: "#faq" },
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
  accent: "mint" | "slate" | "mono";
};

export const PROJECTS: Project[] = [
  {
    id: "aiserie-app",
    index: "01",
    kind: "Android APK · iOS PWA · Web",
    title: "Aiserie Tracks",
    blurb:
      "A personal finance tracker that ships as a signed Android APK, an installable iPhone PWA and a web app. Jungle-green glassmorphism, 22 bank and e-wallet tiles, on-device receipt OCR, a privacy shield and a PIN lock — all data stays on the device.",
    stack: ["Expo SDK 58", "React Native", "TypeScript", "ML Kit OCR", "AsyncStorage"],
    facts: [
      "v4.5.0 shipped as a signed APK release",
      "48 dependency-free test assertions",
      "Zero-cost distribution: GitHub Releases + Pages",
    ],
    links: [
      {
        label: "Get the APK — v4.5.0",
        href: "https://github.com/ViztechStudios/aiserie-tracks/releases/tag/v4.5.0",
        external: true,
      },
      { label: "GitHub repo", href: "https://github.com/ViztechStudios/aiserie-tracks", external: true },
    ],
    accent: "mint",
  },
  {
    id: "aiserie-site",
    index: "02",
    kind: "Marketing website · Landing page",
    title: "Aiserie Tracks — Site",
    blurb:
      "The showroom for the app: a single-page product tour with the feature list, wallet catalogue, install guides and a one-click APK download pinned to a tagged release. Plain HTML, CSS and JavaScript — no build step, no dependencies, fully static.",
    stack: ["Vanilla HTML/CSS/JS", "GitHub Pages", "Docker + nginx", "Render"],
    facts: [
      "Zero dependencies, zero build step",
      "Download button pinned to a tagged APK release",
      "Scroll reveals and a responsive glass layout",
    ],
    links: [
      { label: "Live site", href: "https://v1sionbusiness.github.io/aiserie-tracks-site/", external: true },
      { label: "GitHub repo", href: "https://github.com/v1sionbusiness/aiserie-tracks-site", external: true },
    ],
    accent: "slate",
  },
  {
    id: "ipc",
    index: "03",
    kind: "E-commerce website · Brand storefront",
    title: "Indulge Playas Club",
    blurb:
      "A storefront for a Manila-born streetwear label: numbered small-batch drops, a QR checkout (IPC Pay) with manual verification, membership tiers from ROOKIE to VIP, and location-based shipping rates. Black-and-white, minimal, built to sell out fast.",
    stack: ["Storefront", "QR payments", "Accounts & tiers", "Shipping zones"],
    facts: [
      "IPC Pay QR checkout with manual verification",
      "ROOKIE → HOMIE → OG → VIP membership tiers",
      "Metro Manila flat rate, zone rates elsewhere",
    ],
    links: [{ label: "Live store", href: "https://indulgeplayasclub.onrender.com/", external: true }],
    accent: "mono",
  },
];

export const PACKAGES = [
  {
    id: "sites",
    name: "Landing & Business Sites",
    price: "from ₱15,000",
    turnaround: "1–2 weeks",
    blurb: "For brands that need to look sharp, load fast and be found on Google.",
    includes: [
      "Single-page or multi-page marketing site",
      "Mobile-first responsive design",
      "Contact section wired to your inbox",
      "Deployed to your own domain with SSL",
      "SEO basics, analytics and a custom 404",
    ],
    featured: false,
  },
  {
    id: "apps-web",
    name: "Storefronts & Web Apps",
    price: "from ₱40,000",
    turnaround: "3–6 weeks",
    blurb: "For selling online or running real business workflows, not just showing them.",
    includes: [
      "Products, cart and checkout flows",
      "Payments — QR flows like IPC Pay or gateways",
      "Accounts, memberships and an admin panel",
      "Shipping rules and order management",
      "Handover training so you can run it yourself",
    ],
    featured: true,
  },
  {
    id: "apk",
    name: "Android App (MVP)",
    price: "from ₱80,000",
    turnaround: "6–10 weeks",
    blurb: "A signed APK in your users' hands — not a mockup in a folder.",
    includes: [
      "Discovery, design and a clickable prototype",
      "Expo / React Native app with offline-first data",
      "Signed APK releases and an update pipeline",
      "PWA build so iPhone users can install too",
      "30 days of post-launch fixes included",
    ],
    featured: false,
  },
];

export const FAQS = [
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
    a: "Same day, usually within a few hours. Email us with what you want to build, who it's for and your timeline — you get back a scope, a timeline and a fixed price, not a sales pitch.",
  },
];

export const SERVICES = [
  {
    icon: "Smartphone",
    eyebrow: "Android, first",
    title: "APK Development",
    body: "Native-feeling Android apps built with Expo, React Native and TypeScript — compiled, signed and published as installable APKs. No Play Console gate between your build and your users.",
    points: [
      "Signed APK releases and Play-ready AABs",
      "On-device OCR, camera and secure storage",
      "Offline-first data with backup and restore",
      "PWA parity so iPhone users install from Safari",
    ],
    tags: ["Expo", "React Native", "EAS", "GitHub Actions"],
  },
  {
    icon: "Globe",
    eyebrow: "Fast by default",
    title: "Website Creation",
    body: "Marketing sites, storefronts and web apps that load in a blink and read well to search engines. Static where possible, server-rendered where it pays off.",
    points: [
      "Next.js, static builds and headless layouts",
      "Payments, accounts and membership flows",
      "SEO, accessibility and Core Web Vitals",
      "Deploy pipelines to Pages, Render or your own host",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "Docker"],
  },
  {
    icon: "PenTool",
    eyebrow: "Systems, not screens",
    title: "UI Design",
    body: "Interfaces with a system behind them: type scales, colour tokens, motion rules and a component library that survives the next sprint instead of being redrawn.",
    points: [
      "Design tokens and reusable components",
      "Interaction and motion design that stays calm",
      "Dark mode and high-contrast by default",
      "Brand asset pipelines, icons to splash screens",
    ],
    tags: ["Figma", "Design tokens", "Motion", "Framer Motion"],
  },
] as const;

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

export const STUDIO = {
  name: "Viztech Studios",
  github: "https://github.com/ViztechStudios",
  email: "ancel@viztechstudios.online",
  headline: "Small studio. Full stack. Shipped.",
  stats: [
    { value: "3", label: "core disciplines — APK, web, UI" },
    { value: "2", label: "apps live on Android, iOS and web" },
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
