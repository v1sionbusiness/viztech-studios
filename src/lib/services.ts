// Service catalogue — four disciplines, honestly priced.
// Starting prices are INDICATIVE. Final quotations depend on scope, complexity
// and requirements; every page that shows a price must make that clear.

export type Service = {
  slug: "websites" | "applications" | "design" | "roblox";
  icon: "Globe" | "Smartphone" | "PenTool" | "Gamepad2";
  eyebrow: string;
  title: string;
  shortTitle: string;
  price: string;
  priceNote: string;
  turnaround: string;
  whatItIs: string;
  problemsItSolves: string[];
  whatYouReceive: string[];
  howTheEngagementWorks: { step: string; body: string }[];
  whatYouNeedToStart: string[];
  suitable: string[];
  points: string[];
  tags: string[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "websites",
    icon: "Globe",
    eyebrow: "Fast by default",
    title: "Website Development",
    shortTitle: "Websites",
    price: "₱15,000",
    priceNote: "indicative starting price",
    turnaround: "1–3 weeks for typical builds",
    whatItIs:
      "A website engineered for speed and findability: mobile-first responsive layouts, semantic markup, proper titles and descriptions, a custom 404, and deployment to your own domain with SSL. Static-first by default — the same architecture that runs this site at ₱0/month hosting.",
    problemsItSolves: [
      "A business that customers can't find or can't read on a phone",
      "Slow, bloated sites that lose visitors before the page paints",
      "Template sites that look like everyone else's and can't be maintained",
      "No working inquiry or contact flow — leads with nowhere to land",
    ],
    whatYouReceive: [
      "A production website deployed to your own domain with SSL",
      "Mobile-first responsive design across phone, tablet and desktop",
      "Semantic HTML, per-page titles and descriptions, Open Graph social cards",
      "Custom 404 page, favicon and app icons",
      "Contact and inquiry flows wired up from day one",
      "A repository you own, with the deployment pipeline documented",
    ],
    howTheEngagementWorks: [
      { step: "Scope", body: "We agree on pages, content and success criteria before any code is written." },
      { step: "Design", body: "Layout and typography concepts in the real brand palette, reviewed before build." },
      { step: "Build", body: "Typed, component-based code with SEO and accessibility built in — not bolted on." },
      { step: "Launch", body: "Domain, SSL, analytics readiness and a walkthrough so you can update content yourself." },
    ],
    whatYouNeedToStart: [
      "What the site must accomplish, and for whom",
      "Your content: text, images, logo and brand colors (or we scope a basic identity)",
      "A domain — we can register one with you, or use one you already own",
    ],
    suitable: [
      "Business websites",
      "Landing pages",
      "Corporate websites",
      "Portfolio websites",
      "E-commerce storefronts",
      "Custom web applications",
    ],
    points: [
      "Business websites",
      "Landing pages",
      "Corporate & portfolio websites",
      "E-commerce storefronts",
      "Custom web applications",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "GitHub Pages"],
    faqs: [
      {
        q: "What does the ₱15,000 starting price actually cover?",
        a: "It covers a focused marketing or business site of a handful of pages — design, build, SEO fundamentals and deployment to your domain with SSL. Multi-page corporate sites, e-commerce storefronts and custom web applications are quoted separately after scoping, because their scope is genuinely different.",
      },
      {
        q: "Can I update the content myself after launch?",
        a: "Yes. Sites are built so content lives in clearly separated data files, and you get a walkthrough of how to edit and redeploy. If you prefer, small content updates can be done with you on a call.",
      },
      {
        q: "Do I need to buy hosting?",
        a: "Usually no. The default architecture deploys to GitHub Pages (or Cloudflare Pages) at zero monthly cost — the same setup this studio site runs on. Paid hosting is only recommended when a project genuinely needs a server, and you approve it in writing first.",
      },
      {
        q: "How do payments work?",
        a: "A fixed written quote first — the number does not move after signing. Payment is split: a start installment, a midpoint installment for longer builds, and the balance on launch. Terms are stated plainly on the process page before any money moves.",
      },
    ],
  },
  {
    slug: "applications",
    icon: "Smartphone",
    eyebrow: "Android, first",
    title: "Application Development",
    shortTitle: "Applications",
    price: "₱40,000",
    priceNote: "indicative starting price",
    turnaround: "4–10 weeks for typical builds",
    whatItIs:
      "Applications shipped as real, installable software — not prototypes. One React Native codebase compiled to a signed Android APK, plus an installable PWA for iPhone and desktop. Offline-first storage, automated release builds, and updates that don't wait on a store review. The same pipeline that runs Aiserie Tracks across 19 public releases.",
    problemsItSolves: [
      "An idea that needs to run on real phones — today, not after a store review",
      "Tools that demand accounts and cloud sync before they do anything useful",
      "Spreadsheets doing a job an app should be doing",
      "Half-finished projects that need a takeover to finally ship",
    ],
    whatYouReceive: [
      "An Android application from discovery to a signed, installable APK",
      "An installable PWA build so iPhone and desktop users get the same app",
      "Offline-first data architecture — storage on the device by default",
      "App icon, splash screen and store-ready screenshots",
      "A test suite covering the core logic (Aiserie Tracks' finance engine carries 48 assertions)",
      "A release pipeline: tagged builds, release notes, distribution via GitHub Releases",
      "30 days of post-launch fixes included",
    ],
    howTheEngagementWorks: [
      { step: "Scope", body: "What ships in v1 and what waits — cut to the smallest thing that solves the problem." },
      { step: "Design", body: "Interface concepts on a token system: type, colour, motion — approved before build." },
      { step: "Build", body: "Typed code, automated tests, and a compile-and-sign pipeline from the first week." },
      { step: "Ship", body: "Tagged releases with notes, testers on real devices, and an update loop measured in days." },
    ],
    whatYouNeedToStart: [
      "The job the app must do — and who it's for",
      "Any existing accounts, spreadsheets or systems it replaces",
      "Whether iPhone and desktop users matter to you (the PWA build covers them)",
    ],
    suitable: [
      "Android applications",
      "Progressive Web Applications",
      "Personal productivity apps",
      "Financial tracking apps",
      "Custom mobile solutions",
      "Custom software projects",
    ],
    points: [
      "Android applications",
      "Progressive Web Applications",
      "Personal productivity & finance apps",
      "Custom software solutions",
      "Application interfaces",
      "Maintenance and improvements",
    ],
    tags: ["Expo", "React Native", "TypeScript", "EAS Build", "GitHub Actions"],
    faqs: [
      {
        q: "Why Android first — and what about iPhone?",
        a: "Android ships as a signed APK you own and can install directly, with no store review between an update and your testers. iPhone users are covered by an installable PWA from the same codebase — it runs full-screen and installs from Safari, though it is a web app, not a native App Store build. That distinction is stated plainly everywhere it matters.",
      },
      {
        q: "What does the ₱40,000 starting price actually cover?",
        a: "It covers a focused v1 utility app — one core job done properly, with offline storage, an icon and splash set, automated release builds and 30 days of post-launch fixes. Apps with backends, payment flows or heavy integrations are quoted separately after scoping.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The repository is yours, the release pipeline is documented, and nothing about your build is locked to this studio. That is deliberate — it is also how this studio treats its own products.",
      },
      {
        q: "What happens after the 30 included fix days?",
        a: "Ongoing work is optional and quoted per cycle — a release, a feature, a fix batch. There is no forced retainer; support terms are agreed in writing and can be cancelled anytime.",
      },
    ],
  },
  {
    slug: "design",
    icon: "PenTool",
    eyebrow: "Systems, not screens",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    price: "₱80,000",
    priceNote: "indicative starting price",
    turnaround: "2–6 weeks for typical engagements",
    whatItIs:
      "Interface design done as engineering, not decoration: wireframes and flows first, then a design system your developers can build on — tokens, components, states and documentation. Dark mode and accessibility are defaults, not add-ons.",
    problemsItSolves: [
      "Products that are hard to use and nobody can say exactly why",
      "Screens redrawn from scratch every time anything changes",
      "Inconsistent interfaces that erode trust in the product",
      "Designs that look great but developers can't build from",
    ],
    whatYouReceive: [
      "Interface design for websites and mobile applications",
      "Wireframes and user flows before high-fidelity work begins",
      "Interactive prototypes to validate before anything is built",
      "A design system: tokens, components, states and documentation",
      "Dark mode and accessibility (contrast, focus states, targets) built in",
      "Developer-ready handoff — measurements, specs and assets",
    ],
    howTheEngagementWorks: [
      { step: "Understand", body: "Users, jobs-to-be-done and the one metric each screen serves." },
      { step: "Structure", body: "Wireframes and flows: content-first layouts before colour enters the room." },
      { step: "System", body: "Tokens, type scale, components and motion rules — designed once, applied everywhere." },
      { step: "Handoff", body: "Prototypes, specs and files your developers can open and build from directly." },
    ],
    whatYouNeedToStart: [
      "The product or site the design is for (existing or new)",
      "Who uses it and what they're trying to accomplish",
      "Any existing brand guidelines or constraints",
    ],
    suitable: [
      "Interface design",
      "User experience design",
      "Wireframing",
      "Prototyping",
      "Design systems",
      "Product interface improvements",
    ],
    points: [
      "Interface design",
      "User experience design",
      "Wireframing",
      "Prototyping",
      "Design systems",
      "Product interface improvements",
    ],
    tags: ["Figma", "Design tokens", "Motion", "Accessibility"],
    faqs: [
      {
        q: "What does the ₱80,000 starting price actually cover?",
        a: "It covers a full interface engagement for one product: research, wireframes and flows, a design system with tokens and components, interactive prototypes and developer-ready handoff. Single-screen or short engagements are quoted below that after scoping.",
      },
      {
        q: "Do you build the product too, or design only?",
        a: "Both are on offer, and they compose: a design-only engagement ends with a handoff your developers can build from directly; a design-and-build engagement keeps the same team from first wireframe to shipped release.",
      },
      {
        q: "What do I get at handoff?",
        a: "Prototypes, annotated specs, the token and component documentation, and exported assets — enough for a developer to open the files and start building without guessing measurements or states.",
      },
      {
        q: "Can you redesign an existing app or website?",
        a: "Yes — redesigns start from an audit of what exists: what works, what confuses users, what the current implementation can support. The output is a system your next version can adopt incrementally, not a pretty mock that forces a rewrite.",
      },
    ],
  },
  {
    slug: "roblox",
    icon: "Gamepad2",
    eyebrow: "Playable, not pretty-only",
    title: "Roblox Game Development",
    shortTitle: "Roblox Games",
    price: "₱25,000",
    priceNote: "indicative starting price",
    turnaround: "3–8 weeks for typical builds",
    whatItIs:
      "Roblox experiences built with the same engineering discipline as everything else in the studio: Lua scripting on a clean, organized codebase, gameplay systems that are actually balanced, interfaces that read well on a phone, and optimization passes so the game runs smoothly on low-end devices. Updates and maintenance after launch are part of the plan, not an afterthought.",
    problemsItSolves: [
      "A game concept that never made it past free models and scripts duct-taped together",
      "Gameplay systems that break the moment real players interact with them",
      "Interfaces that are unreadable on mobile — where most Roblox players are",
      "Games that lose players because of lag, bugs and abandoned updates",
    ],
    whatYouReceive: [
      "A complete Roblox game or system — scripted in Luau, organized and documented",
      "Gameplay systems and mechanics: economy, progression, combat, round loops, data saving",
      "UI systems and interfaces that stay readable on phones, tablets and desktops",
      "Optimization passes: replication, streaming, memory and frame-time checks",
      "Data saving with safe, tested player-data stores",
      "A handover session so your team can run and update the game",
      "30 days of post-launch fixes included, then optional maintenance cycles",
    ],
    howTheEngagementWorks: [
      { step: "Scope", body: "The game loop, systems and monetization are agreed on paper before any scripting starts." },
      { step: "Prototype", body: "Core mechanics playable early in a private place — balance is tuned with real playtests, not guesses." },
      { step: "Build", body: "Systems, interfaces and content built in organized scripts a future developer can pick up." },
      { step: "Launch", body: "Public release, monitoring, and an update plan — plus 30 days of included fixes." },
    ],
    whatYouNeedToStart: [
      "The game concept — genre, core loop and what makes it fun",
      "A Roblox group (or we start from scratch with you)",
      "Whether you want monetization (game passes, dev products) planned in from day one",
    ],
    suitable: [
      "Roblox game development",
      "Gameplay systems & mechanics",
      "UI systems and interfaces",
      "Lua (Luau) scripting",
      "Game optimization",
      "Updates & maintenance",
    ],
    points: [
      "Roblox game development",
      "Gameplay systems & mechanics",
      "UI systems and interfaces",
      "Lua (Luau) scripting",
      "Game optimization",
      "Updates & maintenance",
    ],
    tags: ["Roblox Studio", "Luau", "Rojo", "DataStores"],
    faqs: [
      {
        q: "What does the ₱25,000 starting price actually cover?",
        a: "It covers a focused game or system build — for example a complete gameplay system, a game revamp of the scripting side, or a compact full game — scoped in writing first. Larger games with many systems are quoted after the scoping call, and you approve the number before any work starts.",
      },
      {
        q: "Who owns the game and the scripts?",
        a: "You do. Scripts are written to be readable and organized, the project is handed over in full (place files and/or a source repository), and nothing is locked to this studio. If you ever move on, another developer can pick it up.",
      },
      {
        q: "Can you take over an existing Roblox game?",
        a: "Yes — takeovers start with an audit of the current build: what the scripts do, what breaks, what is worth keeping. Then the work is scoped from that honest baseline instead of a rewrite you did not need.",
      },
      {
        q: "Do you make the icons, thumbnails and game art too?",
        a: "Interface design is part of the build. Icons, thumbnails and 3D art assets can be arranged with trusted partners or designed in-house depending on scope — said plainly in the quote either way.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
