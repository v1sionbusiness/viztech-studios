"use client";

import { useRef, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";

import { studioEmail } from "@/lib/site";
import { PARTNERSHIP_FORM_CATEGORIES } from "@/lib/partnerships";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-mint/60 focus:outline-none focus:ring-2 focus:ring-mint/25 aria-[invalid=true]:border-red-500/60";

const labelClass =
  "mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground";

type Values = {
  name: string;
  email: string;
  org: string;
  category: string;
  proposal: string;
  links: string;
  trap: string;
};

const EMPTY: Values = { name: "", email: "", org: "", category: "", proposal: "", links: "", trap: "" };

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

function composeBody(v: Values): string {
  return [
    "Hi Viztech Studios,",
    "",
    "PARTNERSHIP PROPOSAL",
    "----------------------------------------",
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    `Organization / brand: ${v.org.trim() || "—"}`,
    `Collaboration category: ${v.category}`,
    "",
    "THE PROPOSAL",
    v.proposal.trim(),
    ...(v.links.trim() ? ["", "RELEVANT LINKS", v.links.trim()] : []),
    "",
    "----------------------------------------",
    "Sent from the partnerships page at viztechstudios.online",
  ].join("\n");
}

export function PartnershipForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [locked, setLocked] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  function set<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked) return;
    if (values.trap) {
      setSent(true);
      return;
    }

    const errs: Record<string, string> = {};
    if (values.name.trim().length < 2) errs.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      errs.email = "That email address doesn't look right.";
    if (!values.category) errs.category = "Pick the closest category — “Something else” works too.";
    if (values.proposal.trim().length < 50)
      errs.proposal =
        "Give us at least a couple of sentences (50+ characters): who you are, what you want to build together, and what you bring.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      document.getElementById(`partner-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    const mailto = `mailto:${studioEmail()}?subject=${encodeURIComponent(
      `Partnership proposal — ${values.category} — ${values.name.trim()}`
    )}&body=${encodeURIComponent(composeBody(values))}`;
    window.location.href = mailto;
    setSent(true);
    setLocked(true);
    window.setTimeout(() => setLocked(false), 3000);
  }

  async function copyProposal() {
    await copyText(`${studioEmail()}\n\n${composeBody(values)}`);
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border bg-card/70 p-6 shadow-xl sm:p-8"
    >
      <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        Propose a collaboration
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-name" className={labelClass}>
            Name *
          </label>
          <input
            id="partner-name"
            type="text"
            autoComplete="name"
            placeholder="Juan Dela Cruz"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "partner-name-error" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="partner-name-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="partner-email" className={labelClass}>
            Email *
          </label>
          <input
            id="partner-email"
            type="email"
            autoComplete="email"
            placeholder="you@brand.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "partner-email-error" : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id="partner-email-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="partner-org" className={labelClass}>
            Brand / organization <span className="normal-case">(optional)</span>
          </label>
          <input
            id="partner-org"
            type="text"
            autoComplete="organization"
            placeholder="Who would we be building with?"
            value={values.org}
            onChange={(e) => set("org", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="partner-category" className={labelClass}>
            Collaboration category *
          </label>
          <select
            id="partner-category"
            value={values.category}
            onChange={(e) => set("category", e.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "partner-category-error" : undefined}
            className={cn(inputClass, "appearance-none pr-9")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239ca3af' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 0.75rem center",
            }}
          >
            <option value="" disabled>
              Select a category…
            </option>
            {PARTNERSHIP_FORM_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="partner-category-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.category}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="partner-proposal" className={labelClass}>
            The proposal *
          </label>
          <textarea
            id="partner-proposal"
            rows={5}
            placeholder="Who you are, what you want to build together, who it serves, what you bring to the table, and a realistic timeline."
            value={values.proposal}
            onChange={(e) => set("proposal", e.target.value)}
            aria-invalid={Boolean(errors.proposal)}
            aria-describedby={errors.proposal ? "partner-proposal-error" : undefined}
            className={cn(inputClass, "resize-y")}
          />
          {errors.proposal && (
            <p id="partner-proposal-error" role="alert" className="mt-1.5 text-xs text-red-500">
              {errors.proposal}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="partner-links" className={labelClass}>
            Relevant links <span className="normal-case">(optional)</span>
          </label>
          <input
            id="partner-links"
            type="text"
            placeholder="Your brand, an audience, a draft, past work — separate with commas"
            value={values.links}
            onChange={(e) => set("links", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="partner-website">Website</label>
        <input
          id="partner-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap", e.target.value)}
        />
      </div>

      <div className="mt-8 border-t border-border pt-6">
        {sent ? (
          <div aria-live="polite" className="rounded-2xl border border-mint/30 bg-mint/10 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Check className="h-4 w-4 text-mint" aria-hidden="true" />
              Your email app should have opened with the proposal pre-filled.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Press send in your mail app and it lands in the studio inbox — nothing was stored
              on this site. Every serious proposal gets a written answer.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setLocked(false);
                }}
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background/60 px-4 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Edit the proposal
              </button>
              <button
                type="button"
                onClick={copyProposal}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-4 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy proposal &amp; address
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <>
            <button
              type="submit"
              disabled={locked}
              className={cn(
                "group inline-flex h-12 items-center gap-2 rounded-full bg-mint px-7 text-sm font-semibold text-accent-ink transition-transform hover:-translate-y-0.5",
                locked && "cursor-not-allowed opacity-70"
              )}
            >
              {locked ? "Opening your email app…" : "Send the proposal"}
              <Mail className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Pressing send opens your mail app with everything pre-filled — the proposal
              travels from your own mail app, not from a server. Nothing is stored here.
            </p>
          </>
        )}
      </div>
    </form>
  );
}
