import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/site/footer";
import { Navbar } from "@/components/site/navbar";
import { Reveal } from "@/components/site/reveal";
import { STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service — Viztech Studios",
  description:
    "The plain-language terms for working with Viztech Studios: quotations, payments, ownership, delivery, support and client responsibilities — written to be read, not skimmed past.",
  alternates: { canonical: "/terms/" },
};

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: "What these terms cover",
    paragraphs: [
      `These terms describe how ${STUDIO.legal} ("Viztech Studios", "the studio", "we") provides design and development services to clients, and what both sides can expect from each other. They apply to projects accepted after these terms were published. Where a signed project agreement says something different, the signed agreement wins.`,
      "Everything here is written in plain language on purpose. If any part is unclear, ask before signing — a term you don't understand is a term you shouldn't agree to.",
    ],
  },
  {
    heading: "Prices, quotations and scope",
    paragraphs: [
      "Prices displayed on this website — websites from ₱15,000, application development from ₱40,000, UI/UX design from ₱80,000 — are indicative starting points for typical builds. They are not offers, not fixed quotations, and not a promise that any particular project can be delivered at that price.",
      "A binding quotation is issued in writing after scoping, and it describes exactly what is included: features, pages, platforms, deliverables and the timeline. That quotation, once accepted, is the price you pay. Work outside the agreed scope is quoted separately as a written change order before it starts — never invoiced after the fact.",
    ],
  },
  {
    heading: "Payments",
    paragraphs: [
      "Projects begin with a 50% reservation payment; the remaining 50% is due on delivery. Longer projects are split into milestones, and each milestone payment follows work that has already shipped and been demoed.",
      "Third-party costs — domains, paid APIs, store registrations, premium infrastructure — are billed to you directly at cost, with no markup. They are your accounts and your property from day one.",
    ],
  },
  {
    heading: "Ownership and what you receive",
    paragraphs: [
      "On final payment, ownership of the project deliverables transfers to you: the source repository, the design files, the build pipelines and the documentation. Accounts created for the project (hosting, domains, distribution) are registered in your name or transferred to you.",
      "Until final payment, the studio retains ownership of all work product. The studio may reference completed projects in its portfolio unless you ask otherwise in writing.",
    ],
  },
  {
    heading: "Client responsibilities",
    paragraphs: [
      "You provide the materials the project needs — content, images, brand assets, accounts and decisions — when they are requested. Delays in feedback or materials shift delivery dates accordingly, and the studio will tell you when that happens.",
      "You confirm you have the rights to everything you supply. Feedback is consolidated per review round where possible; the number of included revision rounds is stated in the quotation, and further rounds are quoted as change orders.",
    ],
  },
  {
    heading: "Delivery, support and maintenance",
    paragraphs: [
      "Timeline estimates are given per project in the written quotation and assume prompt feedback and available materials. Every delivery includes 30 days of free fixes for defects in the agreed scope. After that window, support continues under a monthly retainer or on a per-request basis, as agreed in writing.",
      "Active clients receive access to the client portal by invitation — a private, encrypted page showing project status, milestones, deliverables and invoices. Portal data is published encrypted and can only be opened with the client's own access code; the studio can revoke or re-issue access at any time. Portal access does not replace the written quotation and project agreement.",
    ],
  },
  {
    heading: "Warranty and liability",
    paragraphs: [
      "The studio warrants that deliverables will substantially match the agreed scope, and fixes defects within the 30-day window at no charge. Beyond that, the studio's total liability for any claim related to a project is limited to the amount actually paid for that project. The studio is not liable for indirect or consequential losses, or for problems caused by third-party services, client-supplied materials, or changes made to the work by others.",
    ],
  },
  {
    heading: "Confidentiality",
    paragraphs: [
      "Both sides keep non-public project information confidential. The studio does not publish client materials, private communications or testimonials without written permission — which is also why no testimonials appear on this site yet.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "These terms may be updated as the studio grows; the current version is always the one published on this page, and it applies to projects accepted after its publication date. Dated versions are retained by the studio on request.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about these terms belong in the same place as project inquiries: the project wizard on the start page, or any of the contact options on the contact page. You will get a straight answer, in writing.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-mint">
              Terms of service
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              The deal, in plain language.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              How the studio works with clients: prices, payments, ownership, delivery and
              responsibilities — written to be read. Last updated November 29, 2026.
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
            <div className="rounded-3xl border border-mint/25 bg-mint/5 p-7">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Related reading: the{" "}
                <Link href="/privacy/" className="font-medium text-mint hover:underline">
                  privacy page
                </Link>{" "}
                explains what this site collects (nothing), and the{" "}
                <Link href="/pricing/" className="font-medium text-mint hover:underline">
                  pricing page
                </Link>{" "}
                explains how starting prices become fixed quotes.
              </p>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </div>
  );
}
