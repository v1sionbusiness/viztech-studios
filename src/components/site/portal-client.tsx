"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Circle,
  Clock3,
  Download,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  Receipt,
  ShieldCheck,
} from "lucide-react";

import { LogoMark } from "@/components/site/logo";
import { probePortalApi, PORTAL_API_URL } from "@/lib/portal-config";
import { decryptPortalFile, type EncryptedPortalFile } from "@/lib/portal-crypto";
import {
  formatPortalAmount,
  formatPortalDate,
  milestoneProgress,
  portalStatusLabel,
  PORTAL_INVOICE_STATUS_LABELS,
  type PortalData,
  type PortalDeliverable,
  type PortalProject,
} from "@/lib/portal-data";
import { EmailActions } from "@/components/site/email-actions";
import { cn } from "@/lib/utils";

type Mode = "checking" | "code" | "api";
type Phase = "login" | "busy" | "open";

type PortalFeedbackType = "revision" | "approval" | "question";
type PortalFeedbackItem = {
  id: string;
  type: PortalFeedbackType;
  subject: string | null;
  project_id: string | null;
  message: string;
  status: string;
  created_at: string;
};

const PORTAL_FEEDBACK_TYPE_LABELS: Record<PortalFeedbackType, string> = {
  revision: "Revision request",
  approval: "Approval",
  question: "Question",
};

/* ------------------------------------------------------------------ pieces */

