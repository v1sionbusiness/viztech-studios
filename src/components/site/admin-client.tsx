"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  FolderKanban,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Library,
  Loader2,
  Lock,
  MessageSquare,
  Plus,
  Trash2,
  Upload,
  Users,
} from "lucide-react";

import { apiDisplayUrl, PORTAL_API_URL, probePortalApi } from "@/lib/portal-config";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Types mirroring the backend responses                               */
/* ------------------------------------------------------------------ */

type Inquiry = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service: string | null;
  description: string;
  features: string | null;
  budget: string | null;
  timeline: string | null;
  ref_links: string | null;
  status: "new" | "read" | "quoted" | "approved" | "archived";
  notes: string | null;
  created_at: string;
  updated_at: string;
};

type ClientRow = {
  id: string;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
};

type ClientDetail = ClientRow & { data: Record<string, unknown> };

type PortalMilestone = { title: string; status: string; date?: string; note?: string };
type PortalDeliverable = { title: string; date?: string; url?: string; note?: string };
type PortalInvoice = {
  number: string;
  date: string;
  amount: number;
  currency: string;
  status: string;
  note?: string;
};
type PortalAnnouncement = { date: string; title: string; body: string };
type PortalHistoryEntry = { date: string; event: string };
type PortalProject = {
  id: string;
  name: string;
  status: string;
  progress?: number;
  summary: string;
  stack?: string[];
  updated?: string;
  milestones: PortalMilestone[];
  deliverables: PortalDeliverable[];
};
type PortalDataDraft = Record<string, unknown> & {
  projects: PortalProject[];
  announcements: PortalAnnouncement[];
  invoices: PortalInvoice[];
  history: PortalHistoryEntry[];
};

type FeedbackRow = {
  id: string;
  client_id: string;
  type: "revision" | "approval" | "question";
  subject: string | null;
  project_id: string | null;
  message: string;
  status: "open" | "acknowledged" | "resolved";
  created_at: string;
  updated_at: string;
  client: { name?: string; email?: string } | null;
};

type DeliverableFile = {
  id: string;
  project_id: string | null;
  title: string;
  filename: string;
  mime: string;
  size: number;
  uploaded_at: string;
  client_id?: string;
};

export type ContentInventoryItem = {
  label: string;
  value: number;
  file: string;
  note: string;
};

type Summary = {
  clients: number;
  inquiries: { total: number; byStatus: Record<string, number> };
  recentInquiries: { id: string; name: string; service: string | null; status: string; created_at: string }[];
  generatedAt: string;
};

const INQUIRY_STATUSES = ["new", "read", "quoted", "approved", "archived"] as const;

const PORTAL_PROJECT_STATUSES = [
  "inquiry-received",
  "under-review",
  "proposal-sent",
  "approved",
  "in-development",
  "client-review",
  "completed",
  "archived",
] as const;
const MILESTONE_STATUSES = ["done", "current", "next"] as const;
const INVOICE_STATUSES = ["draft", "sent", "paid"] as const;
const FEEDBACK_STATUSES = ["open", "acknowledged", "resolved"] as const;
const FEEDBACK_TYPE_LABELS: Record<string, string> = {
  revision: "Revision request",
  approval: "Client approval",
  question: "Question",
};

const TOKEN_KEY = "vz-admin-token";

/* ------------------------------------------------------------------ */
/* Small primitives                                                    */
/* ------------------------------------------------------------------ */

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-3xl border border-border bg-card p-6 sm:p-7", className)}>{children}</div>;
}

function Stat({ label, value, tone }: { label: string; value: number | string; tone?: "mint" | "plain" }) {
  return (
    <div className="rounded-2xl border border-border bg-background/40 p-5">
      <p className={cn("text-3xl font-semibold tracking-tight", tone === "mint" ? "text-mint" : "text-foreground")}>
        {value}
      </p>
      <p className="mt-1.5 text-[12px] leading-snug text-muted-foreground">{label}</p>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone =
    status === "new"
      ? "bg-mint/10 text-mint ring-1 ring-mint/25"
      : status === "archived"
        ? "bg-muted text-muted-foreground"
        : "bg-muted text-foreground/80";
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]", tone)}>
      {status}
    </span>
  );
}

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

/* ------------------------------------------------------------------ */
/* The dashboard                                                       */
/* ------------------------------------------------------------------ */

