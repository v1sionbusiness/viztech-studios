// Service catalogue — three disciplines, honestly priced.
// Starting prices are INDICATIVE. Final quotations depend on scope, complexity
// and requirements; every page that shows a price must make that clear.

export type Service = {
  slug: "websites" | "applications" | "design";
  icon: "Globe" | "Smartphone" | "PenTool";
  eyebrow: string;
  title: string;
  shortTitle: string;
  price: string;
  priceNote: string;
  turnaround: string;
  summary: string;
  description: string;
  deliverables: string[];
  suitable: string[];
  process: { step: string; body: string }[];
  points: string[];
  tags: string[];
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
    summary:
      "Marketing sites, storefronts and web apps that load in a blink and read well to search engines. Static where possible, server-rendered where it pays off — deployed to your own domain.",
    description:
      "Websites engineered for speed, findability and maintenance: mobile-first responsive layouts, semantic markup, proper metadata and Open Graph tags, a custom 404, and deployment wired to your own domain with SSL. Static-first by default — the same architecture that runs this site and every Viztech product at ₱0/month hosting.",
    deliverables: [
      "A production website deployed to your own domain with SSL",
      "Mobile-first responsive design across phone, tablet and desktop",
      "Semantic HTML, per-page titles and descriptions, Open Graph social cards",
      "Custom 404 page, favicon and app icons",
      "Contact and inquiry flows wired up from day one",
      "A repository you own, with the deployment pipeline documented",
    ],
    suitable: [
      "Business websites",
      "Landing pages",
      "Corporate websites",
      "Portfolio websites",
      "E-commerce storefronts",
      "Custom web applications",
    ],
    process: [
      { step: "Scope", body: "We agree on pages, content and success criteria before any code is written." },
      { step: "Design", body: "Layout and typography concepts in the real brand palette, reviewed before build." },
      { step: "Build", body: "Typed, component-based code with SEO and accessibility built in — not bolted on." },
      { step: "Launch", body: "Domain, SSL, analytics readiness and a walkthrough so you can update content yourself." },
    ],
    points: [
      "Business websites",
      "Landing pages",
      "Corporate & portfolio websites",
      "E-commerce storefronts",
      "Custom web applications",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "GitHub Pages"],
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
    summary:
      "Native-feeling Android apps built with Expo, React Native and TypeScript — compiled, signed and published as installable APKs, with a PWA build so iPhone users can install too.",
    description:
      "Applications shipped as real, installable software — not prototypes. The stack that powers Aiserie Tracks across 19 public releases: one React Native codebase compiled to a signed Android APK, plus an installable PWA for iPhone and desktop. Offline-first storage, automated release builds, and updates that never wait on a store review.",
    deliverables: [
      "An Android application from discovery to a signed, installable APK",
      "An installable PWA build so iPhone and desktop users get the same app",
      "Offline-first data architecture — storage on the device by default",
      "App icon, splash screen and store-ready screenshots",
      "A test suite covering the core logic (the finance engine that runs Aiserie Tracks carries 48 assertions)",
      "A release pipeline: tagged builds, release notes, distribution via GitHub Releases",
      "30 days of post-launch fixes included",
    ],
    suitable: [
      "Android applications",
      "Progressive Web Applications",
      "Personal productivity apps",
      "Financial tracking apps",
      "Custom mobile solutions",
      "Custom software projects",
    ],
    process: [
      { step: "Scope", body: "What ships in v1 and what waits — cut to the smallest thing that solves the problem." },
      { step: "Design", body: "Interface concepts on a token system: type, colour, motion — approved before build." },
      { step: "Build", body: "Typed code, automated tests, and a compile-and-sign pipeline from the first week." },
      { step: "Ship", body: "Tagged releases with notes, testers on real devices, and an update loop measured in days." },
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
    summary:
      "Interfaces with a system behind them: type scales, colour tokens, motion rules and a component library that survives the next sprint instead of being redrawn.",
    description:
      "Interface design done as engineering, not decoration. Every project starts with structure — wireframes, flows and a decision on what each screen must accomplish — and ends with a design system your developers can build on: tokens, components, states and documentation. Dark mode and accessibility are defaults, not add-ons.",
    deliverables: [
      "Interface design for websites and mobile applications",
      "Wireframes and user flows before high-fidelity work begins",
      "Interactive prototypes to validate before anything is built",
      "A design system: tokens, components, states and documentation",
      "Dark mode and accessibility (contrast, focus states, targets) built in",
      "Developer-ready handoff — measurements, specs and assets",
    ],
    suitable: [
      "Interface design",
      "User experience design",
      "Wireframing",
      "Prototyping",
      "Design systems",
      "Product interface improvements",
    ],
    process: [
      { step: "Understand", body: "Users, jobs-to-be-done and the one metric each screen serves." },
      { step: "Structure", body: "Wireframes and flows: content-first layouts before colour enters the room." },
      { step: "System", body: "Tokens, type scale, components and motion rules — designed once, applied everywhere." },
      { step: "Handoff", body: "Prototypes, specs and files your developers can open and build from directly." },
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
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
