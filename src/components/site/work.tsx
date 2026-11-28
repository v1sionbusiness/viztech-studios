import { ArrowUpRight, Check } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { PROJECTS } from "@/lib/site";
import { cn } from "@/lib/utils";

function AiserieVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#06110b] p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-mint/25 blur-3xl" />
      <div className="relative flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-mint to-lime text-lg font-bold text-[#04130c] shadow-lg">
          A
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Aiserie Tracks</p>
          <p className="text-xs text-white/50">Personal finance tracker</p>
        </div>
        <span className="ml-auto rounded-full bg-mint/15 px-2.5 py-1 text-[10px] font-medium text-mint ring-1 ring-mint/25">
          v4.4.0
        </span>
      </div>

      <div className="relative mt-5 grid grid-cols-3 gap-2">
        {["GCash", "Maya", "BPI"].map((w) => (
          <div
            key={w}
            className="flex h-14 flex-col items-center justify-center gap-1 rounded-xl bg-white/6 ring-1 ring-white/10"
          >
            <span className="h-5 w-5 rounded-md bg-white/15" />
            <span className="text-[9px] text-white/55">{w}</span>
          </div>
        ))}
      </div>
      <p className="relative mt-2 text-right text-[9px] text-white/35">+19 more tiles</p>

      <div className="relative mt-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-white/45">Safe to spend</p>
            <p className="text-xl font-semibold text-white">₱12,480.00</p>
          </div>
          <span className="rounded-full bg-mint/15 px-2 py-1 text-[9px] font-medium text-mint">
            This month
          </span>
        </div>
        <div className="mt-3 flex h-12 items-end gap-1">
          {[30, 55, 42, 70, 48, 88, 60].map((h, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 rounded-sm",
                i === 5 ? "bg-gradient-to-t from-mint to-lime" : "bg-white/10"
              )}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      <div className="relative mt-3 flex flex-wrap gap-1.5">
        {["Receipt OCR", "PIN lock", "Backup & restore", "Offline"].map((c) => (
          <span
            key={c}
            className="rounded-full bg-white/6 px-2.5 py-1 text-[9px] text-white/60 ring-1 ring-white/10"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function SiteVisual() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a1511]">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <div className="flex gap-1.5">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="ml-1 flex-1 rounded-md bg-white/8 px-3 py-1 text-[10px] text-white/45">
          aiserie-tracks-site.onrender.com
        </div>
      </div>

      <div className="relative bg-[#0b2318] p-5 sm:p-6">
        <div className="pointer-events-none absolute -left-10 top-10 h-48 w-48 rounded-full bg-mint/20 blur-3xl" />
        <div className="relative flex items-center gap-2">
          <span className="h-5 w-5 rounded-md bg-gradient-to-br from-mint to-lime" />
          <span className="text-[10px] font-medium text-white/70">Aiserie Tracks</span>
          <div className="ml-auto flex gap-3 text-[9px] text-white/40">
            <span>Features</span>
            <span>Wallets</span>
            <span>FAQ</span>
          </div>
        </div>

        <div className="relative mt-6 grid grid-cols-5 gap-4">
          <div className="col-span-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-mint">
              Jungle-green finance
            </p>
            <p className="mt-2 text-lg font-semibold leading-tight text-white">
              Money, without the noise.
            </p>
            <p className="mt-2 text-[10px] leading-relaxed text-white/50">
              Track every wallet, scan receipts on-device and keep your records to
              yourself. No account required.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-[10px] font-semibold text-[#04130c]">
              Download APK
            </span>
          </div>

          <div className="col-span-2">
            <div className="ml-auto w-full max-w-[92px] rounded-2xl border border-white/15 bg-[#06110b] p-1.5">
              <div className="rounded-xl bg-gradient-to-b from-[#0e2b1d] to-[#08140f] p-2">
                <p className="text-[7px] text-white/40">Safe to spend</p>
                <p className="text-[10px] font-semibold text-white">₱12,480</p>
                <div className="mt-1.5 flex h-6 items-end gap-0.5">
                  {[40, 65, 50, 80].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-mint/70"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="h-2 rounded bg-white/10" />
                  <div className="h-2 rounded bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-5 flex flex-wrap gap-1.5">
          {["Zero build step", "GitHub Pages", "Docker ready"].map((c) => (
            <span
              key={c}
              className="rounded-full bg-white/8 px-2.5 py-1 text-[9px] text-white/55 ring-1 ring-white/10"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StoreVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/40">
          Indulge Playas Club
        </span>
        <span className="rounded-full border border-white/20 px-2.5 py-1 text-[9px] text-white/60">
          Est. 2023
        </span>
      </div>

      <p className="relative mt-4 text-[26px] font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-3xl">
        Strictly for
        <br />
        playas only.
      </p>

      <div className="relative mt-5 grid grid-cols-3 gap-2">
        {[
          ["TEE", "#d9d9d9"],
          ["CREWNECK", "#a8a8a8"],
          ["CAP", "#6f6f6f"],
        ].map(([label, tone]) => (
          <div key={label} className="rounded-xl bg-white/5 p-1.5 ring-1 ring-white/10">
            <div
              className="h-16 rounded-lg"
              style={{
                background: `linear-gradient(160deg, ${tone}, #1c1c1c)`,
              }}
            />
            <p className="mt-1.5 text-center text-[8px] tracking-[0.15em] text-white/55">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {["ROOKIE", "HOMIE", "OG", "VIP"].map((tier, i) => (
          <span
            key={tier}
            className={cn(
              "rounded-full px-2.5 py-1 text-[9px] font-medium tracking-[0.12em]",
              i === 3
                ? "bg-white text-black"
                : "bg-white/8 text-white/60 ring-1 ring-white/10"
            )}
          >
            {tier}
          </span>
        ))}
      </div>

      <div className="relative mt-4 flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
        <span className="text-[9px] text-white/50">IPC Pay · QR checkout</span>
        <span className="text-[9px] font-medium text-white/75">Manual verification</span>
      </div>
    </div>
  );
}

const VISUALS = {
  "aiserie-app": AiserieVisual,
  "aiserie-site": SiteVisual,
  ipc: StoreVisual,
} as const;

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Selected work
            </p>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Shipped, not shelved.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Three builds, three different problems: a cross-platform app, the marketing
            site that sells it, and a storefront that has to survive a drop.
          </p>
        </Reveal>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {PROJECTS.map((project, i) => {
            const Visual = VISUALS[project.id as keyof typeof VISUALS];
            const flip = i % 2 === 1;
            return (
              <Reveal key={project.id}>
                <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className={cn("lg:col-span-6", flip && "lg:order-2")}>
                    <Visual />
                  </div>

                  <div className={cn("lg:col-span-6", flip && "lg:order-1")}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {project.index}
                      </span>
                      <span className="h-px w-8 bg-border" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                        {project.kind}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {project.blurb}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {project.facts.map((fact) => (
                        <li key={fact} className="flex gap-2.5 text-sm text-foreground/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                          {fact}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-card/60 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
