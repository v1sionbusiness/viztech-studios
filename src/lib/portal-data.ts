// Client portal — shared data types and helpers.
// The same PortalData shape is used by both portal modes:
//   • access-code mode — the data ships as an encrypted static file that
//     decrypts in the client's browser (see lib/portal-crypto + scripts/portal-build.mjs)
//   • account mode — the same shape is served by the companion backend
//     (backend/portal-api) after a real server-side login

export type PortalProjectStatus =
  // Delivery phases (V3 data — still valid)
  | "discovery"
  | "planning"
  | "design"
  | "development"
  | "testing"
  | "launch"
  | "support"
  // Business lifecycle (V4.0 — the spec statuses)
  | "inquiry-received"
  | "under-review"
  | "proposal-sent"
  | "approved"
  | "in-development"
  | "client-review"
  | "completed"
  | "archived";

export type PortalMilestoneStatus = "done" | "current" | "next";
export type PortalInvoiceStatus = "draft" | "sent" | "paid";

export type PortalMilestone = {
  title: string;
  status: PortalMilestoneStatus;
  date?: string; // ISO date or free-form ("Week of Nov 24")
  note?: string;
};

export type PortalDeliverable = {
  title: string;
  date?: string;
  url?: string; // external link (staging, file, folder)
  note?: string;
};

export type PortalProject = {
  id: string;
  name: string;
  status: PortalProjectStatus;
  progress?: number; // optional 0-100 override; otherwise derived from milestones
  summary: string;
  stack?: string[];
  updated?: string; // ISO date
  milestones: PortalMilestone[];
  deliverables: PortalDeliverable[];
};

export type PortalAnnouncement = {
  date: string; // ISO date
  title: string;
  body: string;
};

export type PortalInvoice = {
  number: string;
  date: string; // ISO date
  amount: number;
  currency: string; // e.g. "PHP"
  status: PortalInvoiceStatus;
  note?: string;
};

export type PortalHistoryEvent = {
  date: string; // ISO date
  event: string;
};

export type PortalData = {
  id: string;
  client: {
    name: string;
    company?: string;
    email?: string;
  };
  projects: PortalProject[];
  announcements: PortalAnnouncement[];
  invoices: PortalInvoice[];
  history: PortalHistoryEvent[];
};

export const PORTAL_PROJECT_STATUS_LABELS: Record<PortalProjectStatus, string> = {
  // delivery phases
  discovery: "Discovery",
  planning: "Planning",
  design: "Design",
  development: "Development",
  testing: "Testing",
  launch: "Launch",
  support: "Support",
  // business lifecycle
  "inquiry-received": "Inquiry received",
  "under-review": "Under review",
  "proposal-sent": "Proposal sent",
  approved: "Approved",
  "in-development": "In development",
  "client-review": "Under review by client",
  completed: "Completed",
  archived: "Archived",
};

/** Safe label lookup — unknown values render readable instead of "undefined". */
export function portalStatusLabel(status: string): string {
  return (
    PORTAL_PROJECT_STATUS_LABELS[status as PortalProjectStatus] ??
    status.charAt(0).toUpperCase() + status.slice(1).replace(/-/g, " ")
  );
}

export const PORTAL_INVOICE_STATUS_LABELS: Record<PortalInvoiceStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  paid: "Paid",
};

/** Share of milestones already done, 0-100. */
export function milestoneProgress(project: PortalProject): number {
  if (typeof project.progress === "number") return project.progress;
  if (!project.milestones.length) return 0;
  const done = project.milestones.filter((m) => m.status === "done").length;
  return Math.round((done / project.milestones.length) * 100);
}

/** "November 28, 2026" from an ISO date string. */
export function formatPortalDate(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso.length <= 10 ? `${iso}T00:00:00Z` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Format a portal invoice amount, e.g. ₱15,000.00. */
export function formatPortalAmount(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}
