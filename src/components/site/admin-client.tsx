"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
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

type Summary = {
  clients: number;
  inquiries: { total: number; byStatus: Record<string, number> };
  recentInquiries: { id: string; name: string; service: string | null; status: string; created_at: string }[];
  generatedAt: string;
};

const INQUIRY_STATUSES = ["new", "read", "quoted", "approved", "archived"] as const;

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

/* ------------------------------------------------------------------ */
/* The dashboard                                                       */
/* ------------------------------------------------------------------ */

export function AdminDashboard() {
  // Runtime probe: the studio API lives on this origin on Render (or wherever
  // NEXT_PUBLIC_PORTAL_API_URL points). null = still checking.
  const [backendOk, setBackendOk] = useState<boolean | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState("admin");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authing, setAuthing] = useState(false);

  const [tab, setTab] = useState<"overview" | "inquiries" | "clients">("overview");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);
  const [clients, setClients] = useState<ClientRow[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Create-client form
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newData, setNewData] = useState("");
  const [clientMsg, setClientMsg] = useState<string | null>(null);
  const [clientErr, setClientErr] = useState<string | null>(null);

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
      const [s, i, c] = await Promise.all([
        authedFetch("/api/admin/summary") as Promise<Summary>,
        authedFetch("/api/admin/inquiries") as Promise<{ inquiries: Inquiry[] }>,
        authedFetch("/api/admin/clients") as Promise<{ clients: ClientRow[] }>,
      ]);
      setSummary(s);
      setInquiries(i.inquiries);
      setClients(c.clients);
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
                body: "Render → New → Blueprint (reads render.yaml from this repository), or a plain Web Service: build command `npm install && npm run build:pages`, start command `node backend/render-api/server.mjs`.",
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
                    <a
                      href="https://viztechstudios.online/portal/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs font-medium text-mint hover:underline"
                    >
                      Portal <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
