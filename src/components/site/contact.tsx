"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Sparkles } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { STUDIO } from "@/lib/site";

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

const BRIEF_ITEMS = [
  "What you want to build and who it is for",
  "Any deadline or launch date you have in mind",
  "Rough budget range, so we scope to it",
] as const;

// Built at click time so the address never appears in the rendered page.
function buildMailto() {
  return `mailto:${STUDIO.email}?subject=${encodeURIComponent(
    MAIL_SUBJECT
  )}&body=${encodeURIComponent(MAIL_BODY)}`;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function openMailApp() {
    window.location.href = buildMailto();
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(STUDIO.email);
    } catch {
      const area = document.createElement("textarea");
      area.value = STUDIO.email;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-mint/25 bg-gradient-to-br from-mint/12 via-card to-lime/10 px-6 py-12 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.45)] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mint/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-lime/25 blur-3xl"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Start a project
              </p>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                One email is all it takes.{" "}
                <span className="font-display italic text-mint">
                  We write back with a plan.
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                No forms, no ticket queues. Hit the button and your mail app
                opens with everything pre-filled — the person who reads it is
                the person who will build it. We reply with a scope, a timeline
                and a number.
              </p>

              <div className="mt-8 rounded-2xl border border-border bg-background/60 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  What to put in your email
                </p>
                <ul className="mt-3 space-y-2">
                  {BRIEF_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-mint/30 bg-card/80 p-6 shadow-xl backdrop-blur sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Email the studio
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Our inbox opens straight from the button below — the address
                  is already filled in for you.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={openMailApp}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-mint px-6 text-sm font-semibold text-[#04130c] transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Write us an email
                  </button>
                  <button
                    type="button"
                    onClick={copyAddress}
                    aria-live="polite"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-6 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                        Copied to clipboard
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy our address instead
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  The first button opens your mail app with a subject and a
                  starter brief already filled in. We usually reply within a
                  day. Not a mail-app person?{" "}
                  <a
                    href={STUDIO.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-medium text-mint hover:underline"
                  >
                    Find us on GitHub
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
