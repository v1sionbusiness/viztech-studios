// The six-stage development process shown on the /process/ page.

export type ProcessStage = {
  step: string;
  title: string;
  summary: string;
  body: string;
  whatHappens: string[];
  whatYouGet: string[];
  duration: string;
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Discovery",
    summary: "Understanding the client's idea, requirements, objectives and expectations.",
    body: "Every project starts with a structured conversation — the inquiry form, a call, or both. We pin down what problem the product solves, who it serves, what exists today, and what “done” looks like. The output is a written brief you can correct before a single hour is billed.",
    whatHappens: [
      "We read your inquiry and reply with questions, not a quote",
      "A short scoping call if the project needs one",
      "Existing accounts, code, designs or data are inventoried",
      "Risks and unknowns are written down, not discovered later",
    ],
    whatYouGet: [
      "A written project brief: goals, audience and success criteria",
      "A first estimate of scope, timeline and price range",
    ],
    duration: "1–3 days",
  },
  {
    step: "02",
    title: "Planning & Design",
    summary: "Preparing the structure, project scope, wireframes, interface concepts and technical direction.",
    body: "Before code: structure. Sitemap and screens for websites, flows and states for apps, wireframes before colour. Interface concepts are reviewed against the brief, and the technical direction — stack, hosting, data, integrations — is decided in writing. Changes are cheapest here, so this stage gets the patience.",
    whatHappens: [
      "Scope agreement: what ships in v1 and what waits",
      "Wireframes and user flows for every key screen",
      "Interface concepts in the real brand palette",
      "Technical direction: stack, hosting, data and integrations",
    ],
    whatYouGet: [
      "Clickable prototype or layout concepts to approve",
      "A fixed, written quotation based on the agreed scope",
    ],
    duration: "3–10 days",
  },
  {
    step: "03",
    title: "Development",
    summary: "Building the actual website, application or digital product.",
    body: "Typed code, automated tests on the core logic, and a build pipeline from the first week — not the last. Milestones are demoed as they ship: you see the real product running on a real device or URL at regular checkpoints, never a slide about progress.",
    whatHappens: [
      "Component-based, typed implementation of the agreed scope",
      "Automated tests guarding the money-critical logic",
      "Milestone demos on real devices and real URLs",
      "Progress updates whenever a milestone lands",
    ],
    whatYouGet: [
      "Working software at every milestone, on your screen",
      "A staging URL or installable build you can poke at",
    ],
    duration: "1–8 weeks depending on scope",
  },
  {
    step: "04",
    title: "Testing & Refinement",
    summary: "Testing functionality, resolving issues, improving performance and refining the experience.",
    body: "The build is tested across devices, screen sizes and browsers, with accessibility basics (contrast, focus, keyboard navigation, labels) checked and performance measured against real numbers. Everything found gets fixed, then retested — and refinements from actual usage are folded in before launch.",
    whatHappens: [
      "Functional testing across devices, browsers and breakpoints",
      "Accessibility pass: contrast, focus, labels, keyboard paths",
      "Performance pass: load times, image sizes, unnecessary weight",
      "Content and copy review against the brief",
    ],
    whatYouGet: [
      "A launch candidate approved on your own devices",
      "A short test report: what was checked and what was fixed",
    ],
    duration: "2–7 days",
  },
  {
    step: "05",
    title: "Launch",
    summary: "Deploying the completed project and preparing the necessary handover.",
    body: "Deployment to production — your domain, your accounts, your ownership. SSL, redirects, metadata and analytics readiness are verified, and the handover is written down: how the site is updated, how an app release is cut, where everything lives.",
    whatHappens: [
      "Production deployment on your own domain and accounts",
      "SSL, canonical URLs, sitemap and social cards verified",
      "A written handover: how to update and how to ship the next release",
      "Final walkthrough of everything delivered",
    ],
    whatYouGet: [
      "The live product, on infrastructure you own",
      "Repository, design files and pipelines transferred to you",
    ],
    duration: "1–3 days",
  },
  {
    step: "06",
    title: "Support & Maintenance",
    summary: "Providing agreed post-launch assistance, fixes and improvements.",
    body: "Every delivery includes 30 days of free fixes. After that, you choose what fits: a small monthly retainer for updates and monitoring, or per-request work when something needs doing. Real users find real edge cases — the studio stays reachable after launch, by agreement and in writing.",
    whatHappens: [
      "30 days of free fixes after delivery, on every project",
      "Optional retainer for updates, monitoring and small features",
      "Per-request work when something specific needs attention",
    ],
    whatYouGet: [
      "Predictable post-launch support, agreed in writing",
      "A partner who already knows the codebase",
    ],
    duration: "Ongoing, as agreed",
  },
];