function StatusChip({ children, tone = "silver" }: { children: React.ReactNode; tone?: "silver" | "lime" | "muted" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]",
        tone === "lime" && "border-mint/40 bg-mint/10 text-mint",
        tone === "silver" && "border-border bg-card text-foreground/80",
        tone === "muted" && "border-border bg-card text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-accent"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-mint transition-[width] duration-700"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

function MilestoneIcon({ status }: { status: "done" | "current" | "next" }) {
  if (status === "done") return <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden="true" />;
  if (status === "current") return <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-foreground/80" aria-hidden="true" />;
  return <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" aria-hidden="true" />;
}

const PORTAL_FILE_PREFIX = "/api/portal/deliverables/";

function isPortalFileDeliverable(d: PortalDeliverable): boolean {
  return Boolean(d.url?.startsWith(PORTAL_FILE_PREFIX));
}

/** A deliverable stored on the studio's server: downloads through the
 *  client's own session — other clients' files are never reachable. */
function FileDeliverableRow({ d, token }: { d: PortalDeliverable; token: string | null }) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  if (!token) {
    return (
      <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
          {d.title}
        </span>
        {d.date && (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {formatPortalDate(d.date)}
          </span>
        )}
        <span className="w-full text-xs leading-relaxed text-muted-foreground">
          File downloads need an account sign-in — access-code pages cannot carry the secure
          session. Ask the studio to switch your portal to account mode.
        </span>
      </li>
    );
  }

  async function download() {
    if (!d.url) return;
    setState("busy");
    try {
      const res = await fetch(`${PORTAL_API_URL}${d.url}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = d.title;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);
      setState("idle");
    } catch {
      setState("error");
    }
  }

  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <button
        type="button"
        onClick={() => void download()}
        disabled={state === "busy"}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-2 transition-colors hover:text-mint hover:underline disabled:opacity-60"
      >
        {state === "busy" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        )}
        {d.title}
      </button>
      {d.date && (
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          {formatPortalDate(d.date)}
        </span>
      )}
      {state === "error" && (
        <span role="alert" className="w-full text-xs text-red-500">
          Download failed — try again, or report it through the feedback form below.
        </span>
      )}
      {d.note && state !== "error" && <span className="w-full text-xs text-muted-foreground">{d.note}</span>}
    </li>
  );
}

function ProjectCard({ project, token }: { project: PortalProject; token: string | null }) {
  const progress = milestoneProgress(project);
  const done = project.milestones.filter((m) => m.status === "done").length;
  return (
    <article className="rounded-3xl border border-border bg-card/60 p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
          {project.updated && (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Updated {formatPortalDate(project.updated)}
            </p>
          )}
        </div>
        <StatusChip tone="lime">{portalStatusLabel(project.status)}</StatusChip>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {done} of {project.milestones.length} milestones
          </span>
          <span className="font-mono text-mint">{progress}%</span>
        </div>
        <ProgressBar value={progress} />
      </div>

      {project.stack?.length ? (
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-background/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Milestones</p>
        <ol className="mt-3 space-y-3">
          {project.milestones.map((m) => (
            <li key={m.title} className="flex gap-3">
              <MilestoneIcon status={m.status} />
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-sm leading-snug",
                    m.status === "done" ? "text-foreground/85" : "text-foreground",
                    m.status === "next" && "text-muted-foreground",
                  )}
                >
                  {m.title}
                  {m.date && (
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {m.date}
                    </span>
                  )}
                </p>
                {m.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{m.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      {project.deliverables.length > 0 && (
        <div className="mt-6 border-t border-border pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Deliverables</p>
          <ul className="mt-3 space-y-2.5">
            {project.deliverables.map((d) =>
              isPortalFileDeliverable(d) ? (
                <FileDeliverableRow key={d.url} d={d} token={token} />
              ) : (
                <li key={d.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {d.url ? (
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-2 hover:text-mint hover:underline"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      {d.title}
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                      <Download className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                      {d.title}
                    </span>
                  )}
                  {d.date && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {formatPortalDate(d.date)}
                    </span>
                  )}
                  {d.note && <span className="w-full text-xs text-muted-foreground">{d.note}</span>}
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------- login */

function LoginCard({ mode, onDone }: { mode: Mode; onDone: (data: PortalData, token: string | null) => void }) {
  const [identifier, setIdentifier] = useState("");
  const [secret, setSecret] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cooldownRef = useRef(false);

  const fail = (message: string) => {
    setError(message);
    cooldownRef.current = true;
    window.setTimeout(() => (cooldownRef.current = false), 1100);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy || cooldownRef.current) return;
    setBusy(true);
    setError(null);
    try {
      if (mode === "code") {
        const id = identifier.trim().toUpperCase();
        const code = secret;
        if (!id || !code) {
          fail("Enter both your Access ID and access code.");
          return;
        }
        let res: Response;
        try {
          res = await fetch(`/portal/data/${encodeURIComponent(id)}.json`, { cache: "no-store" });
        } catch {
          fail("The portal could not be reached. Check your connection and try again.");
          return;
        }
        if (res.status === 404) {
          fail("That Access ID does not match any client page. Check it against your invite email.");
          return;
        }
        if (!res.ok) {
          fail("The portal could not be reached right now. Try again in a moment.");
          return;
        }
        let data: PortalData;
        try {
          const file = (await res.json()) as EncryptedPortalFile;
          data = await decryptPortalFile<PortalData>(file, code);
        } catch {
          fail("That access code did not open the page. Check it for typos — the code from your invite is exact.");
          return;
        }
        onDone(data, null);
      } else {
        const email = identifier.trim().toLowerCase();
        if (!email || secret.length < 1) {
          fail("Enter your email and password.");
          return;
        }
        try {
          const res = await fetch(`${PORTAL_API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password: secret }),
          });
          const body = await res.json().catch(() => null);
          if (!res.ok) {
            fail(body?.error || "Invalid email or password.");
            return;
          }
          // Pull the account identity so the dashboard renders even when the
          // stored portal data is missing its client/id block.
          const meRes = await fetch(`${PORTAL_API_URL}/api/me`, {
            headers: { Authorization: `Bearer ${body.token}` },
            cache: "no-store",
          }).catch(() => null);
          const me = meRes?.ok
            ? ((await meRes.json().catch(() => null)) as { client?: { id?: string; name?: string; email?: string } } | null)
            : null;
          const raw = (body.data ?? {}) as Partial<PortalData>;
          const rawClient = (raw.client ?? {}) as Partial<PortalData["client"]>;
          const normalized: PortalData = {
            ...raw,
            id: raw.id || me?.client?.id || "",
            client: {
              name: rawClient.name || me?.client?.name || me?.client?.email || email,
              ...(rawClient.company ? { company: rawClient.company } : {}),
              ...(rawClient.email || me?.client?.email ? { email: rawClient.email || me?.client?.email } : {}),
            },
            projects: Array.isArray(raw.projects) ? raw.projects : [],
            announcements: Array.isArray(raw.announcements) ? raw.announcements : [],
            invoices: Array.isArray(raw.invoices) ? raw.invoices : [],
            history: Array.isArray(raw.history) ? raw.history : [],
          };
          onDone(normalized, body.token as string);
        } catch {
          fail("The portal could not be reached. Check your connection and try again.");
        }
      }
    } finally {
      setBusy(false);
    }
  };

  if (mode === "checking") {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-border bg-card/60 p-8" aria-busy="true">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <p className="text-sm">Checking portal availability…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-3xl border border-border bg-card/70 p-7 sm:p-8">
        <div className="flex items-center gap-3">
          <LogoMark className="h-8 w-auto" />
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Client sign-in</h2>
            <p className="text-xs text-muted-foreground">
              {mode === "code" ? "Access ID + access code from your invite" : "Client account"}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="portal-id" className="mb-1.5 block text-xs font-medium text-foreground/80">
              {mode === "code" ? "Access ID" : "Email"}
            </label>
            <input
              id="portal-id"
              name="portal-id"
              type={mode === "code" ? "text" : "email"}
              autoComplete={mode === "code" ? "off" : "username"}
              spellCheck={false}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={mode === "code" ? "VZ-4KP9QA" : "you@company.com"}
              aria-describedby={error ? "portal-error" : undefined}
              className="h-11 w-full rounded-xl border border-input bg-background px-4 font-mono text-sm uppercase tracking-wide placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label htmlFor="portal-secret" className="mb-1.5 block text-xs font-medium text-foreground/80">
              {mode === "code" ? "Access code" : "Password"}
            </label>
            <input
              id="portal-secret"
              name="portal-secret"
              type="password"
              autoComplete="current-password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="••••••••••••"
              aria-describedby={error ? "portal-error" : undefined}
              className="h-11 w-full rounded-xl border border-input bg-background px-4 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {error && (
            <p
              id="portal-error"
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs leading-relaxed text-foreground"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" aria-hidden="true" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Verifying access…
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" aria-hidden="true" />
                Open my project
              </>
            )}
          </button>
        </form>

        <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" aria-hidden="true" />
          {mode === "code"
            ? "Your data is published encrypted and opens only in your browser, with your code. The site itself never receives or stores the code."
            : "Sign-in is verified by the portal backend; your session lives in this tab's memory and ends when you close it."}
        </p>
      </div>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        No access yet?{" "}
        <Link href="/start/" className="font-medium text-foreground underline-offset-2 hover:underline">
          Start a project
        </Link>{" "}
        and your page is created when work begins.
      </p>
    </div>
  );
}

