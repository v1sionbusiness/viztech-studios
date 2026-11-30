// Client portal — live capability set, status and honest security notes.
//
// The portal is LIVE in access-code mode: invited clients sign in with a
// personal Access ID + access code, and their project data — encrypted with
// AES-256-GCM — opens only in their browser. A companion backend with real
// per-client accounts is included in backend/portal-api; when deployed, the
// login upgrades to account mode automatically. Nothing here is simulated.

export const PORTAL_CLIENT_FEATURES = [
  {
    title: "Secure client login",
    body: "Each client gets a personal Access ID and a long, random access code — issued by invitation, never shared between clients.",
  },
  {
    title: "Project dashboard",
    body: "One page per project: current status, what has shipped and what is next.",
  },
  {
    title: "Progress & milestones",
    body: "Milestones and checkpoints visible as they are reached — the same progress the studio tracks internally.",
  },
  {
    title: "Deliverables & file access",
    body: "Builds, staging links, design files and documents, dated and linked in one place.",
  },
  {
    title: "Design previews",
    body: "Links to interactive previews of interfaces and layouts before they are approved for build.",
  },
  {
    title: "Revision requests",
    body: "Notes attached to a specific deliverable with a written response from the studio — not a chat log.",
  },
  {
    title: "Project announcements",
    body: "Launch dates, maintenance windows and release notes posted to the client's page.",
  },
  {
    title: "Invoices & payment status",
    body: "Milestone invoices, dates and payment status, per project. Records only — payments are settled directly.",
  },
  {
    title: "Project history",
    body: "Everything delivered, in order, from kickoff to final handover.",
  },
] as const;

export const PORTAL_ADMIN_FEATURES = [
  {
    title: "Project management",
    body: "Create projects, define milestones and post progress updates that the client sees on the next visit.",
  },
  {
    title: "Client-scoped access",
    body: "Each client only ever sees their own page — data files are encrypted separately, per client, with their own key.",
  },
] as const;

export const PORTAL_STATUS = {
  state: "Live — access by invitation",
  summary:
    "Active clients sign in with a personal Access ID and access code, sent by email when work begins. Behind that login: live project status, milestones, deliverables, announcements and invoices — one private page per client.",
  howAccessWorks: [
    "When a project starts, the studio creates your client page and emails you two things: an Access ID (it looks like VZ-4KP9QA) and an access code (a long, random group of letters and digits).",
    "Enter both on this page. Your project data is stored encrypted — it only opens in your browser, after your code is verified. The site itself never receives or stores your code.",
    "Lose the code, or want access revoked? Email the studio — a code can be re-issued or retired in one step.",
  ],
  security: [
    {
      title: "Encrypted at rest, end to end",
      body: "Each client's page is encrypted with AES-256-GCM before it is ever published. The key is derived from the client's access code with PBKDF2 (310,000 iterations) — it is never written to this site, this repository, or any server log.",
    },
    {
      title: "Opened only in your browser",
      body: "Decryption happens locally, on the client's device, after the correct code is entered. A wrong code simply cannot open the file — there is no 'deny' button to hack around.",
    },
    {
      title: "Invite-only, revocable",
      body: "No public sign-up exists. Access IDs are issued per client; retiring access is a one-step re-issue. Codes are long and random — 100+ bits — making guessing them computationally hopeless.",
    },
    {
      title: "No tracking on this site",
      body: "The portal runs on the same dependency-light static site as everything else here: no analytics, no third-party scripts, no cookies. The session lives in the page's memory and ends when you close the tab.",
    },
  ],
  accountMode: {
    title: "A full account backend is included",
    body: "The studio also runs a small backend (a Node API on Render backed by MongoDB Atlas, in backend/render-api) that upgrades the portal to per-client accounts with server-side sessions. When that backend is connected, the login on this page switches to account mode automatically — same data, real authenticated sessions. Until then, access-code mode is not a mock: it is the working portal.",
  },
} as const;
