// Pricing content — honest starting prices, clearly labelled as indicative.
// The three starting prices (₱15,000 / ₱40,000 / ₱80,000) must stay consistent
// everywhere they appear: homepage, services page, pricing page, wizard.

export const PRICING_NOTE =
  "The prices below are indicative starting points for typical builds — not fixed quotations. Final pricing depends on project scope, complexity, features and integrations. Every project gets a fixed, written quote after scoping, and that quote is the number you pay.";

export type PricingTier = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  turnaround: string;
  blurb: string;
  includes: string[];
  notIncluded: string[];
  featured: boolean;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "websites",
    name: "Website Development",
    price: "₱15,000",
    priceNote: "starting at · indicative",
    turnaround: "1–3 weeks typical",
    blurb:
      "Business sites, portfolios, landing pages, e-commerce storefronts and custom web applications — fast, findable and yours.",
    includes: [
      "A business, portfolio or landing-page build in the agreed scope",
      "Mobile-first responsive design across every breakpoint",
      "SEO basics: titles, descriptions, semantic markup, sitemap",
      "Open Graph social cards and a custom 404",
      "Contact and inquiry flows wired from day one",
      "Deployment to your own domain with SSL",
      "30 days of free fixes after delivery",
    ],
    notIncluded: [
      "Advanced e-commerce logic beyond the agreed storefront scope",
      "Content writing and photography (supplied by you, or quoted separately)",
      "Paid third-party services (billed to you at cost if needed)",
    ],
    featured: false,
  },
  {
    id: "applications",
    name: "Application Development",
    price: "₱40,000",
    priceNote: "starting at · indicative",
    turnaround: "4–10 weeks typical",
    blurb:
      "Android apps, PWAs, personal productivity and financial tracking tools, and custom mobile solutions — shipped as signed builds, not mockups.",
    includes: [
      "An Android application from discovery to a signed APK",
      "An installable PWA build for iPhone and desktop",
      "Offline-first data that stays on the device",
      "App icon, splash and store-ready screenshots",
      "Automated tests on the core logic",
      "A release pipeline with tagged builds and notes",
      "30 days of post-launch fixes included",
    ],
    notIncluded: [
      "Google Play / App Store publishing fees and store review management",
      "Backend infrastructure and servers, unless scoped separately",
      "Third-party API or service costs, billed at cost",
    ],
    featured: true,
  },
  {
    id: "design",
    name: "UI/UX Design",
    price: "₱80,000",
    priceNote: "starting at · indicative",
    turnaround: "2–6 weeks typical",
    blurb:
      "Interfaces with a system behind them — from single screens to a full design language your developers can build on.",
    includes: [
      "Interface design for websites and mobile applications",
      "Wireframes and user flows before high-fidelity work",
      "Interactive prototypes to validate before build",
      "A design system: tokens, components, states, documentation",
      "Dark mode and accessibility built in by default",
      "Developer-ready handoff straight into code",
    ],
    notIncluded: [
      "Full application or website implementation (quoted separately)",
      "Brand identity from scratch: logo, palette, naming (scope it separately)",
      "Usability testing with recruited participants",
    ],
    featured: false,
  },
];

export const ADDITIONAL_SERVICES = [
  {
    title: "Maintenance retainer",
    body: "After the 30-day free-fix window: a small monthly retainer for updates, dependency upgrades and small improvements — or per-request work when something needs doing.",
  },
  {
    title: "Project takeover & rescue",
    body: "Take over an existing repository, rescue a half-built app or complete a stalled design system. Starts with a short audit so you know exactly what you are inheriting.",
  },
  {
    title: "Additional features",
    body: "Features beyond the agreed v1 scope are quoted as written change orders — you approve the price before the work starts, never after.",
  },
  {
    title: "Third-party costs",
    body: "Domains, paid APIs, store registrations and premium infrastructure are billed to you directly at cost — no markup, no hidden fees.",
  },
];

export const PRICING_FAQS = [
  {
    q: "Are the prices on this site final?",
    a: "No. The prices you see are starting points for typical builds, not guaranteed fixed quotations. Final pricing depends on project complexity, features, integrations and your requirements. We scope the work first, then hand you a fixed quote in writing — and that quote is the number you pay.",
  },
  {
    q: "Why is UI/UX design priced higher than development?",
    a: "Design engagements at this level deliver a full system — flows, prototypes, tokens, components and documentation — not a set of pictures. The starting price reflects complete interface systems work; a smaller, focused design task quotes much lower. Scope decides the number, not the page.",
  },
  {
    q: "What changes the final price of a project?",
    a: "Complexity and scope: the number of pages or screens, custom features, integrations (payments, APIs, accounts), content volume, and how much design exploration the project needs. The inquiry form captures all of it, and the quote you receive reflects only what you asked for.",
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