/* ------------------------------------------------ portal feedback (V4.0) */

function PortalFeedbackSection({ data, token }: { data: PortalData; token: string | null }) {
  const [type, setType] = useState<PortalFeedbackType>("revision");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [projectRef, setProjectRef] = useState(data.projects[0]?.id ?? "");
  const [items, setItems] = useState<PortalFeedbackItem[] | null>(null);
  const [sending, setSending] = useState(false);
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadMine = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${PORTAL_API_URL}/api/portal/feedback`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (!res.ok) {
        setItems([]);
        return;
      }
      const body = (await res.json()) as { feedback?: PortalFeedbackItem[] };
      setItems(body.feedback ?? []);
    } catch {
      setItems([]);
    }
  }, [token]);

  useEffect(() => {
    void loadMine();
  }, [loadMine]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError("Describe the request in at least 10 characters.");
      return;
    }
    setSending(true);
    setError(null);
    try {
      const res = await fetch(`${PORTAL_API_URL}/api/portal/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token ?? ""}` },
        body: JSON.stringify({
          type,
          subject: subject.trim() || undefined,
          projectId: projectRef || undefined,
          message: message.trim(),
        }),
        cache: "no-store",
      });
      const body = (await res.json().catch(() => ({}))) as { reference?: string; error?: string };
      if (!res.ok) {
        throw new Error(body.error || "Could not submit right now — try again or email the studio.");
      }
      setSentRef(body.reference ?? "received");
      setSubject("");
      setMessage("");
      void loadMine();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit right now.");
    } finally {
      setSending(false);
    }
  }

  if (!token) {
    // Access-code mode: there is no server session, so transport is email —
    // stated honestly rather than pretending the request is stored.
    return (
      <section aria-label="Feedback and support" className="mt-10">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
          Feedback &amp; revision requests
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Request a change, flag a problem or send feedback on anything above. The request goes
          straight to the studio as a structured email — it is not stored on this page.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <EmailActions
            size="sm"
            subject={`Revision request — ${data.id}${data.projects[0] ? ` · ${data.projects[0].name}` : ""}`}
            body={[
              "Hi Viztech Studios,",
              "",
              `Project: ${data.id}${data.projects[0] ? ` (${data.projects[0].name})` : ""}`,
              "Requested change:",
              "- ",
              "Reason / context:",
              "",
              "Thanks!",
            ].join("\n")}
          />
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Feedback and support" className="mt-10">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
        Feedback &amp; revision requests
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Submit a revision request, approve a milestone or ask a question. It is stored on the
        studio&apos;s server with a reference number and appears in their dashboard — you can
        track its status here.
      </p>
      <form onSubmit={submit} className="mt-5 grid gap-3 rounded-2xl border border-border bg-card/60 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as PortalFeedbackType)}
            aria-label="Request type"
            className="h-11 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
          >
            {(Object.keys(PORTAL_FEEDBACK_TYPE_LABELS) as PortalFeedbackType[]).map((t) => (
              <option key={t} value={t}>{PORTAL_FEEDBACK_TYPE_LABELS[t]}</option>
            ))}
          </select>
          <select
            value={projectRef}
            onChange={(e) => setProjectRef(e.target.value)}
            aria-label="Related project"
            className="h-11 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
          >
            <option value="">General / all projects</option>
            {data.projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject (optional)"
          aria-label="Subject"
          className="h-11 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-mint/50"
        />
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe the change, approval or question…"
          aria-label="Message"
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-mint/50"
        />
        {error && (
          <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
            {error}
          </p>
        )}
        {sentRef && (
          <p className="rounded-xl border border-mint/30 bg-mint/10 p-3 text-xs text-foreground/90">
            Received — reference <span className="font-mono">{sentRef}</span>. The studio works
            through these in their dashboard and will respond through your project channel.
          </p>
        )}
        <button
          type="submit"
          disabled={sending || message.trim().length < 10}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5",
            (sending || message.trim().length < 10) && "pointer-events-none opacity-60",
          )}
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
          {sending ? "Sending…" : "Send to the studio"}
        </button>
      </form>

      {items !== null && items.length > 0 && (
        <div className="mt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Your submissions
          </p>
          <ul className="mt-3 divide-y divide-border rounded-2xl border border-border bg-card/60">
            {items.map((f) => (
              <li key={f.id} className="px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-foreground/90">
                    <span className="font-mono text-[11px] text-mint">{f.id}</span> ·{" "}
                    {PORTAL_FEEDBACK_TYPE_LABELS[f.type] ?? f.type}
                    {f.subject ? <span className="text-muted-foreground"> — {f.subject}</span> : null}
                  </p>
                  <StatusChip tone={f.status === "resolved" ? "lime" : f.status === "acknowledged" ? "silver" : "muted"}>
                    {f.status}
                  </StatusChip>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.message}</p>
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">{formatPortalDate(f.created_at)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* --------------------------------------------------------------- dashboard */

function Dashboard({
  data,
  mode,
  onSignOut,
  token,
}: {
  data: PortalData;
  mode: "code" | "api";
  onSignOut: () => void;
  token: string | null;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="mx-auto max-w-5xl">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card/60 px-6 py-5 sm:px-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">Signed in</p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-1.5 text-xl font-semibold tracking-tight outline-none"
          >
            {data.client?.company || data.client?.name || "Client portal"}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {[
              data.client?.name,
              data.client?.company && data.client.company !== data.client?.name ? data.client.company : null,
            ]
              .filter(Boolean)
              .join(" · ")}
            {data.id ? <> · Access ID {data.id}</> : null}
          </p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign out
        </button>
      </div>

      {/* projects */}
      <section aria-label="Projects" className="mt-10">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">Projects</h3>
        {data.projects.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            No projects on your page yet. Your project appears here the moment work begins.
          </p>
        ) : (
          <div className="mt-5 grid gap-6">
            {data.projects.map((project) => (
              <ProjectCard key={project.id} project={project} token={token} />
            ))}
          </div>
        )}
      </section>

      {/* announcements */}
      {data.announcements.length > 0 && (
        <section aria-label="Announcements" className="mt-10">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">Announcements</h3>
          <ul className="mt-5 space-y-3">
            {[...data.announcements]
              .sort((a, b) => (a.date < b.date ? 1 : -1))
              .map((a) => (
                <li key={`${a.date}-${a.title}`} className="rounded-2xl border border-border bg-card/60 p-5">
                  <p className="flex flex-wrap items-baseline gap-x-3">
                    <Megaphone className="h-4 w-4 text-mint" aria-hidden="true" />
                    <span className="text-sm font-semibold">{a.title}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {formatPortalDate(a.date)}
                    </span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
                </li>
              ))}
          </ul>
        </section>
      )}

      {/* invoices */}
      {data.invoices.length > 0 && (
        <section aria-label="Invoices" className="mt-10">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">Invoices</h3>
          <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-card/60">
            {data.invoices.map((inv) => (
              <li key={inv.number} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
                <p className="flex items-center gap-3 text-sm">
                  <Receipt className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="font-mono">{inv.number}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    {formatPortalDate(inv.date)}
                  </span>
                </p>
                <p className="flex items-center gap-3 text-sm">
                  <span className="font-semibold">{formatPortalAmount(inv.amount, inv.currency)}</span>
                  <StatusChip tone={inv.status === "paid" ? "lime" : inv.status === "sent" ? "silver" : "muted"}>
                    {PORTAL_INVOICE_STATUS_LABELS[inv.status]}
                  </StatusChip>
                </p>
                {inv.note && <p className="w-full text-xs text-muted-foreground">{inv.note}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Invoice records only — payments are settled directly with the studio.
          </p>
        </section>
      )}

      {/* history */}
      {data.history.length > 0 && (
        <section aria-label="History" className="mt-10">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">History</h3>
          <ol className="mt-5 space-y-0 border-l border-border pl-5">
            {data.history.map((h) => (
              <li key={`${h.date}-${h.event}`} className="relative pb-5 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-1.5 h-1.5 w-1.5 rounded-full bg-mint"
                />
                <p className="text-sm text-foreground/90">{h.event}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {formatPortalDate(h.date)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* feedback & revision requests (V4.0) — persisted via the studio API
          when signed in with an account; email transport in access-code mode */}
      <PortalFeedbackSection data={data} token={token} />

      <p className="mt-10 flex items-start gap-2 rounded-2xl border border-border bg-card/40 p-5 text-xs leading-relaxed text-muted-foreground">
        <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint" aria-hidden="true" />
        This page is a live view of your project data — refresh it any time. Something look off, or need your access
        code re-issued? Reply to your project email or use the{" "}
        <Link href="/contact/" className="text-foreground underline-offset-2 hover:underline">
          contact page
        </Link>
        .
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------- root */

export function PortalClient() {
  const [mode, setMode] = useState<Mode>("checking");
  const [phase, setPhase] = useState<Phase>("login");
  const [data, setData] = useState<PortalData | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { ok } = await probePortalApi();
      if (!alive) return;
      setMode(ok ? "api" : "code");
    })();
    return () => {
      alive = false;
    };
  }, []);

  const handleDone = useCallback((incoming: PortalData, incomingToken: string | null) => {
    setData(incoming);
    setToken(incomingToken);
    setPhase("open");
  }, []);

  const signOut = useCallback(() => {
    if (token) {
      fetch(`${PORTAL_API_URL}/api/auth/logout`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      }).catch(() => undefined);
    }
    setData(null);
    setToken(null);
    setPhase("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [token]);

  if (phase === "open" && data) {
    return <Dashboard data={data} mode={mode === "api" ? "api" : "code"} onSignOut={signOut} token={token} />;
  }
  return <LoginCard mode={mode} onDone={handleDone} />;
}
