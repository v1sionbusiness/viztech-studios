"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { STUDIO, studioEmail } from "@/lib/site";
import { cn } from "@/lib/utils";

// Assembled at click time so the address never appears in the rendered page,
// the page source, or any static export.
function buildMailto(subject = "Project inquiry for Viztech Studios", body?: string) {
  const lines = body ?? [
    "Hi Viztech Studios,",
    "",
    "I want to build: (app / website / UI design)",
    "Who it is for:",
    "Timeline and budget:",
    "",
    "Thanks!",
  ].join("\n");
  return `mailto:${studioEmail()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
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

/**
 * The studio's email actions: open the visitor's mail app with a pre-filled
 * draft, or copy the address to the clipboard. The address is never rendered.
 */
export function EmailActions({
  subject,
  body,
  size = "md",
  className,
}: {
  subject?: string;
  body?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copyAddress() {
    await copyText(studioEmail());
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  }

  const height = size === "sm" ? "h-9 px-3.5 text-xs" : "h-11 px-5 text-sm";

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <button
        type="button"
        onClick={() => {
          window.location.href = buildMailto(subject, body);
        }}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 font-semibold text-foreground transition-colors hover:bg-accent",
          height
        )}
      >
        <Mail className="h-4 w-4 text-mint" aria-hidden="true" />
        Email the studio
      </button>
      <button
        type="button"
        onClick={copyAddress}
        aria-live="polite"
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 font-semibold text-foreground transition-colors hover:bg-accent",
          height
        )}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-mint" aria-hidden="true" />
            Address copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy address
          </>
        )}
      </button>
    </div>
  );
}
