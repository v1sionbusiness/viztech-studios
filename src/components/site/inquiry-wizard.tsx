"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { PORTAL_API_URL, probePortalApi } from "@/lib/portal-config";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Gamepad2,
  Globe,
  Mail,
  PenTool,
  Smartphone,
  Sparkles,
} from "lucide-react";

import { studioEmail } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Types & data                                                        */
/* ------------------------------------------------------------------ */

type ServiceChoice = "websites" | "applications" | "design" | "roblox" | "other";

type Brief = {
  service: ServiceChoice | "";
  projectName: string;
  description: string;
  audience: string;
  features: string[];
  featureNotes: string;
  budget: string;
  timeline: string;
  targetDate: string;
  name: string;
  email: string;
  company: string;
  references: string;
  notes: string;
  trap: string;
};

const EMPTY: Brief = {
  service: "",
  projectName: "",
  description: "",
  audience: "",
  features: [],
  featureNotes: "",
  budget: "",
  timeline: "",
  targetDate: "",
  name: "",
  email: "",
  company: "",
  references: "",
  notes: "",
  trap: "",
};

const SERVICE_OPTIONS: {
  value: ServiceChoice;
  title: string;
  price: string;
  blurb: string;
  icon: typeof Globe;
}[] = [
  {
    value: "websites",
    title: "Website Development",
    price: "from ₱15,000",
    blurb: "Business sites, landing pages, portfolios, storefronts and custom web apps.",
    icon: Globe,
  },
  {
    value: "applications",
    title: "Application Development",
    price: "from ₱40,000",
    blurb: "Android apps, PWAs and custom software shipped as signed, installable builds.",
    icon: Smartphone,
  },
  {
    value: "design",
    title: "UI/UX Design",
    price: "from ₱80,000",
    blurb: "Interfaces, wireframes, prototypes and full design systems built for handoff.",
    icon: PenTool,
  },
  {
    value: "roblox",
    title: "Roblox Game Development",
    price: "from ₱25,000",
    blurb: "Roblox games and systems: gameplay mechanics, Lua scripting, UI systems, optimization.",
    icon: Gamepad2,
  },
  {
    value: "other",
    title: "Other / Custom Project",
    price: "quoted after scoping",
    blurb: "Takeovers, hybrid builds, partnerships — describe it and we'll scope it.",
    icon: Sparkles,
  },
];

const FEATURE_SETS: Record<ServiceChoice, string[]> = {
  websites: [
    "Business website",
    "Landing page",
    "Portfolio website",
    "E-commerce storefront",
    "Custom web application",
    "Blog / content pages",
    "Booking or inquiry forms",
    "SEO & analytics setup",
    "Ongoing maintenance",
  ],
  applications: [
    "Android application",
    "iOS / PWA build",
    "Accounts & authentication",
    "Offline / on-device storage",
    "Notifications",
    "Payments",
    "Takeover of an existing project",
    "Maintenance & improvements",
  ],
  design: [
    "Interface design",
    "Website layout",
    "Mobile app interface",
    "Design system",
    "Interactive prototype",
    "Redesign of an existing product",
    "Developer handoff package",
  ],
  roblox: [
    "Complete Roblox game",
    "Gameplay systems & mechanics",
    "UI systems and interfaces",
    "Lua (Luau) scripting",
    "Data saving & player accounts",
    "Game optimization",
    "Takeover of an existing game",
    "Updates & maintenance",
  ],
  other: [
    "Project takeover / rescue",
    "Partnership or collaboration",
    "Audit or consultation",
    "Something else entirely",
  ],
};

const BUDGET_OPTIONS = [
  "Under ₱15,000",
  "₱15,000 – ₱40,000",
  "₱40,000 – ₱80,000",
  "₱80,000 – ₱150,000",
  "₱150,000 or more",
  "Not sure yet — prefer to discuss",
];

const TIMELINE_OPTIONS = [
  "Flexible — quality first",
  "As soon as possible",
  "Within 1 month",
  "1 – 3 months",
  "3 – 6 months",
  "A specific date",
];

