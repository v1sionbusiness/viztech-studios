"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Mail, Send } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { STUDIO } from "@/lib/site";
import { cn } from "@/lib/utils";

const MAIL_SUBJECT = "Project inquiry for Viztech Studios";
const MAIL_BODY = [
  "Hi Viztech Studios,",
  "",
  "I want to build: (app / website / UI design)",
  "Who it is for:",
  "Timeline and budget:",
  "",
  "Thanks!",
].join("\n");

const PROJECT_TYPES = [
  "Website development",
  "Application development (Android)",
  "UI/UX design",
  "E-commerce / storefront",
  "Something else",
] as const;

const BUDGETS = [
  "Under ₱15,000",
  "₱15,000 – ₱40,000",
  "₱40,000 – ₱80,000",
  "₱80,000 or more",
  "Not sure yet",
] as const;

const NEXT_STEPS = [
  {
    title: "You send the inquiry",
    body: "The form composes an email in your own mail app — nothing is stored on this site.",
  },
  {
    title: "We reply the same day",
    body: "Usually within a few hours: a short scoping call, then a scope, a timeline and a fixed quote in writing.",
  },
  {
    title: "50% reserves your build slot",
    body: "Work starts, milestones are demoed as they ship, and the balance is due on delivery.",
  },
] as const;

type FormValues = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  deadline: string;
  description: string;
  references: string;
  notes: string;
  trap: string;
};

const EMPTY: FormValues = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "Not sure yet",
  deadline: "",
  description: "",
  references: "",
  notes: "",
  trap: "",
};

function validate(values: FormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please tell us your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "That email address doesn't look right.";
  }
  if (!values.projectType) {
    errors.projectType = "Pick the closest project type — “Something else” works too.";
  }
  if (values.description.trim().length < 30) {
    errors.description =
      "A couple of sentences, please — at least 30 characters. What should exist when this project ships?";
  }
  if (values.deadline) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const picked = new Date(`${values.deadline}T00:00:00`);
    if (!Number.isNaN(picked.getTime()) && picked < today) {
      errors.deadline = "That date is in the past — double-check it or leave it empty.";
    }
  }
  if (values.references.trim()) {
    const tokens = values.references
      .split(/[,\n]/)
      .map((t) => t.trim())
      .filter(Boolean);
    const bad = tokens.find((t) => !(t.startsWith("http") || /\.[a-z]{2,}/i.test(t)));
    if (bad) {
      errors.references = `“${bad}” doesn't look like a link. Separate multiple links with commas.`;
    }
  }
  return errors;
}