export function AdminDashboard({
  contentInventory = [],
}: {
  contentInventory?: ContentInventoryItem[];
}) {
  // Runtime probe: the studio API lives on this origin on Render (or wherever
  // NEXT_PUBLIC_PORTAL_API_URL points). null = still checking.
  const [backendOk, setBackendOk] = useState<boolean | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState("admin");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authing, setAuthing] = useState(false);

  const [tab, setTab] = useState<"overview" | "inquiries" | "clients" | "projects" | "feedback" | "content">("overview");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);
  const [clients, setClients] = useState<ClientRow[] | null>(null);
  const [feedback, setFeedback] = useState<FeedbackRow[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Deliverable files uploaded for the selected client
  const [files, setFiles] = useState<DeliverableFile[] | null>(null);
  const [uploadingProject, setUploadingProject] = useState<string | null>(null);
  const [uploadErr, setUploadErr] = useState<string | null>(null);

  // Create-client form
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newData, setNewData] = useState("");
  const [clientMsg, setClientMsg] = useState<string | null>(null);
  const [clientErr, setClientErr] = useState<string | null>(null);

  // Projects tab — structured portal-data editor
  const [projectClientId, setProjectClientId] = useState("");
  const [clientDraft, setClientDraft] = useState<PortalDataDraft | null>(null);
  const [clientSnapshot, setClientSnapshot] = useState<string>("");
  const [clientLoading, setClientLoading] = useState(false);
  const [projectMsg, setProjectMsg] = useState<string | null>(null);
  const [projectErr, setProjectErr] = useState<string | null>(null);

  // Restore a live session from this tab's sessionStorage.
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(TOKEN_KEY);
      if (saved) setToken(saved);
    } catch {
      /* noop */
    }
  }, []);

  // Probe the studio backend once; resolves false fast when it isn't reachable.
  useEffect(() => {
    let alive = true;
    probePortalApi().then(({ ok }) => {
      if (alive) setBackendOk(ok);
    });
    return () => {
      alive = false;
    };
  }, []);

  const authedFetch = useCallback(
    async (path: string, init?: RequestInit) => {
      const res = await fetch(`${PORTAL_API_URL}${path}`, {
        ...init,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(init?.headers ?? {}),
        },
        cache: "no-store",
      });
      if (res.status === 401) {
        setToken(null);
        window.sessionStorage.removeItem(TOKEN_KEY);
        throw new Error("Admin session expired — sign in again.");
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || `Request failed (${res.status}).`);
      }
      return res.json();
    },
    [token],
  );

  const loadAll = useCallback(async () => {
    if (!token) return;
    setBusy(true);
    setLoadError(null);
    try {
      const [s, i, c, f] = await Promise.all([
        authedFetch("/api/admin/summary") as Promise<Summary>,
        authedFetch("/api/admin/inquiries") as Promise<{ inquiries: Inquiry[] }>,
        authedFetch("/api/admin/clients") as Promise<{ clients: ClientRow[] }>,
        authedFetch("/api/admin/feedback") as Promise<{ feedback: FeedbackRow[] }>,
      ]);
      setSummary(s);
      setInquiries(i.inquiries);
      setClients(c.clients);
      setFeedback(f.feedback);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to load dashboard data.");
    } finally {
      setBusy(false);
    }
  }, [authedFetch, token]);

  useEffect(() => {
    if (token && backendOk) void loadAll();
  }, [token, backendOk, loadAll]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setAuthing(true);
    setAuthError(null);
    try {
      const res = await fetch(`${PORTAL_API_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: adminUser.trim() || undefined, password }),
        cache: "no-store",
      });
      const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
      if (!res.ok || !data.token) throw new Error(data.error || "Invalid admin password.");
      setToken(data.token);
      window.sessionStorage.setItem(TOKEN_KEY, data.token);
      setPassword("");
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setAuthing(false);
    }
  }

  function signOut() {
    if (token) {
      void fetch(`${PORTAL_API_URL}/api/auth/logout`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }).catch(() => undefined);
    }
    setToken(null);
    setSummary(null);
    setInquiries(null);
    setClients(null);
    setFeedback(null);
    try {
      window.sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      /* noop */
    }
  }

  async function updateInquiry(id: string, patch: { status?: string; notes?: string }) {
    setBusy(true);
    try {
      await authedFetch(`/api/admin/inquiries/${id}`, {
        method: "PUT",
        body: JSON.stringify(patch),
      });
      setInquiries((list) =>
        list ? list.map((q) => (q.id === id ? ({ ...q, ...patch } as Inquiry) : q)) : list,
      );
      void loadAll();
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteInquiry(id: string) {
    setBusy(true);
    try {
      await authedFetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
      setInquiries((list) => (list ? list.filter((q) => q.id !== id) : list));
      void loadAll();
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusy(false);
    }
  }

  /* ------------- Portal feedback (client revision requests / approvals) ------------- */

  async function updateFeedbackStatus(id: string, status: string) {
    setBusy(true);
    try {
      await authedFetch(`/api/admin/feedback/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      setFeedback((list) => (list ? list.map((f) => (f.id === id ? { ...f, status } as FeedbackRow : f)) : list));
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  }

  /* ------------- Client account actions ------------- */

  async function resetClientPassword(id: string, password: string) {
    setClientMsg(null);
    setClientErr(null);
    setBusy(true);
    try {
      await authedFetch(`/api/admin/clients/${id}`, {
        method: "PUT",
        body: JSON.stringify({ password }),
      });
      setClientMsg(
        `Password reset for ${id} — the client's active sessions were revoked. Send the new password through a secure channel.`,
      );
    } catch (err) {
      setClientErr(err instanceof Error ? err.message : "Password reset failed.");
    } finally {
      setBusy(false);
    }
  }

  async function removeClient(c: ClientRow) {
    const sure = window.confirm(
      `Remove ${c.name} (${c.email}) from the portal? Their sign-in is revoked immediately and their projects, uploaded files and feedback become unreachable. This cannot be undone.`,
    );
    if (!sure) return;
    setClientMsg(null);
    setClientErr(null);
    setBusy(true);
    try {
      await authedFetch(`/api/admin/clients/${c.id}`, { method: "DELETE" });
      setClients((list) => (list ? list.filter((x) => x.id !== c.id) : list));
      setClientMsg(`Client ${c.name} removed.`);
      void loadAll();
    } catch (err) {
      setClientErr(err instanceof Error ? err.message : "Client removal failed.");
    } finally {
      setBusy(false);
    }
  }

  /* ------------- Projects tab — structured portal-data editor ------------- */

  function normalizePortalData(raw: Record<string, unknown>): PortalDataDraft {
    const d = (raw ?? {}) as Partial<PortalDataDraft>;
    return {
      ...raw,
      projects: Array.isArray(d.projects) ? (d.projects as PortalProject[]) : [],
      announcements: Array.isArray(d.announcements) ? (d.announcements as PortalAnnouncement[]) : [],
      invoices: Array.isArray(d.invoices) ? (d.invoices as PortalInvoice[]) : [],
      history: Array.isArray(d.history) ? (d.history as PortalHistoryEntry[]) : [],
    } as PortalDataDraft;
  }

  async function loadClientData(id: string) {
    setProjectClientId(id);
    setClientDraft(null);
    setFiles(null);
    setProjectMsg(null);
    setProjectErr(null);
    setUploadErr(null);
    if (!id) return;
    setClientLoading(true);
    try {
      const [res, fileRes] = await Promise.all([
        authedFetch(`/api/admin/clients/${id}`) as Promise<{ client: ClientDetail }>,
        authedFetch(`/api/admin/clients/${id}/deliverables`).catch(() => ({ deliverables: [] })) as Promise<{ deliverables: DeliverableFile[] }>,
      ]);
      const draft = normalizePortalData(res.client.data ?? {});
      setClientDraft(draft);
      setClientSnapshot(JSON.stringify(draft));
      setFiles(fileRes.deliverables ?? []);
    } catch (err) {
      setProjectErr(err instanceof Error ? err.message : "Failed to load client data.");
    } finally {
      setClientLoading(false);
    }
  }

  const clientDirty = clientDraft !== null && JSON.stringify(clientDraft) !== clientSnapshot;

  function patchProject(pi: number, patch: Partial<PortalProject>) {
    setClientDraft((d) =>
      d ? { ...d, projects: d.projects.map((p, i) => (i === pi ? { ...p, ...patch } : p)) } : d,
    );
  }

  function addProject() {
    setClientDraft((d) => {
      if (!d) return d;
      const n = d.projects.length + 1;
      return {
        ...d,
        projects: [
          ...d.projects,
          {
            id: `p-${Math.random().toString(36).slice(2, 8)}`,
            name: `New project ${n}`,
            status: "inquiry-received",
            summary: "",
            milestones: [],
            deliverables: [],
          },
        ],
      };
    });
  }

  function removeProject(pi: number) {
    setClientDraft((d) => (d ? { ...d, projects: d.projects.filter((_, i) => i !== pi) } : d));
  }

  function patchMilestone(pi: number, mi: number, patch: Partial<PortalMilestone>) {
    setClientDraft((d) =>
      d
        ? {
            ...d,
            projects: d.projects.map((p, i) =>
              i === pi ? { ...p, milestones: p.milestones.map((m, j) => (j === mi ? { ...m, ...patch } : m)) } : p,
            ),
          }
        : d,
    );
  }

  function addMilestone(pi: number) {
    setClientDraft((d) =>
      d
        ? {
            ...d,
            projects: d.projects.map((p, i) =>
              i === pi
                ? { ...p, milestones: [...p.milestones, { title: "New milestone", status: "next", date: "", note: "" }] }
                : p,
            ),
          }
        : d,
    );
  }

  function removeMilestone(pi: number, mi: number) {
    setClientDraft((d) =>
      d
        ? {
            ...d,
            projects: d.projects.map((p, i) =>
              i === pi ? { ...p, milestones: p.milestones.filter((_, j) => j !== mi) } : p,
            ),
          }
        : d,
    );
  }

  function patchDeliverable(pi: number, di: number, patch: Partial<PortalDeliverable>) {
    setClientDraft((d) =>
      d
        ? {
            ...d,
            projects: d.projects.map((p, i) =>
              i === pi ? { ...p, deliverables: p.deliverables.map((x, j) => (j === di ? { ...x, ...patch } : x)) } : p,
            ),
          }
        : d,
    );
  }

  function addDeliverable(pi: number) {
    setClientDraft((d) =>
      d
        ? {
            ...d,
            projects: d.projects.map((p, i) =>
              i === pi
                ? { ...p, deliverables: [...p.deliverables, { title: "New deliverable", date: "", url: "", note: "" }] }
                : p,
            ),
          }
        : d,
    );
  }

  function removeDeliverable(pi: number, di: number) {
    setClientDraft((d) =>
      d
        ? {
            ...d,
            projects: d.projects.map((p, i) =>
              i === pi ? { ...p, deliverables: p.deliverables.filter((_, j) => j !== di) } : p,
            ),
          }
        : d,
    );
  }

  /* ------------- Deliverable file uploads (stored server-side, ≤ 15 MB) ------------- */

  async function uploadDeliverableFile(pi: number, file: File | null) {
    if (!file || !projectClientId || !clientDraft) return;
    setUploadErr(null);
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadErr(`"${file.name}" is over the 15 MB per-file limit. For bigger assets, add a link instead.`);
      return;
    }
    const project = clientDraft.projects[pi];
    if (!project) return;
    setUploadingProject(project.id || `index-${pi}`);
    setBusy(true);
    try {
      const dataB64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
        reader.onerror = () => reject(new Error("Could not read the file."));
        reader.readAsDataURL(file);
      });
      const created = (await authedFetch(`/api/admin/clients/${projectClientId}/deliverables`, {
        method: "POST",
        body: JSON.stringify({
          projectId: project.id,
          title: file.name,
          filename: file.name,
          mime: file.type || "application/octet-stream",
          data: dataB64,
        }),
      })) as { id: string; url: string };
      patchProject(pi, {
        deliverables: [
          ...project.deliverables,
          {
            title: file.name,
            date: new Date().toISOString().slice(0, 10),
            url: created.url,
            note: "Uploaded file — downloads through the client's signed-in portal",
          },
        ],
      });
      const refreshed = (await authedFetch(`/api/admin/clients/${projectClientId}/deliverables`)) as {
        deliverables: DeliverableFile[];
      };
      setFiles(refreshed.deliverables ?? []);
      setProjectMsg(`Uploaded "${file.name}" and added it to the deliverables — remember to Save & publish.`);
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploadingProject(null);
      setBusy(false);
    }
  }

  async function deleteDeliverableFile(id: string) {
    setBusy(true);
    setUploadErr(null);
    try {
      await authedFetch(`/api/admin/deliverables/${id}`, { method: "DELETE" });
      setFiles((list) => (list ? list.filter((f) => f.id !== id) : list));
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusy(false);
    }
  }

  function patchListItem<K extends "announcements" | "invoices" | "history">(
    key: K,
    index: number,
    patch: Partial<PortalDataDraft[K][number]>,
  ) {
    setClientDraft((d) => {
      if (!d) return d;
      const list = d[key] as Record<string, unknown>[];
      return { ...d, [key]: list.map((item, i) => (i === index ? { ...item, ...patch } : item)) } as PortalDataDraft;
    });
  }

  function addListItem(key: "announcements" | "invoices" | "history") {
    setClientDraft((d) => {
      if (!d) return d;
      if (key === "announcements") {
        return { ...d, announcements: [...d.announcements, { date: "", title: "New announcement", body: "" }] };
      }
      if (key === "invoices") {
        return {
          ...d,
          invoices: [
            ...d.invoices,
            { number: `INV-${new Date().getFullYear()}-`, date: "", amount: 0, currency: "PHP", status: "draft", note: "" },
          ],
        };
      }
      return { ...d, history: [...d.history, { date: "", event: "New entry" }] };
    });
  }

  function removeListItem(key: "announcements" | "invoices" | "history", index: number) {
    setClientDraft((d) => {
      if (!d) return d;
      if (key === "announcements") return { ...d, announcements: d.announcements.filter((_, i) => i !== index) };
      if (key === "invoices") return { ...d, invoices: d.invoices.filter((_, i) => i !== index) };
      return { ...d, history: d.history.filter((_, i) => i !== index) };
    });
  }

  async function saveClientData() {
    if (!projectClientId || !clientDraft) return;
    setBusy(true);
    setProjectMsg(null);
    setProjectErr(null);
    try {
      await authedFetch(`/api/admin/clients/${projectClientId}`, {
        method: "PUT",
        body: JSON.stringify({ data: clientDraft }),
      });
      setClientSnapshot(JSON.stringify(clientDraft));
      setProjectMsg("Saved — the client sees this data the next time they open the portal.");
      void loadAll();
    } catch (err) {
      setProjectErr(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function createClient(e: React.FormEvent) {
    e.preventDefault();
    setClientMsg(null);
    setClientErr(null);
    setBusy(true);
    try {
      const body: Record<string, unknown> = {
        email: newEmail.trim(),
        name: newName.trim(),
        password: newPassword,
      };
      if (newData.trim()) {
        body.data = JSON.parse(newData); // PortalData shape — see portal/clients/_sample.json
      }
      const created = (await authedFetch("/api/admin/clients", {
        method: "POST",
        body: JSON.stringify(body),
      })) as { id?: string };
      setClientMsg(
        created.id
          ? `Client created — Access ID ${created.id}. Send the password through a secure channel.`
          : "Client created.",
      );
      setNewEmail("");
      setNewName("");
      setNewPassword("");
      setNewData("");
      void loadAll();
    } catch (err) {
      setClientErr(err instanceof Error ? err.message : "Client creation failed.");
    } finally {
      setBusy(false);
    }
  }

  /* ---------------- Backend unreachable — honest setup panel ---------------- */

  if (backendOk === null) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-border bg-card/60 p-8" aria-busy="true">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <p className="text-sm">Checking the studio backend…</p>
        </div>
      </div>
    );
  }

  if (backendOk === false) {
    return (
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">Studio admin</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Backend not connected.
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          The admin dashboard is real software, but it manages live data — inquiries and client
          accounts — and no studio API answered the health probe at this address, so there is
          nothing to show yet. No demo data is displayed here on purpose: everything this dashboard
          shows comes from the studio&apos;s own backend once it is connected.
        </p>

        <Card className="mt-8">
          <h2 className="text-lg font-semibold tracking-tight">Setup — about ten minutes</h2>
          <ol className="mt-5 space-y-4">
            {[
              {
                step: "Create the MongoDB Atlas database",
                body: "Create a free M0 cluster → Database Access: add a database user → Network Access: allow 0.0.0.0/0 (Render has no fixed outbound IP on the free tier) → copy the connection string mongodb+srv://…",
              },
              {
                step: "Deploy the studio backend",
                body: "Already wired for this Render service: build command `bun install --frozen-lockfile && bun run build` (static export) and start command `bun run start` (the Node API in backend/render-api, health check /api/health). Both live in package.json and render.yaml.",
              },
              {
                step: "Set the environment variables on Render",
                body: "MONGODB_URI (the Atlas connection string), ADMIN_USERNAME (the admin username, default admin), ADMIN_PASSWORD (the studio admin password). Render redeploys automatically.",
              },
              {
                step: "Sign in here",
                body: "Reload this page — /api/health now reports a connected database and the sign-in form appears.",
              },
            ].map((item, i) => (
              <li key={item.step} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint/15 font-mono text-[11px] text-mint">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground/90">{item.step}</p>
                  <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Environment variables used by the backend: <span className="font-mono">MONGODB_URI</span>{" "}
            (secret), <span className="font-mono">ADMIN_USERNAME</span>,{" "}
            <span className="font-mono">ADMIN_PASSWORD</span> (secret),{" "}
            <span className="font-mono">MONGODB_DB</span> (optional, defaults to viztech). Nothing
            sensitive is stored in this frontend.
          </p>
        </Card>

        <Card className="mt-6">
          <h2 className="text-lg font-semibold tracking-tight">What you get once it&apos;s live</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {[
              "Overview: inquiry totals, status breakdown, client count, recent activity",
              "Inquiry management: read briefs, change status, add internal notes, archive",
              "Clients: create portal accounts, issue credentials, reset passwords, revoke access",
              "Server-side authorization on every route — the admin password never touches this page",
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Website content (portfolio, services, pricing, journal) is file-based in the
            repository — <span className="font-mono">src/lib/</span> — and deploys automatically on
            every push. A server-side CMS is not wired in; the data files are the CMS today.
          </p>
        </Card>
      </div>
    );
  }

  /* ---------------- Signed out ---------------- */

  if (!token) {
    return (
      <div className="mx-auto max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">Studio admin</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Sign in.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Server-side authorization via the studio API. Sessions are bearer tokens, stored only
          in this tab and revoked on sign-out.
        </p>
        <form onSubmit={signIn} className="mt-8 space-y-4">
          <div>
            <label htmlFor="admin-user" className="text-sm font-medium text-foreground/90">
              Admin username
            </label>
            <input
              id="admin-user"
              type="text"
              autoComplete="username"
              spellCheck={false}
              value={adminUser}
              onChange={(e) => setAdminUser(e.target.value)}
              className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 font-mono text-sm outline-none transition-colors focus:border-mint/50"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="text-sm font-medium text-foreground/90">
              Admin password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors focus:border-mint/50"
              autoFocus
            />
          </div>
          {authError && (
            <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
              {authError}
            </p>
          )}
          <button
            type="submit"
            disabled={authing || !password}
            className={cn(
              "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5",
              (authing || !password) && "pointer-events-none opacity-60",
            )}
          >
            {authing ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <KeyRound className="h-4 w-4" aria-hidden="true" />}
            {authing ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Connected to <span className="font-mono">{apiDisplayUrl()}</span>.
        </p>
      </div>
    );
  }

  /* ---------------- Signed in ---------------- */

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">Studio admin</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Operations dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          {busy && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" aria-hidden="true" />}
          <button
            type="button"
            onClick={signOut}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold transition-colors hover:bg-accent"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
        {(
          [
            { key: "overview", label: "Overview", icon: LayoutDashboard },
            { key: "inquiries", label: "Inquiries", icon: Inbox },
            { key: "clients", label: "Clients", icon: Users },
            { key: "projects", label: "Projects", icon: FolderKanban },
            { key: "feedback", label: "Feedback", icon: MessageSquare },
            { key: "content", label: "Content", icon: Library },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors",
              tab === key
                ? "border-mint/40 bg-mint/10 text-mint"
                : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {loadError && (
        <p role="alert" className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
          {loadError}
        </p>
      )}

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="inquiries, all time" value={summary ? summary.inquiries.total : "—"} tone="mint" />
            <Stat label="new, awaiting first read" value={summary ? (summary.inquiries.byStatus.new ?? 0) : "—"} />
            <Stat label="quoted or approved" value={summary ? (summary.inquiries.byStatus.quoted ?? 0) + (summary.inquiries.byStatus.approved ?? 0) : "—"} />
            <Stat label="portal clients" value={summary ? summary.clients : "—"} />
          </div>

          <Card>
            <h2 className="text-base font-semibold tracking-tight">Inquiries by status</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {summary ? (
                INQUIRY_STATUSES.map((status) => (
                  <span key={status} className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-3.5 py-1.5 text-xs text-muted-foreground">
                    <StatusPill status={status} />
                    <span className="font-mono text-[11px] text-foreground">{summary.inquiries.byStatus[status] ?? 0}</span>
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">Loading…</span>
              )}
            </div>
          </Card>

          <Card>
            <h2 className="text-base font-semibold tracking-tight">Recent activity</h2>
            {summary && summary.recentInquiries.length > 0 ? (
              <ul className="mt-4 divide-y divide-border">
                {summary.recentInquiries.map((q) => (
                  <li key={q.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground/90">{q.name}</p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {q.id} · {q.service ?? "unspecified service"} · {new Date(q.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <StatusPill status={q.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                No inquiries yet. The first submission through the project wizard will appear here
                with its reference number.
              </p>
            )}
          </Card>
        </div>
      )}

      {/* INQUIRIES */}
      {tab === "inquiries" && (
        <div className="mt-8 space-y-4">
          {inquiries === null ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : inquiries.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border bg-card/60 p-6 text-sm text-muted-foreground">
              No inquiries yet — the queue fills automatically when briefs arrive through the wizard.
            </p>
          ) : (
            inquiries.map((q) => (
              <Card key={q.id} className="!p-0 overflow-hidden">
                <details className="group">
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 p-6 [&::-webkit-details-marker]:hidden">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {q.name}
                        {q.company ? <span className="font-normal text-muted-foreground"> · {q.company}</span> : null}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                        {q.id} · {q.service ?? "unspecified"} · {q.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusPill status={q.status} />
                      <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                    </div>
                  </summary>
                  <div className="border-t border-border p-6">
                    <dl className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Description</dt>
                        <dd className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">{q.description}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Features</dt>
                        <dd className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">{q.features || "—"}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Budget / timeline</dt>
                        <dd className="mt-1.5 text-sm text-foreground/85">{q.budget || "—"} · {q.timeline || "—"}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Reference links</dt>
                        <dd className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">{q.ref_links || "—"}</dd>
                      </div>
                    </dl>
                    <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr]">
                      <label className="text-xs font-medium text-muted-foreground">
                        Status
                        <select
                          value={q.status}
                          onChange={(e) => void updateInquiry(q.id, { status: e.target.value })}
                          className="mt-1.5 block h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                        >
                          {INQUIRY_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="text-xs font-medium text-muted-foreground">
                        Internal notes
                        <textarea
                          rows={2}
                          defaultValue={q.notes ?? ""}
                          onBlur={(e) => {
                            if (e.target.value !== (q.notes ?? "")) {
                              void updateInquiry(q.id, { notes: e.target.value });
                            }
                          }}
                          className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-mint/50"
                          placeholder="Notes only the studio sees"
                        />
                      </label>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <p className="font-mono text-[10px] text-muted-foreground">
                        received {new Date(q.created_at).toLocaleString()}
                      </p>
                      <button
                        type="button"
                        onClick={() => void deleteInquiry(q.id)}
                        className="text-xs font-medium text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline"
                      >
                        Delete inquiry
                      </button>
                    </div>
                  </div>
                </details>
              </Card>
            ))
          )}
        </div>
      )}

      {/* CLIENTS */}
      {tab === "clients" && (
        <div className="mt-8 space-y-6">
          <Card>
            <h2 className="text-base font-semibold tracking-tight">Create a portal client</h2>
            <form onSubmit={createClient} className="mt-5 grid gap-4 sm:grid-cols-2">
              <input
                required
                type="email"
                placeholder="client@email.com"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-mint/50"
                aria-label="Client email"
              />
              <input
                required
                type="text"
                placeholder="Client or company name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-mint/50"
                aria-label="Client name"
              />
              <input
                required
                type="text"
                placeholder="Initial password (min 8 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-mint/50"
                aria-label="Initial password"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-mint px-5 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                Create client
              </button>
              <textarea
                rows={3}
                placeholder='Optional initial PortalData JSON — projects, milestones, deliverables (shape: portal/clients/_sample.json)'
                value={newData}
                onChange={(e) => setNewData(e.target.value)}
                className="rounded-xl border border-border bg-background px-4 py-3 font-mono text-xs outline-none focus:border-mint/50 sm:col-span-2"
                aria-label="Initial portal data (JSON)"
              />
            </form>
            {clientMsg && (
              <p className="mt-4 rounded-xl border border-mint/30 bg-mint/10 p-3 text-xs text-foreground/90">{clientMsg}</p>
            )}
            {clientErr && (
              <p role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">{clientErr}</p>
            )}
          </Card>

          <Card>
            <h2 className="text-base font-semibold tracking-tight">Portal clients</h2>
            {clients === null ? (
              <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
            ) : clients.length === 0 ? (
              <p className="mt-4 rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                No clients yet — create one above; credentials are issued server-side.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {clients.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground/90">
                        {c.name} <span className="font-mono text-[11px] text-mint">{c.id}</span>
                      </p>
                      <p className="truncate font-mono text-[11px] text-muted-foreground">{c.email}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href="https://viztechstudios.online/portal/"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-xs font-medium text-mint hover:underline"
                      >
                        Portal <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <details className="relative">
                        <summary className="inline-flex h-8 cursor-pointer items-center rounded-xl border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&::-webkit-details-marker]:hidden">
                          <KeyRound className="mr-1.5 h-3 w-3" aria-hidden="true" />
                          Reset password
                        </summary>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const input = e.currentTarget.elements.namedItem("new-password") as HTMLInputElement;
                            if (input?.value.length >= 8) void resetClientPassword(c.id, input.value);
                          }}
                          className="absolute right-0 z-10 mt-2 w-72 rounded-2xl border border-border bg-card p-4 shadow-lg"
                        >
                          <label className="text-xs font-medium text-muted-foreground">
                            New password for {c.email}
                            <input
                              name="new-password"
                              type="text"
                              required
                              minLength={8}
                              placeholder="min 8 characters"
                              aria-label={`New password for ${c.email}`}
                              className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground outline-none focus:border-mint/50"
                            />
                          </label>
                          <button
                            type="submit"
                            disabled={busy}
                            className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-xl bg-mint text-xs font-semibold text-accent-ink disabled:opacity-60"
                          >
                            Reset &amp; revoke sessions
                          </button>
                        </form>
                      </details>
                      <button
                        type="button"
                        onClick={() => void removeClient(c)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-red-500/40 hover:text-red-500"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}

      {/* PROJECTS */}
      {tab === "projects" && (
        <div className="mt-8 space-y-6">
          <Card>
            <h2 className="text-base font-semibold tracking-tight">Client projects &amp; portal data</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Pick a client and manage what they see in their portal: projects with milestones and
              progress, deliverable links, announcements and invoice records. Saving publishes to
              that client&apos;s portal — clients only ever see their own data.
            </p>
            <label className="mt-5 block text-xs font-medium text-muted-foreground">
              Client
              <select
                value={projectClientId}
                onChange={(e) => void loadClientData(e.target.value)}
                className="mt-1.5 block h-11 w-full max-w-xl rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
              >
                <option value="">Select a client…</option>
                {(clients ?? []).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} — {c.email} ({c.id})
                  </option>
                ))}
              </select>
            </label>
            {projectErr && (
              <p role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
                {projectErr}
              </p>
            )}
            {projectMsg && (
              <p className="mt-4 rounded-xl border border-mint/30 bg-mint/10 p-3 text-xs text-foreground/90">
                {projectMsg}
              </p>
            )}
          </Card>

          {clientLoading && <p className="text-sm text-muted-foreground">Loading client data…</p>}

          {clientDraft && (
            <>
              {clientDraft.projects.map((p, pi) => (
                <Card key={p.id || pi} className="space-y-5">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <label className="min-w-0 flex-1 text-xs font-medium text-muted-foreground">
                      Project ID (also referenced by feedback)
                      <input
                        value={p.id}
                        onChange={(e) => patchProject(pi, { id: e.target.value })}
                        className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground outline-none focus:border-mint/50"
                        aria-label="Project ID"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeProject(pi)}
                      className="inline-flex h-10 items-center gap-2 rounded-xl border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-red-500/40 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove project
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-xs font-medium text-muted-foreground">
                      Project name
                      <input
                        value={p.name}
                        onChange={(e) => patchProject(pi, { name: e.target.value })}
                        className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      />
                    </label>
                    <label className="text-xs font-medium text-muted-foreground">
                      Status (portal lifecycle)
                      <select
                        value={p.status}
                        onChange={(e) => patchProject(pi, { status: e.target.value })}
                        className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      >
                        {PORTAL_PROJECT_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label className="text-xs font-medium text-muted-foreground">
                      Progress % override — leave empty to compute from milestones
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={p.progress ?? ""}
                        onChange={(e) =>
                          patchProject(pi, { progress: e.target.value === "" ? undefined : Number(e.target.value) })
                        }
                        className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      />
                    </label>
                    <label className="text-xs font-medium text-muted-foreground">
                      Last updated
                      <input
                        type="date"
                        value={p.updated ?? ""}
                        onChange={(e) => patchProject(pi, { updated: e.target.value })}
                        className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-muted-foreground">
                    Summary (client-visible)
                    <textarea
                      rows={2}
                      value={p.summary}
                      onChange={(e) => patchProject(pi, { summary: e.target.value })}
                      className="mt-1.5 block w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-mint/50"
                    />
                  </label>

                  <label className="block text-xs font-medium text-muted-foreground">
                    Stack (comma-separated)
                    <input
                      value={(p.stack ?? []).join(", ")}
                      onChange={(e) =>
                        patchProject(pi, { stack: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })
                      }
                      className="mt-1.5 block h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      placeholder="Next.js, TypeScript, Tailwind CSS"
                    />
                  </label>

                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-foreground/90">Milestones</p>
                      <button
                        type="button"
                        onClick={() => addMilestone(pi)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Milestone
                      </button>
                    </div>
                    {p.milestones.length === 0 && (
                      <p className="mt-2 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
                        No milestones yet. Progress is computed from milestones marked “done”.
                      </p>
                    )}
                    {p.milestones.map((m, mi) => (
                      <div key={mi} className="mt-3 grid gap-3 rounded-2xl border border-border bg-background/40 p-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            value={m.title}
                            onChange={(e) => patchMilestone(pi, mi, { title: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            aria-label="Milestone title"
                          />
                          <select
                            value={m.status}
                            onChange={(e) => patchMilestone(pi, mi, { status: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            aria-label="Milestone status"
                          >
                            {MILESTONE_STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <input
                            type="date"
                            value={m.date ?? ""}
                            onChange={(e) => patchMilestone(pi, mi, { date: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            aria-label="Milestone date"
                          />
                          <input
                            value={m.note ?? ""}
                            onChange={(e) => patchMilestone(pi, mi, { note: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            placeholder="Note (optional)"
                            aria-label="Milestone note"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMilestone(pi, mi)}
                          className="justify-self-start text-xs font-medium text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline"
                        >
                          Remove milestone
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground/90">Deliverables</p>
                      <div className="flex items-center gap-2">
                        <label
                          className={cn(
                            "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                            uploadingProject === (p.id || `index-${pi}`) && "pointer-events-none opacity-60",
                          )}
                        >
                          {uploadingProject === (p.id || `index-${pi}`) ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {uploadingProject === (p.id || `index-${pi}`) ? "Uploading…" : "Upload file"}
                          <input
                            type="file"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[0] ?? null;
                              void uploadDeliverableFile(pi, file);
                              e.target.value = ""; // allow re-selecting the same file
                            }}
                            aria-label={`Upload a deliverable file to ${p.name}`}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => addDeliverable(pi)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Deliverable
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      Upload stores the file on the studio&apos;s server (up to 15 MB) and the client
                      downloads it through their signed-in portal. &ldquo;Deliverable&rdquo; adds a link
                      instead — staging builds, Drive, Figma, APKs.
                    </p>
                    {p.deliverables.length === 0 && (
                      <p className="mt-2 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
                        No deliverables yet — upload a file above or add a link the client can download.
                      </p>
                    )}
                    {p.deliverables.map((d, di) => (
                      <div key={di} className="mt-3 grid gap-3 rounded-2xl border border-border bg-background/40 p-4">
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            value={d.title}
                            onChange={(e) => patchDeliverable(pi, di, { title: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            placeholder="Title"
                            aria-label="Deliverable title"
                          />
                          <input
                            value={d.url ?? ""}
                            onChange={(e) => patchDeliverable(pi, di, { url: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            placeholder="https://… (download link)"
                            aria-label="Deliverable URL"
                          />
                          <input
                            type="date"
                            value={d.date ?? ""}
                            onChange={(e) => patchDeliverable(pi, di, { date: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            aria-label="Deliverable date"
                          />
                          <input
                            value={d.note ?? ""}
                            onChange={(e) => patchDeliverable(pi, di, { note: e.target.value })}
                            className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                            placeholder="Note (optional)"
                            aria-label="Deliverable note"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeDeliverable(pi, di)}
                          className="justify-self-start text-xs font-medium text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline"
                        >
                          Remove deliverable
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}

              <button
                type="button"
                onClick={addProject}
                className="flex w-full items-center justify-center gap-2 rounded-3xl border border-dashed border-border bg-card/40 p-6 text-sm font-semibold text-muted-foreground transition-colors hover:border-mint/40 hover:text-foreground"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add a project
              </button>

              <Card>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold tracking-tight">Project announcements</h2>
                  <button
                    type="button"
                    onClick={() => addListItem("announcements")}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Announcement
                  </button>
                </div>
                {clientDraft.announcements.length === 0 && (
                  <p className="mt-2 rounded-xl border border-dashed border-border p-3 text-xs text-muted-foreground">
                    Post project updates the client sees at the top of their portal.
                  </p>
                )}
                {clientDraft.announcements.map((a, i) => (
                  <div key={i} className="mt-3 rounded-2xl border border-border bg-background/40 p-4">
                    <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                      <input
                        type="date"
                        value={a.date}
                        onChange={(e) => patchListItem("announcements", i, { date: e.target.value })}
                        className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                        aria-label="Announcement date"
                      />
                      <input
                        value={a.title}
                        onChange={(e) => patchListItem("announcements", i, { title: e.target.value })}
                        className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                        aria-label="Announcement title"
                      />
                      <button
                        type="button"
                        onClick={() => removeListItem("announcements", i)}
                        className="justify-self-start text-xs font-medium text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline sm:justify-self-end"
                      >
                        Remove
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={a.body}
                      onChange={(e) => patchListItem("announcements", i, { body: e.target.value })}
                      className="mt-3 block w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-mint/50"
                      placeholder="What changed, what is next…"
                      aria-label="Announcement body"
                    />
                  </div>
                ))}
              </Card>

              <Card>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold tracking-tight">Invoice records</h2>
                  <button
                    type="button"
                    onClick={() => addListItem("invoices")}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Invoice
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Records only — payments are settled directly with the studio; the portal shows
                  these as reference.
                </p>
                {clientDraft.invoices.map((v, i) => (
                  <div key={i} className="mt-3 rounded-2xl border border-border bg-background/40 p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        value={v.number}
                        onChange={(e) => patchListItem("invoices", i, { number: e.target.value })}
                        className="h-10 rounded-xl border border-border bg-background px-3 font-mono text-sm text-foreground outline-none focus:border-mint/50"
                        placeholder="INV-2026-001"
                        aria-label="Invoice number"
                      />
                      <input
                        type="date"
                        value={v.date}
                        onChange={(e) => patchListItem("invoices", i, { date: e.target.value })}
                        className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                        aria-label="Invoice date"
                      />
                      <input
                        type="number"
                        min={0}
                        value={v.amount}
                        onChange={(e) => patchListItem("invoices", i, { amount: Number(e.target.value) || 0 })}
                        className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                        placeholder="Amount"
                        aria-label="Invoice amount"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          value={v.currency}
                          onChange={(e) => patchListItem("invoices", i, { currency: e.target.value })}
                          className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                          placeholder="PHP"
                          aria-label="Currency"
                        />
                        <select
                          value={v.status}
                          onChange={(e) => patchListItem("invoices", i, { status: e.target.value })}
                          className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                          aria-label="Invoice status"
                        >
                          {INVOICE_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <input
                        value={v.note ?? ""}
                        onChange={(e) => patchListItem("invoices", i, { note: e.target.value })}
                        className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50 sm:col-span-2"
                        placeholder="Note — scope covered, payment method…"
                        aria-label="Invoice note"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeListItem("invoices", i)}
                      className="mt-3 text-xs font-medium text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline"
                    >
                      Remove invoice
                    </button>
                  </div>
                ))}
              </Card>

              <Card>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold tracking-tight">Delivery history</h2>
                  <button
                    type="button"
                    onClick={() => addListItem("history")}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Entry
                  </button>
                </div>
                {clientDraft.history.map((h, i) => (
                  <div key={i} className="mt-3 grid gap-3 rounded-2xl border border-border bg-background/40 p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                    <input
                      type="date"
                      value={h.date}
                      onChange={(e) => patchListItem("history", i, { date: e.target.value })}
                      className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      aria-label="History date"
                    />
                    <input
                      value={h.event}
                      onChange={(e) => patchListItem("history", i, { event: e.target.value })}
                      className="h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                      aria-label="History event"
                    />
                    <button
                      type="button"
                      onClick={() => removeListItem("history", i)}
                      className="justify-self-start text-xs font-medium text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline sm:justify-self-end"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </Card>

              <Card>
                <h2 className="text-base font-semibold tracking-tight">Uploaded files</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Stored on the studio&apos;s server for this client only — downloads verify the
                  client&apos;s session, and one client&apos;s files are never reachable by another.
                  Deleting a file here does not remove a deliverable link that references it; remove
                  that link too if it exists.
                </p>
                {files === null ? (
                  <p className="mt-4 text-sm text-muted-foreground">Loading…</p>
                ) : files.length === 0 ? (
                  <p className="mt-4 rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                    No files uploaded yet — use &ldquo;Upload file&rdquo; inside a project above.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-border">
                    {files.map((f) => (
                      <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground/90">{f.title}</p>
                          <p className="truncate font-mono text-[11px] text-muted-foreground">
                            {f.filename} · {formatBytes(f.size)} · {f.project_id || "no project"} ·{" "}
                            {new Date(f.uploaded_at).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void deleteDeliverableFile(f.id)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-red-500/40 hover:text-red-500"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {uploadErr && (
                  <p role="alert" className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
                    {uploadErr}
                  </p>
                )}
              </Card>

              <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/95 p-4 shadow-lg backdrop-blur">
                <p className="text-xs text-muted-foreground">
                  {clientDirty ? (
                    <span className="font-semibold text-foreground">Unsaved changes</span>
                  ) : (
                    "All changes saved"
                  )}
                  {projectClientId ? <> — publishing to <span className="font-mono">{projectClientId}</span></> : null}
                </p>
                <button
                  type="button"
                  onClick={() => void saveClientData()}
                  disabled={!clientDirty || busy}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5",
                    (!clientDirty || busy) && "pointer-events-none opacity-60",
                  )}
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
                  Save &amp; publish
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* FEEDBACK */}
      {tab === "feedback" && (
        <div className="mt-8 space-y-4">
          <Card>
            <h2 className="text-base font-semibold tracking-tight">Client feedback</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Revision requests, approvals and questions submitted through the client portal.
              Work through them: open → acknowledged → resolved.
            </p>
          </Card>
          {feedback === null ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : feedback.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border bg-card/60 p-6 text-sm text-muted-foreground">
              No feedback yet — clients can submit revision requests and approvals from their portal.
            </p>
          ) : (
            feedback.map((f) => (
              <Card key={f.id} className="!p-0 overflow-hidden">
                <details className="group">
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 p-6 [&::-webkit-details-marker]:hidden">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {FEEDBACK_TYPE_LABELS[f.type] ?? f.type}
                        {f.subject ? <span className="font-normal text-muted-foreground"> — {f.subject}</span> : null}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                        {f.id} · {f.client ? `${f.client.name ?? ""} ${f.client.email ?? ""}`.trim() : f.client_id} ·{" "}
                        {f.project_id ?? "general"} · {new Date(f.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusPill status={f.status} />
                      <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
                    </div>
                  </summary>
                  <div className="border-t border-border p-6">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">{f.message}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-[10px] text-muted-foreground">
                        submitted {new Date(f.created_at).toLocaleString()}
                      </p>
                      <label className="text-xs font-medium text-muted-foreground">
                        Status
                        <select
                          value={f.status}
                          onChange={(e) => void updateFeedbackStatus(f.id, e.target.value)}
                          className="mt-1.5 block h-10 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
                        >
                          {FEEDBACK_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>
                </details>
              </Card>
            ))
          )}
        </div>
      )}

      {/* CONTENT */}
      {tab === "content" && (
        <div className="mt-8 space-y-6">
          <Card>
            <h2 className="text-base font-semibold tracking-tight">Website content — file-based, deployed on every push</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The public pages (portfolio, journal, services, pricing, studio) are versioned content
              files in the repository — <span className="font-mono">src/lib/…</span>. A change goes
              through git: edit the file, push, and Render rebuilds the static site automatically.
              That keeps the public pages static, fast and SEO-complete. Everything that is live
              client data — clients, projects, files, feedback, inquiries — is managed from the
              other tabs of this dashboard.
            </p>
          </Card>
          {contentInventory.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {contentInventory.map((item) => (
                <div key={item.label} className="rounded-2xl border border-border bg-background/40 p-5">
                  <p className="text-3xl font-semibold tracking-tight text-mint">{item.value}</p>
                  <p className="mt-1.5 text-[12px] leading-snug text-muted-foreground">{item.label}</p>
                  <p className="mt-3 break-words font-mono text-[10px] text-muted-foreground/80">{item.file}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-border bg-card/60 p-6 text-sm text-muted-foreground">
              Content inventory loads with the page build.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
