// How Viztech works with clients — eight stages, stated plainly.
// Every stage says what happens, what you get, and what it costs (if anything).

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
    title: "Initial discussion",
    summary: "A first conversation about what you need built.",
    body: "You send the project wizard or an email. We read it and reply with questions, not a quote — what problem does this solve, who uses it, what exists today. If it helps, a short call. Then you decide whether to continue; either way you get a straight answer.",
    whatHappens: [
      "You describe the project in your own words",
      "We ask the questions a scoping actually needs",
      "Existing code, accounts or designs get reviewed if you have them",
    ],
    whatYouGet: [
      "An honest read on fit — including 'not for us' if that's the truth",
      "A first sense of timeline and budget range",
    ],
    duration: "A day or two",
  },
  {
    step: "02",
    title: "Requirements gathering",
    summary: "Everything the build needs, written down and confirmed.",
    body: "The details get pinned: the pages or screens, the features, the data, the integrations, the content. Nothing is assumed — if something is missing it gets named now, while changing it is free.",
    whatHappens: [
      "Features listed and prioritized: what ships in v1, what waits",
      "Content, accounts and third-party needs inventoried",
      "Edge cases and 'what if' questions asked before they become bugs",
    ],
    whatYouGet: [
      "A written requirements list you can correct",
      "A clear picture of what you'll need to provide",
    ],
    duration: "2–5 days",
  },
  {
    step: "03",
    title: "Scope and quotation",
    summary: "A fixed, written quote for exactly the agreed work.",
    body: "The requirements become a scope document with a fixed price. That number is the number you pay. Starting prices on this site (₱15,000 / ₱40,000 / ₱80,000) are where conversations begin — your quote reflects your project, not the category.",
    whatHappens: [
      "Scope written out: features, deliverables, timeline, price",
      "Payment schedule set: 50% to start, 50% on delivery (milestones on longer builds)",
      "Change requests get their own written price — before work starts, never after",
    ],
    whatYouGet: [
      "A fixed quotation in writing",
      "A payment plan with no hidden fees",
    ],
    duration: "1–3 days",
  },
  {
    step: "04",
    title: "Design and approval",
    summary: "Layouts and interfaces you approve before code runs.",
    body: "Structure first: wireframes and flows, then interface designs in real content. You review and approve before implementation begins — changes are cheapest here, so this stage gets patience.",
    whatHappens: [
      "Wireframes for each key screen or page",
      "Interface designs in the real brand palette",
      "A revision round built into the schedule (more available as change orders)",
    ],
    whatYouGet: [
      "Designs you've signed off on",
      "A clear picture of the final product before build costs accrue",
    ],
    duration: "3–10 days",
  },
  {
    step: "05",
    title: "Development",
    summary: "The build, demoed at every milestone.",
    body: "Typed code, automated tests on the core logic, and a pipeline from week one. Milestones are demoed on a real URL or a real device — you watch the product exist instead of reading progress reports.",
    whatHappens: [
      "Implementation of the approved scope, component by component",
      "Milestone demos on staging links or installable builds",
      "Progress updates whenever something lands",
    ],
    whatYouGet: [
      "Working software at every milestone",
      "A staging URL or build you can poke at yourself",
    ],
    duration: "1–8 weeks depending on scope",
  },
  {
    step: "06",
    title: "Testing",
    summary: "Checked across devices, browsers and screen sizes.",
    body: "Functional testing across phone, tablet and desktop browsers. Accessibility basics — contrast, focus, labels, keyboard paths — get a pass. The math-touching logic runs behind automated tests. Everything found gets fixed, then retested.",
    whatHappens: [
      "Functional testing on real devices and viewports",
      "Automated assertions on money- and data-critical logic",
      "Fixes verified, not just made",
    ],
    whatYouGet: [
      "A launch candidate approved on your own devices",
      "A short report of what was checked and what was fixed",
    ],
    duration: "2–7 days",
  },
  {
    step: "07",
    title: "Delivery",
    summary: "Deployed to your accounts, ownership transferred.",
    body: "The project goes live on your own domain and your own accounts. Repository, design files and pipelines transfer to you on final payment — with a written handover so you know how to update it.",
    whatHappens: [
      "Production deployment with SSL, metadata and redirects verified",
      "Repository, design files and pipelines transferred to you",
      "A walkthrough of how everything is updated",
    ],
    whatYouGet: [
      "The live product, on infrastructure you own",
      "Everything needed to run it without us",
    ],
    duration: "1–3 days",
  },
  {
    step: "08",
    title: "Post-launch support",
    summary: "30 days of free fixes, then a plan you choose.",
    body: "Real users find real edge cases, so every delivery includes 30 days of free fixes. After that you choose: a small monthly retainer for updates and monitoring, or per-request work when something needs doing. Nothing auto-renews.",
    whatHappens: [
      "30 days of free fixes on every project",
      "Optional retainer for updates and small features",
      "Per-request work when something specific comes up",
    ],
    whatYouGet: [
      "A partner who already knows the codebase",
      "Support terms agreed in writing, cancelled anytime",
    ],
    duration: "Ongoing, as agreed",
  },
];

/** The transparency block — the business terms stated on the process page. */
export const TRANSPARENCY = [
  {
    title: "Timelines",
    body: "Typical builds: websites 1–3 weeks, applications 4–10 weeks, design engagements 2–6 weeks. The quote you receive carries the real dates for your scope, and feedback delays shift delivery — you'll be told when that happens.",
  },
  {
    title: "Payments",
    body: "50% to reserve a build slot, 50% on delivery. Longer projects split into milestones, so you pay for work that has already been demoed. Third-party costs (domains, APIs, store registrations) are billed to you at cost — no markup.",
  },
  {
    title: "Revisions",
    body: "One revision round is built into the design stage. Additional rounds and scope changes are quoted as written change orders you approve before work starts — never invoiced after the fact.",
  },
  {
    title: "Ownership",
    body: "On final payment the repository, design files, build pipelines and all accounts are yours. No lock-in, no license fees, no hostage repos.",
  },
  {
    title: "Support",
    body: "30 days of free fixes after delivery. After that: a small monthly retainer, or per-request work. Both are written agreements; neither renews automatically.",
  },
  {
    title: "Hosting and third-party costs",
    body: "By default, we build on free infrastructure — free static hosting for sites, on-device storage for apps — the same setup running every Viztech product at ₱0/month. Paid services are only added when you approve them, and are billed to you directly at cost.",
  },
];