const STEPS = [
  { key: "service", label: "Service", short: "01 · Choose a service" },
  { key: "project", label: "Project", short: "02 · Describe the project" },
  { key: "features", label: "Features", short: "03 · Features & requirements" },
  { key: "budget", label: "Budget", short: "04 · Estimated budget" },
  { key: "timeline", label: "Timeline", short: "05 · Preferred timeline" },
  { key: "contact", label: "Contact", short: "06 · Contact details" },
  { key: "review", label: "Review", short: "07 · Review & submit" },
] as const;

const DRAFT_KEY = "viztech-wizard-draft";
const SUBMIT_KEY = "viztech-wizard-submitted";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const SERVICE_LABELS: Record<ServiceChoice, string> = {
  websites: "Website Development",
  applications: "Application Development",
  design: "UI/UX Design",
  roblox: "Roblox Game Development",
  other: "Other / Custom Project",
};

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }
}

function composeBrief(b: Brief): string {
  const lines: string[] = [
    "Hi Viztech Studios,",
    "",
    "NEW PROJECT BRIEF",
    "----------------------------------------",
    `Service: ${b.service ? SERVICE_LABELS[b.service as ServiceChoice] : "—"}`,
    `Project name: ${b.projectName.trim() || "(not named yet)"}`,
    "",
    "THE PROJECT",
    b.description.trim(),
  ];
  if (b.audience.trim()) lines.push("", "WHO IT IS FOR", b.audience.trim());
  lines.push("", "FEATURES & REQUIREMENTS");
  if (b.features.length > 0) lines.push(...b.features.map((f) => `- ${f}`));
  else lines.push("(no specific features selected)");
  if (b.featureNotes.trim()) lines.push("", "Additional feature notes:", b.featureNotes.trim());
  lines.push(
    "",
    `Estimated budget: ${b.budget}`,
    `Preferred timeline: ${b.timeline}${b.timeline === "A specific date" && b.targetDate ? ` (${b.targetDate})` : ""}`,
    "",
    "CONTACT DETAILS",
    `Name: ${b.name.trim()}`,
    `Email: ${b.email.trim()}`,
    `Company / organization: ${b.company.trim() || "—"}`,
  );
  if (b.references.trim()) lines.push("References / inspiration:", b.references.trim());
  if (b.notes.trim()) lines.push("", "ADDITIONAL REQUIREMENTS", b.notes.trim());
  lines.push(
    "",
    "----------------------------------------",
    "Sent from the project wizard at viztechstudios.online"
  );
  return lines.join("\n");
}

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function OptionCard({
  selected,
  onSelect,
  title,
  meta,
  blurb,
  icon: Icon,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  meta: string;
  blurb: string;
  icon: typeof Globe;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "group flex h-full flex-col items-start rounded-3xl border p-6 text-left transition-all",
        selected
          ? "border-mint/50 bg-mint/10 shadow-[0_20px_50px_-30px_rgba(16,185,129,0.6)]"
          : "border-border bg-card/60 hover:border-mint/30 hover:bg-card/90"
      )}
    >
      <span className="flex w-full items-center justify-between">
        <span
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-2xl ring-1",
            selected ? "bg-mint/15 ring-mint/30" : "bg-background/60 ring-border"
          )}
        >
          <Icon className={cn("h-4.5 w-4.5", selected ? "text-mint" : "text-muted-foreground")} aria-hidden="true" />
        </span>
        {selected && (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint">
            <Check className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
          </span>
        )}
      </span>
      <span className="mt-4 text-[15px] font-semibold tracking-tight text-foreground">{title}</span>
      <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mint">
        {meta}
      </span>
      <span className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{blurb}</span>
    </button>
  );
}

function Chip({
  selected,
  onSelect,
  label,
}: {
  selected: boolean;
  onSelect: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all",
        selected
          ? "border-mint/50 bg-mint/12 text-foreground"
          : "border-border bg-card/60 text-muted-foreground hover:border-mint/25 hover:text-foreground"
      )}
    >
      <span
        className={cn(
          "flex h-4 w-4 items-center justify-center rounded-[5px] border",
          selected ? "border-mint bg-mint" : "border-muted-foreground/40"
        )}
      >
        {selected && <Check className="h-3 w-3 text-accent-ink" aria-hidden="true" />}
      </span>
      {label}
    </button>
  );
}

