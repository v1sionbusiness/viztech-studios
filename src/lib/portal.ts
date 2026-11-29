// Client portal — planned capability set. This is a FUTURE feature.
// Nothing here is live: there is no authentication and no dashboard on this
// site today. This file only describes what is planned, so the site can show
// an honest preview and the team has a written scope to build against.

export const PORTAL_CLIENT_FEATURES = [
  {
    title: "Secure client login",
    body: "Individual credentials per client, with two-factor support — no shared passwords.",
  },
  {
    title: "Project dashboard",
    body: "One place per project: current status, what shipped, what is next.",
  },
  {
    title: "Progress & milestones",
    body: "Milestones and checkpoints visible as they are reached — the same progress shown in update emails, always current.",
  },
  {
    title: "Deliverables & file access",
    body: "Builds, design files, documents and invoices, versioned and downloadable.",
  },
  {
    title: "Design previews",
    body: "Interactive previews of interfaces and layouts before they are approved for build.",
  },
  {
    title: "Revision requests",
    body: "Structured feedback tied to a specific deliverable, with a written response — not a chat log.",
  },
  {
    title: "Project announcements",
    body: "Launch dates, maintenance windows and release notes posted by the studio.",
  },
  {
    title: "Invoices & payment status",
    body: "Milestone invoices, due dates and payment history, per project.",
  },
  {
    title: "Project history",
    body: "Everything delivered, in order, from kickoff to final handover.",
  },
] as const;

export const PORTAL_ADMIN_FEATURES = [
  {
    title: "Project management",
    body: "Create projects, define milestones and post progress updates that clients see instantly.",
  },
  {
    title: "Client-scoped access",
    body: "Clients only ever see their own projects — permissions enforced on the server, not hidden in the UI.",
  },
] as const;

export const PORTAL_STATUS = {
  state: "Planned — not live",
  summary:
    "The client portal is designed but not yet implemented. This page is an honest preview of what is planned — there is no login and no dashboard on this site today. When it ships, active clients will be invited individually.",
  why: [
    "A portal with real project data needs real authentication, a database and server-side access control. This site is a static deployment on GitHub Pages — by design fast, cheap and dependency-free — so the portal will arrive together with proper backend infrastructure, not before it.",
    "The studio does not publish fake dashboards or simulated client data. Private information stays private; when there is nothing real to show, we say so.",
  ],
  architecture: [
    "Authentication: per-client accounts with 2FA, issued by invitation only",
    "Data: a managed database holding projects, milestones, deliverables and invoices",
    "Access control: server-enforced, client-scoped permissions — clients see only their own projects",
    "Separate roles: client accounts and administrator accounts with distinct capabilities",
    "Hosting: separate deployment target from this public site, so static performance never depends on the portal",
  ],
} as const;
