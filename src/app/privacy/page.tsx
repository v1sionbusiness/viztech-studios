import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy — Viztech Studios",
  description:
    "What the Viztech Studios website collects (nothing), how the inquiry form works through your own mail app, and the third parties involved in serving this site.",
  alternates: { canonical: "/privacy/" },
};

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "The short version",
    paragraphs: [
      "This website does not collect, store or transmit your personal data. There is no analytics tracker, no advertising pixel, no cookie banner — because there are no cookies set by us. Nothing you do on this site is sent to a Viztech Studios server, because this site does not run one.",
    ],
  },
  {
    heading: "The inquiry form",
    paragraphs: [
      "The project inquiry form does not submit anything to a server. When you press \"Send project inquiry\", your browser composes an email in your own mail app with your answers pre-filled. The message is sent by your email provider, from your account, to ours — exactly as if you had written it yourself.",
      "That also means we only ever receive what you choose to put in the form and the email it produces. If you change your mind before pressing send in your mail app, nothing has gone anywhere.",
    ],
  },
  {
    heading: "Local preferences and the wizard draft",
    paragraphs: [
      "This site stores only two things, both in your browser's local storage on your own device: your light/dark theme preference, and — if you use the project wizard — a draft of your answers so an accidental refresh does not eat your work. The draft is written by your browser, read by your browser, and never transmitted anywhere. The “Clear saved draft” button (or clearing your browser data) removes it permanently.",
      "If you use the wizard's copy buttons, the brief or the studio's email address is placed on your clipboard at your request — also entirely on your device.",
    ],
  },
  {
    heading: "Third parties involved in serving this site",
    paragraphs: [
      "This site is served as static files by GitHub Pages (GitHub, Inc.) under the custom domain viztechstudios.online. GitHub may log standard request data such as IP address and user agent for security and availability — see GitHub's own privacy statement for details.",
      "The site links to external projects and profiles, including GitHub repositories, the Aiserie Tracks website and PWA, and the Indulge Playas Club storefront. Those destinations have their own privacy practices; we encourage you to read them before using those products.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about this page, or anything else? Use the project wizard on the start page, or the copy-address button in the contact section, which places our email address on your clipboard at your request. We deliberately do not print the address as text — it is how we keep automated spam out of an inbox that answers real clients.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Privacy
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              What we collect: nothing.
            </h1>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Last updated: November 29, 2026
            </p>
          </Reveal>

          <div className="mt-12 space-y-10">
            {SECTIONS.map((section) => (
              <Reveal key={section.heading}>
                <section>
                  <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)} className="text-[15px] leading-relaxed text-muted-foreground">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="rounded-3xl border border-border bg-card/50 p-6 text-sm leading-relaxed text-muted-foreground">
              You can find the studio on{" "}
              <a
                href={STUDIO.github}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-mint hover:underline"
              >
                GitHub
              </a>{" "}
              or{" "}
              <Link href="/#contact" className="font-medium text-mint hover:underline">
                start a project
              </Link>{" "}
              from the main page.
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