function composeBody(values: FormValues): string {
  const lines: string[] = [
    "Hi Viztech Studios,",
    "",
    "NEW PROJECT INQUIRY",
    "----------------------------------------",
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Company / organization: ${values.company.trim() || "—"}`,
    `Project type: ${values.projectType}`,
    `Estimated budget: ${values.budget}`,
    `Preferred deadline: ${values.deadline || "Flexible"}`,
    "",
    "WHAT THEY WANT TO BUILD",
    values.description.trim(),
  ];
  if (values.references.trim()) {
    lines.push("", "REFERENCES / INSPIRATION", values.references.trim());
  }
  if (values.notes.trim()) {
    lines.push("", "ADDITIONAL REQUIREMENTS", values.notes.trim());
  }
  lines.push("", "----------------------------------------", "Sent from the inquiry form at viztechstudios.online");
  return lines.join("\n");
}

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

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs leading-relaxed text-red-500">
      {message}
    </p>
  );
}

const inputClass =
  "w-full rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-mint/60 focus:outline-none focus:ring-2 focus:ring-mint/25 aria-[invalid=true]:border-red-500/60";

const labelClass = "mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground";

// Built at click time so the address never appears in the rendered page.
function buildMailto() {
  return `mailto:${STUDIO.email}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(
    MAIL_BODY
  )}`;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [locked, setLocked] = useState(false);
  const timerRef = useRef<number | null>(null);
  const cooldownRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (cooldownRef.current !== null) window.clearTimeout(cooldownRef.current);
    };
  }, []);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  function set<K extends keyof FormValues>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  }

  function openMailApp() {
    window.location.href = buildMailto();
  }

  async function copyAddress() {
    await copyText(STUDIO.email);
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked) return;

    // Honeypot: bots fill hidden fields. Real visitors never see this input.
    if (values.trap) {
      setSent(true);
      return;
    }

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`inquiry-${first}`)?.focus();
      return;
    }

    const mailto = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
      `Project inquiry — ${values.projectType} — ${values.name.trim()}`
    )}&body=${encodeURIComponent(composeBody(values))}`;
    window.location.href = mailto;
    setSent(true);
    setLocked(true);
    cooldownRef.current = window.setTimeout(() => setLocked(false), 3000);
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-mint/25 bg-gradient-to-br from-mint/12 via-card to-lime/10 px-6 py-12 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.45)] sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mint/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-lime/25 blur-3xl"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Start a project
              </p>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Tell us what to build.{" "}
                <span className="font-display italic text-mint">We reply with a plan.</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                Fill in the inquiry form — it composes an email in your own mail app, so
                nothing you type is ever stored on this site. The person who reads it is
                the person who will build it.
              </p>

              <div className="mt-8 rounded-2xl border border-border bg-background/60 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  What happens next
                </p>
                <ol className="mt-3 space-y-3">
                  {NEXT_STEPS.map((step, i) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 font-mono text-[10px] text-mint">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground/90">{step.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={openMailApp}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  <Mail className="h-4 w-4 text-mint" aria-hidden="true" />
                  Plain email instead
                </button>
                <button
                  type="button"
                  onClick={copyAddress}
                  aria-live="polite"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                      Address copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy our address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl border border-mint/30 bg-card/80 p-6 shadow-xl backdrop-blur sm:p-8"
              >
                <fieldset>
                  <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    01 · About you
                  </legend>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-name" className={labelClass}>
                        Name *
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Juan Dela Cruz"
                        value={values.name}
                        onChange={(e) => set("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "inquiry-name-error" : undefined}
                        className={inputClass}
                      />
                      <FieldError id="inquiry-name-error" message={errors.name} />
                    </div>
                    <div>
                      <label htmlFor="inquiry-email" className={labelClass}>
                        Email *
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "inquiry-email-error" : undefined}
                        className={inputClass}
                      />
                      <FieldError id="inquiry-email-error" message={errors.email} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="inquiry-company" className={labelClass}>
                        Company or organization <span className="normal-case">(optional)</span>
                      </label>
                      <input
                        id="inquiry-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Who is this build for?"
                        value={values.company}
                        onChange={(e) => set("company", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="mt-8 border-t border-border pt-6">
                  <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    02 · Your project
                  </legend>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-projectType" className={labelClass}>
                        Project type *
                      </label>
                      <select
                        id="inquiry-projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={(e) => set("projectType", e.target.value)}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={errors.projectType ? "inquiry-projectType-error" : undefined}
                        className={cn(inputClass, "appearance-none bg-[length:1rem] pr-9")}
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239ca3af' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0.75rem center",
                        }}
                      >
                        <option value="" disabled>
                          Select a type…
                        </option>
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <FieldError id="inquiry-projectType-error" message={errors.projectType} />
                    </div>
                    <div>
                      <label htmlFor="inquiry-budget" className={labelClass}>
                        Estimated budget
                      </label>
                      <select
                        id="inquiry-budget"
                        name="budget"
                        value={values.budget}
                        onChange={(e) => set("budget", e.target.value)}
                        className={cn(inputClass, "appearance-none pr-9")}
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239ca3af' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0.75rem center",
                        }}
                      >
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="inquiry-deadline" className={labelClass}>
                        Preferred deadline <span className="normal-case">(optional)</span>
                      </label>
                      <input
                        id="inquiry-deadline"
                        name="deadline"
                        type="date"
                        min={today}
                        value={values.deadline}
                        onChange={(e) => set("deadline", e.target.value)}
                        aria-invalid={Boolean(errors.deadline)}
                        aria-describedby={errors.deadline ? "inquiry-deadline-error" : undefined}
                        className={inputClass}
                      />
                      <FieldError id="inquiry-deadline-error" message={errors.deadline} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="inquiry-description" className={labelClass}>
                        Project description *
                      </label>
                      <textarea
                        id="inquiry-description"
                        name="description"
                        rows={5}
                        placeholder="What should exist when this ships? Who uses it, what does it do, what does success look like?"
                        value={values.description}
                        onChange={(e) => set("description", e.target.value)}
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={errors.description ? "inquiry-description-error" : undefined}
                        className={cn(inputClass, "resize-y")}
                      />
                      <FieldError id="inquiry-description-error" message={errors.description} />
                    </div>
                  </div>
                </fieldset>

                <fieldset className="mt-8 border-t border-border pt-6">
                  <legend className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint">
                    03 · Extras
                  </legend>
                  <div className="mt-4 grid gap-4">
                    <div>
                      <label htmlFor="inquiry-references" className={labelClass}>
                        Reference websites or inspiration <span className="normal-case">(optional)</span>
                      </label>
                      <input
                        id="inquiry-references"
                        name="references"
                        type="text"
                        placeholder="Links you like — separate several with commas"
                        value={values.references}
                        onChange={(e) => set("references", e.target.value)}
                        aria-invalid={Boolean(errors.references)}
                        aria-describedby={errors.references ? "inquiry-references-error" : undefined}
                        className={inputClass}
                      />
                      <FieldError id="inquiry-references-error" message={errors.references} />
                    </div>
                    <div>
                      <label htmlFor="inquiry-notes" className={labelClass}>
                        Additional requirements <span className="normal-case">(optional)</span>
                      </label>
                      <textarea
                        id="inquiry-notes"
                        name="notes"
                        rows={3}
                        placeholder="Integrations, existing accounts, must-haves, nice-to-haves…"
                        value={values.notes}
                        onChange={(e) => set("notes", e.target.value)}
                        className={cn(inputClass, "resize-y")}
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Honeypot — hidden from humans, catnip for bots */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="inquiry-website">Website</label>
                  <input
                    id="inquiry-website"
                    name="website"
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
                        Your email app should have opened with the inquiry pre-filled.
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        Press send in your mail app and it lands in our inbox. Nothing was
                        stored on this site — the message travels from your mail app, not
                        from a server.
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
                          Edit the inquiry
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await copyText(`${STUDIO.email}\n\n${composeBody(values)}`);
                            setCopied(true);
                            if (timerRef.current !== null) window.clearTimeout(timerRef.current);
                            timerRef.current = window.setTimeout(() => setCopied(false), 2200);
                          }}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-4 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                              Inquiry copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              Copy inquiry text &amp; address
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                        Didn&apos;t open? Some devices need a mail app installed — use
                        “Copy inquiry text &amp; address” and paste it into any mail app.
                      </p>
                    </div>
                  ) : (
                    <>
                      <button
                        type="submit"
                        disabled={locked}
                        className={cn(
                          "group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-8",
                          locked && "cursor-not-allowed opacity-70 hover:translate-y-0"
                        )}
                      >
                        {locked ? "Opening your email app…" : "Send project inquiry"}
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        Pressing send opens your mail app with everything pre-filled — we
                        never see a draft until you actually send it. Reply time: same
                        day, usually within a few hours.
                      </p>
                    </>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
