"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PhoneFrame } from "@/components/site/frames";
import { STUDIO_STATS } from "@/lib/site";
import { LATEST_RELEASE } from "@/lib/releases";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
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
            We build digital products{" "}
            <span className="font-display italic text-mint">with purpose.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            From applications to websites, Viztech Studios turns ideas into practical
            digital experiences through design, development, and continuous improvement.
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
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold transition-colors hover:bg-accent"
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
          <div className="mx-auto w-[252px] sm:w-[272px]">
            <PhoneFrame
              src="/screenshots/aiserie-app-home.jpg"
              alt="Aiserie Tracks home screen: safe-to-spend total, month overview and recent transactions from the live app"
              priority
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-muted-foreground">
              <span className="text-foreground/80">Aiserie Tracks</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-mint" />
              <span className="text-mint">{LATEST_RELEASE.tag}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-mint" />
              <span>actual app screen</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