function RadioRow({
  selected,
  onSelect,
  label,
  hint,
}: {
  selected: boolean;
  onSelect: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all",
        selected
          ? "border-mint/50 bg-mint/10"
          : "border-border bg-card/60 hover:border-mint/25"
      )}
    >
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
          selected ? "border-mint" : "border-muted-foreground/40"
        )}
      >
        {selected && <span className="h-2 w-2 rounded-full bg-mint" />}
      </span>
      {hint && <span className="sr-only">{hint}</span>}
    </button>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-mint/60 focus:outline-none focus:ring-2 focus:ring-mint/25 aria-[invalid=true]:border-red-500/60";

const labelClass =
  "mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs leading-relaxed text-red-500">
      {message}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* The wizard                                                          */
/* ------------------------------------------------------------------ */

export function InquiryWizard() {
  const [step, setStep] = useState(0);
  const [brief, setBrief] = useState<Brief>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [locked, setLocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draftFound, setDraftFound] = useState(false);
  // V4.0: when the studio backend is reachable (same-origin on Render, or a
  // configured URL), the brief is stored server-side and gets a real reference
  // number. When it is not, the brief is delivered through the visitor's own
  // email app — and the page says exactly that. No mode ever pretends to be
  // the other.
  const [backendOk, setBackendOk] = useState<boolean | null>(null);
  const [serverRef, setServerRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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

  // Restore draft + preselect service from ?service= on first mount.
  useEffect(() => {
    let restored = false;
    try {
      const saved = window.localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Brief>;
        setBrief((b) => ({ ...b, ...parsed, trap: "" }));
        setDraftFound(true);
        restored = true;
      }
    } catch {
      /* ignore malformed drafts */
    }
    const params = new URLSearchParams(window.location.search);
    const pre = params.get("service");
    if (pre && ["websites", "applications", "design", "other"].includes(pre)) {
      setBrief((b) => ({ ...b, service: pre as ServiceChoice }));
      if (!restored) setStep(1);
    }
    if (window.sessionStorage.getItem(SUBMIT_KEY) === "1") setSent(true);
  }, []);

  // Persist draft on every change (once the user has interacted).
  useEffect(() => {
    if (brief === EMPTY) return;
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...brief, trap: undefined }));
    } catch {
      /* storage unavailable — wizard still works, just without persistence */
    }
  }, [brief]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  function set<K extends keyof Brief>(key: K, value: Brief[K]) {
    setBrief((b) => ({ ...b, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  function toggleFeature(feature: string) {
    setBrief((b) => ({
      ...b,
      features: b.features.includes(feature)
        ? b.features.filter((f) => f !== feature)
        : [...b.features, feature],
    }));
    setErrors((e) => {
      const next = { ...e };
      delete next.features;
      return next;
    });
  }

  function validateStep(i: number, b: Brief): Record<string, string> {
    const errs: Record<string, string> = {};
    if (i === 0 && !b.service) errs.service = "Pick the service that fits best — “Other” works too.";
    if (i === 1 && b.description.trim().length < 30)
      errs.description =
        "A couple of sentences, please — at least 30 characters. What should exist when this ships?";
    if (i === 3 && !b.budget) errs.budget = "Choose a range — “Not sure yet” is a valid answer.";
    if (i === 4 && !b.timeline) errs.timeline = "Pick the timeline that fits — flexible counts.";
    if (i === 5) {
      if (b.name.trim().length < 2) errs.name = "Please tell us your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email.trim()))
        errs.email = "That email address doesn't look right.";
      if (b.targetDate && b.timeline === "A specific date") {
        const picked = new Date(`${b.targetDate}T00:00:00`);
        if (!Number.isNaN(picked.getTime()) && picked < new Date(today))
          errs.targetDate = "That date is in the past — double-check it.";
      }
    }
    return errs;
  }

  function next() {
    const found = validateStep(step, brief);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`wizard-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    panelRef.current?.focus();
  }

  function back() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    panelRef.current?.focus();
  }

  function jump(i: number) {
    // Allow jumping back freely; jumping forward validates everything before.
    if (i < step) {
      setStep(i);
      return;
    }
    for (let s = step; s < i; s++) {
      const found = validateStep(s, brief);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        setStep(s);
        document.getElementById(`wizard-${Object.keys(found)[0]}`)?.focus();
        return;
      }
    }
    setStep(i);
  }

  function clearDraft() {
    try {
      window.localStorage.removeItem(DRAFT_KEY);
      window.sessionStorage.removeItem(SUBMIT_KEY);
    } catch {
      /* noop */
    }
    setBrief(EMPTY);
    setErrors({});
    setDraftFound(false);
    setSent(false);
    setLocked(false);
    setCopied(false);
    setStep(0);
  }

  function localReference(): string {
    const d = new Date();
    const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const rand = Math.floor(Math.random() * 46656)
      .toString(36)
      .toUpperCase()
      .padStart(3, "0");
    return `VZ-LOCAL-${stamp}-${rand}`;
  }

  async function submitToBackend(): Promise<string | null> {
    const res = await fetch(`${PORTAL_API_URL}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: brief.name.trim(),
        email: brief.email.trim(),
        company: brief.company.trim() || undefined,
        service: brief.service || "other",
        description: brief.description.trim(),
        features:
          brief.features.length > 0
            ? brief.features.join(", ") + (brief.featureNotes.trim() ? ` — ${brief.featureNotes.trim()}` : "")
            : brief.featureNotes.trim() || undefined,
        budget: brief.budget,
        timeline:
          brief.timeline === "A specific date" && brief.targetDate
            ? `${brief.timeline} (${brief.targetDate})`
            : brief.timeline,
        refLinks: brief.references.trim() || undefined,
        notes: brief.notes.trim() || undefined,
        trap: brief.trap || undefined,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || `Submission failed (${res.status}).`);
    }
    const data = (await res.json()) as { reference?: string };
    return data.reference ?? null;
  }

  async function submit() {
    if (locked || sent || submitting) return;
    // Honeypot: bots fill hidden fields. Treat like success without doing anything.
    if (brief.trap) {
      setSent(true);
      try {
        window.sessionStorage.setItem(SUBMIT_KEY, "1");
      } catch {
        /* noop */
      }
      return;
    }
    for (let s = 0; s < STEPS.length - 1; s++) {
      const found = validateStep(s, brief);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        setStep(s);
        return;
      }
    }

    setSubmitError(null);

    // Path 1 — backend reachable: store the inquiry server-side with a real
    // reference number. Falls back to email delivery on any failure.
    if (backendOk) {
      setSubmitting(true);
      try {
        const reference = await submitToBackend();
        setServerRef(reference);
        setSent(true);
        setLocked(true);
        try {
          window.sessionStorage.setItem(SUBMIT_KEY, "1");
        } catch {
          /* noop */
        }
        window.setTimeout(() => setLocked(false), 3000);
        setSubmitting(false);
        return;
      } catch (err) {
        setSubmitting(false);
        setSubmitError(
          err instanceof Error
            ? `${err.message} The brief was not stored — use email delivery below.`
            : "The brief was not stored — use email delivery below.",
        );
        // fall through to email delivery
      }
    }

    // Path 2 — email delivery: the mail app is the transport, and the
    // confirmation says so. The reference is a local one for the sender's
    // own records; the studio logs the brief when the email arrives.
    const subject = `Project brief — ${brief.service ? SERVICE_LABELS[brief.service as ServiceChoice] : "New project"} — ${brief.name.trim()}`;
    const mailto = `mailto:${studioEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeBrief(brief))}`;
    window.location.href = mailto;
    setServerRef(null);
    setSent(true);
    setLocked(true);
    try {
      window.sessionStorage.setItem(SUBMIT_KEY, "1");
      window.localStorage.setItem("viztech-wizard-local-ref", localReference());
    } catch {
      /* noop */
    }
    window.setTimeout(() => setLocked(false), 3000);
  }

  async function copyBrief() {
    await copyText(`${studioEmail()}\n\n${composeBrief(brief)}`);
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="rounded-[32px] border border-mint/30 bg-card/80 shadow-xl backdrop-blur">
      {/* Progress header */}
      <div className="border-b border-border p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
            {STEPS[step].short}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Step {step + 1} of {STEPS.length}
          </p>
        </div>
        <div
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={step + 1}
          aria-label="Wizard progress"
        >
          <div
            className="h-full rounded-full bg-mint transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ol className="mt-4 hidden flex-wrap gap-x-1 gap-y-1 md:flex">
          {STEPS.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => jump(i)}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  i === step
                    ? "bg-mint/15 text-mint"
                    : i < step
                      ? "text-foreground/60 hover:text-foreground"
                      : "text-muted-foreground/50 hover:text-muted-foreground"
                )}
              >
                {i < step ? "✓ " : `${i + 1} · `}
                {s.label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Panel */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className="p-6 outline-none sm:p-8"
      >
        {sent ? (
          <div aria-live="polite" className="rounded-2xl border border-mint/30 bg-mint/10 p-6 sm:p-7">
            {serverRef ? (
              <>
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                  Brief received and stored.
                </p>
                <p className="mt-3 text-sm text-foreground/90">
                  Your project reference is{" "}
                  <span className="rounded-md bg-background/70 px-2 py-0.5 font-mono text-[13px] font-semibold text-mint">
                    {serverRef}
                  </span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  The brief is in the studio&apos;s inquiry queue with this reference number —
                  keep it for follow-ups. We aim to reply the same day, usually within a few
                  hours, with questions or a written scope.
                </p>
              </>
            ) : (
              <>
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                  Your email app should have opened with the project brief pre-filled.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Press send in your mail app and the brief lands in the studio inbox. Nothing was
                  stored on this site — the message travels from your own mail app, not from a
                  server, so this page cannot show a server reference. We aim to reply the same
                  day, usually within a few hours.
                </p>
              </>
            )}
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setLocked(false);
                  setServerRef(null);
                  try {
                    window.sessionStorage.removeItem(SUBMIT_KEY);
                  } catch {
                    /* noop */
                  }
                }}
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background/60 px-4 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Edit the brief
              </button>
              <button
                type="button"
                onClick={copyBrief}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-4 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                    Brief copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy brief &amp; address
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={clearDraft}
                className="inline-flex h-10 items-center justify-center rounded-full px-4 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                Start over
              </button>
            </div>
            {!serverRef && (
              <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                Didn&apos;t open? Some devices need a mail app installed — use “Copy brief &amp;
                address” and paste it into any mail app.
              </p>
            )}
          </div>
        ) : (
          <>
            {/* STEP 1 — Service */}
            {step === 0 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  What are we building?
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Pick the service that fits best — the next steps adapt to your choice.
                  Starting prices shown are indicative; every project is quoted in writing after
                  scoping.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map((option) => (
                    <OptionCard
                      key={option.value}
                      selected={brief.service === option.value}
                      onSelect={() => set("service", option.value)}
                      title={option.title}
                      meta={option.price}
                      blurb={option.blurb}
                      icon={option.icon}
                    />
                  ))}
                </div>
                <FieldError id="wizard-service-error" message={errors.service} />
                <div id="wizard-service" className="h-0 outline-none" tabIndex={-1} />
              </fieldset>
            )}

            {/* STEP 2 — Project */}
            {step === 1 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  Describe the project.
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  What should exist when this ships? Who is it for, and what does success look
                  like? Rough is fine — scoping comes later.
                </p>
                <div className="mt-6 grid gap-4">
                  <div>
                    <label htmlFor="wizard-projectName" className={labelClass}>
                      Project name <span className="normal-case">(optional)</span>
                    </label>
                    <input
                      id="wizard-projectName"
                      type="text"
                      placeholder="What would you call this build?"
                      value={brief.projectName}
                      onChange={(e) => set("projectName", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="wizard-description" className={labelClass}>
                      Project description *
                    </label>
                    <textarea
                      id="wizard-description"
                      rows={5}
                      placeholder="What should exist when this ships? Who uses it, what does it do, what does success look like?"
                      value={brief.description}
                      onChange={(e) => set("description", e.target.value)}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? "wizard-description-error" : undefined}
                      className={cn(inputClass, "resize-y")}
                    />
                    <FieldError id="wizard-description-error" message={errors.description} />
                  </div>
                  <div>
                    <label htmlFor="wizard-audience" className={labelClass}>
                      Who is it for? <span className="normal-case">(optional)</span>
                    </label>
                    <input
                      id="wizard-audience"
                      type="text"
                      placeholder="Customers, members, your team, the general public…"
                      value={brief.audience}
                      onChange={(e) => set("audience", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </fieldset>
            )}

            {/* STEP 3 — Features */}
            {step === 2 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  Features &amp; requirements.
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Select what the build needs — nothing here is mandatory, and nothing selected
                  locks a price. The final quote follows the written scope.
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {FEATURE_SETS[(brief.service || "other") as ServiceChoice].map((feature) => (
                    <Chip
                      key={feature}
                      label={feature}
                      selected={brief.features.includes(feature)}
                      onSelect={() => toggleFeature(feature)}
                    />
                  ))}
                </div>
                <div className="mt-5">
                  <label htmlFor="wizard-featureNotes" className={labelClass}>
                    Other requirements <span className="normal-case">(optional)</span>
                  </label>
                  <textarea
                    id="wizard-featureNotes"
                    rows={3}
                    placeholder="Integrations, existing accounts, must-haves, nice-to-haves…"
                    value={brief.featureNotes}
                    onChange={(e) => set("featureNotes", e.target.value)}
                    className={cn(inputClass, "resize-y")}
                  />
                </div>
              </fieldset>
            )}

            {/* STEP 4 — Budget */}
            {step === 3 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  Estimated budget range.
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  A range, not a commitment — it tells us what scope of solution to propose.
                  Starting prices: websites ₱15,000 · applications ₱40,000 · UI/UX design ₱80,000.
                </p>
                <div
                  role="radiogroup"
                  aria-label="Estimated budget"
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <RadioRow
                      key={option}
                      label={option}
                      selected={brief.budget === option}
                      onSelect={() => set("budget", option)}
                    />
                  ))}
                </div>
                <FieldError id="wizard-budget-error" message={errors.budget} />
                <div id="wizard-budget" className="h-0 outline-none" tabIndex={-1} />
              </fieldset>
            )}

            {/* STEP 5 — Timeline */}
            {step === 4 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  Preferred timeline.
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  When should this ship? Typical builds: websites 1–3 weeks, applications 4–10
                  weeks, design engagements 2–6 weeks.
                </p>
                <div
                  role="radiogroup"
                  aria-label="Preferred timeline"
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  {TIMELINE_OPTIONS.map((option) => (
                    <RadioRow
                      key={option}
                      label={option}
                      selected={brief.timeline === option}
                      onSelect={() => set("timeline", option)}
                    />
                  ))}
                </div>
                {brief.timeline === "A specific date" && (
                  <div className="mt-4">
                    <label htmlFor="wizard-targetDate" className={labelClass}>
                      Target date
                    </label>
                    <input
                      id="wizard-targetDate"
                      type="date"
                      min={today}
                      value={brief.targetDate}
                      onChange={(e) => set("targetDate", e.target.value)}
                      aria-invalid={Boolean(errors.targetDate)}
                      aria-describedby={errors.targetDate ? "wizard-targetDate-error" : undefined}
                      className={inputClass}
                    />
                    <FieldError id="wizard-targetDate-error" message={errors.targetDate} />
                  </div>
                )}
                <FieldError id="wizard-timeline-error" message={errors.timeline} />
                <div id="wizard-timeline" className="h-0 outline-none" tabIndex={-1} />
              </fieldset>
            )}

            {/* STEP 6 — Contact */}
            {step === 5 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  Contact details.
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The reply — scope, timeline and a fixed quote — goes to this address.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="wizard-name" className={labelClass}>
                      Name *
                    </label>
                    <input
                      id="wizard-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Juan Dela Cruz"
                      value={brief.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "wizard-name-error" : undefined}
                      className={inputClass}
                    />
                    <FieldError id="wizard-name-error" message={errors.name} />
                  </div>
                  <div>
                    <label htmlFor="wizard-email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="wizard-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={brief.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "wizard-email-error" : undefined}
                      className={inputClass}
                    />
                    <FieldError id="wizard-email-error" message={errors.email} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="wizard-company" className={labelClass}>
                      Company or organization <span className="normal-case">(optional)</span>
                    </label>
                    <input
                      id="wizard-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Who is this build for?"
                      value={brief.company}
                      onChange={(e) => set("company", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="wizard-references" className={labelClass}>
                      Reference websites or inspiration <span className="normal-case">(optional)</span>
                    </label>
                    <input
                      id="wizard-references"
                      type="text"
                      placeholder="Links you like — separate several with commas"
                      value={brief.references}
                      onChange={(e) => set("references", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="wizard-notes" className={labelClass}>
                      Anything else? <span className="normal-case">(optional)</span>
                    </label>
                    <textarea
                      id="wizard-notes"
                      rows={3}
                      placeholder="Constraints, existing systems, questions…"
                      value={brief.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      className={cn(inputClass, "resize-y")}
                    />
                  </div>
                </div>
                {/* Honeypot */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="wizard-website">Website</label>
                  <input
                    id="wizard-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={brief.trap}
                    onChange={(e) => set("trap", e.target.value)}
                  />
                </div>
              </fieldset>
            )}

            {/* STEP 7 — Review */}
            {step === 6 && (
              <fieldset>
                <legend className="text-xl font-semibold tracking-tight">
                  Review &amp; submit.
                </legend>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  This is the brief the studio will receive. Pressing submit{" "}
                  {backendOk
                    ? "stores it in the studio's inquiry system with a reference number."
                    : "opens your email app with it pre-filled — press send there and it's delivered. Nothing is stored on this site."}
                </p>
                {submitError && (
                  <p role="alert" className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs leading-relaxed text-red-500">
                    {submitError}
                  </p>
                )}
                <div className="mt-6">
                  <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl border border-border bg-background/70 p-5 font-mono text-[11px] leading-relaxed text-foreground/85">
                    {composeBrief(brief)}
                  </pre>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={submit}
                    disabled={locked}
                    className={cn(
                      "group inline-flex h-12 items-center gap-2 rounded-full bg-mint px-7 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5",
                      locked && "cursor-not-allowed opacity-70 hover:translate-y-0"
                    )}
                  >
                    {locked
                      ? backendOk
                        ? "Submitting…"
                        : "Opening your email app…"
                      : submitting
                        ? "Submitting…"
                        : backendOk
                          ? "Submit the brief"
                          : "Send the brief"}
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/70 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy brief &amp; address
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  No account, no storage, no tracking — your draft lives only in this browser
                  until you clear it. A mail app is required to send.
                </p>
              </fieldset>
            )}
          </>
        )}
      </div>

      {/* Footer navigation */}
      {!sent && (
        <div className="flex items-center justify-between gap-4 border-t border-border p-6 sm:px-8">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card/60 px-5 text-sm font-semibold transition-colors hover:bg-accent",
              step === 0 && "pointer-events-none opacity-40"
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back
          </button>
          <div className="flex items-center gap-4">
            {draftFound && (
              <button
                type="button"
                onClick={clearDraft}
                className="text-[11px] font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
              >
                Clear saved draft
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="group inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Ready to send
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function WizardAside() {
  return (
    <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-7">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        What happens after you send
      </p>
      <ol className="mt-4 space-y-4">
        {[
          {
            title: "We read it the same day",
            body: "Usually within a few hours: questions if anything is unclear, then a short scoping call if the project needs one.",
          },
          {
            title: "You get a written scope",
            body: "What ships in v1, what waits, and a fixed quote for exactly that work — starting prices are only the beginning of the conversation.",
          },
          {
            title: "50% reserves your slot",
            body: "Milestones are demoed as they ship; the balance is due on delivery, and everything transfers to you on final payment.",
          },
        ].map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 font-mono text-[10px] text-mint">
              {i + 1}
            </span>
            <div>
              <p className="text-sm font-medium text-foreground/90">{step.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        Prefer plain email?{" "}
        <Link href="/contact/" className="font-medium text-mint hover:underline">
          The contact page
        </Link>{" "}
        has mail buttons and every other way to reach the studio.
      </p>
    </div>
  );
}
