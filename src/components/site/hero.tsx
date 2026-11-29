"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Wifi } from "lucide-react";

import { STUDIO, STUDIO_STATS } from "@/lib/site";
import { LATEST_RELEASE } from "@/lib/releases";

const bars = [34, 52, 40, 68, 58, 84, 62];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background: "radial-gradient(closest-side, var(--glow), transparent 72%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            Independent technology &amp; digital product studio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.35rem]"
          >
            We turn ideas into{" "}
            <span className="font-display italic text-mint">digital products.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Viztech Studios designs and builds applications, websites, and digital
            experiences made to work in the real world — designed, engineered,
            launched and maintained by one team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/work/"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Explore our work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/start/"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/60 px-6 text-sm font-semibold backdrop-blur transition-colors hover:bg-accent"
            >
              Start a project
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 sm:grid-cols-4"
          >
            {STUDIO_STATS.map((stat) => {
              const external = stat.href.startsWith("http");
              return (
                <Link
                  key={stat.label}
                  href={stat.href}
                  {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  className="group flex flex-col"
                >
                  <dt className="order-last mt-1 text-[11px] leading-snug text-muted-foreground transition-colors group-hover:text-foreground">
                    {stat.label}
                  </dt>
                  <dd className="text-2xl font-semibold tracking-tight text-mint transition-transform group-hover:-translate-y-0.5">
                    {stat.value}
                  </dd>
                </Link>
              );
            })}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[420px] lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-[40px] bg-[radial-gradient(circle_at_30%_20%,rgba(74,222,128,0.35),transparent_60%)] blur-2xl"
          />

          <div className="relative mx-auto w-[268px] sm:w-[292px]">
            <div className="rounded-[40px] border border-white/15 bg-[#050c08] p-[7px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <div className="relative overflow-hidden rounded-[33px] bg-[#07130d] pb-4">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(74,222,128,0.28),transparent_55%)]" />

                {/* status bar */}
                <div className="relative flex items-center justify-between px-5 pt-3 text-[10px] font-medium text-white/80">
                  <span>9:41</span>
                  <span className="h-5 w-16 rounded-full bg-black" />
                  <span className="flex items-center gap-1">
                    <Wifi className="h-3 w-3" />
                    <span className="h-2.5 w-5 rounded-sm border border-white/50">
                      <span className="block h-full w-4/5 rounded-sm bg-mint" />
                    </span>
                  </span>
                </div>

                {/* greeting */}
                <div className="relative mt-4 px-5">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">
                    Good morning, Aiserie
                  </p>
                  <p className="mt-1 text-[11px] text-white/60">Safe to spend</p>
                  <p className="text-[30px] font-semibold tracking-tight text-white">
                    ₱12,480<span className="text-white/45">.00</span>
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-full bg-mint/15 px-2.5 py-1 text-[10px] font-medium text-mint ring-1 ring-mint/25">
                      In ₱8,200
                    </span>
                    <span className="rounded-full bg-[#fb7185]/15 px-2.5 py-1 text-[10px] font-medium text-[#fda4af] ring-1 ring-[#fb7185]/25">
                      Out ₱3,140
                    </span>
                  </div>
                </div>

                {/* chart */}
                <div className="relative mt-5 px-5">
                  <div className="flex h-[54px] items-end gap-1.5">
                    {bars.map((h, i) => (
                      <div key={i} className="flex h-full flex-1 items-end">
                        <div
                          className={
                            i === 5
                              ? "w-full rounded-md bg-gradient-to-t from-mint to-lime"
                              : "w-full rounded-md bg-white/12"
                          }
                          style={{ height: `${h}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-1.5 flex justify-between text-[8px] text-white/35">
                    {["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"].map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </div>

                {/* wallets */}
                <div className="relative mt-4 px-5">
                  <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Wallets
                  </p>
                  <div className="flex gap-2">
                    {["GC", "MY", "BPI"].map((w) => (
                      <div
                        key={w}
                        className="flex h-9 flex-1 items-center justify-center rounded-xl bg-white/8 text-[9px] font-semibold text-white/75 ring-1 ring-white/10"
                      >
                        {w}
                      </div>
                    ))}
                  </div>
                </div>

                {/* transactions */}
                <div className="relative mt-4 space-y-1.5 px-5">
                  {[
                    ["Groceries", "− ₱640.00"],
                    ["Salary", "+ ₱28,000.00"],
                  ].map(([label, amount]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-xl bg-white/6 px-3 py-2 ring-1 ring-white/8"
                    >
                      <span className="text-[10px] text-white/75">{label}</span>
                      <span
                        className={
                          amount.startsWith("+")
                            ? "text-[10px] font-semibold text-mint"
                            : "text-[10px] text-white/60"
                        }
                      >
                        {amount}
                      </span>
                    </div>
                  ))}
                </div>

                {/* tab rail */}
                <div className="relative mt-4 flex justify-around px-6 pt-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <span
                        className={
                          i === 0
                            ? "h-1.5 w-6 rounded-full bg-mint"
                            : "h-1.5 w-1.5 rounded-full bg-white/25"
                        }
                      />
                      <span className="h-1 w-1 rounded-full bg-white/15" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* floating chips */}
            <div className="glass absolute -right-40 top-14 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 lg:flex">
              <ShieldCheck className="h-4 w-4 text-mint" />
              <div className="leading-tight">
                <p className="text-[11px] font-semibold">Signed APK</p>
                <p className="text-[10px] text-muted-foreground">
                  {LATEST_RELEASE.tag} · GitHub Release
                </p>
              </div>
            </div>

            <div className="glass absolute -left-36 bottom-24 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 lg:flex">
              <Sparkles className="h-4 w-4 text-lime" />
              <div className="leading-tight">
                <p className="text-[11px] font-semibold">On-device only</p>
                <p className="text-[10px] text-muted-foreground">No cloud. No trackers.</p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Featured product · {STUDIO.name} builds Aiserie Tracks
          </p>
        </motion.div>
      </div>
    </section>
  );
}
