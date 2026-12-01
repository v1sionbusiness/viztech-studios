// Studio Journal — dated, real entries only.
// Categories (V4.0): Development Updates · Product Releases · Studio News ·
// Technical Articles · Project Stories · Tutorials & Insights.
// Publishing a new article = adding one object to POSTS. No page redesign needed.
// Never add fictional events or backdated announcements.

export type JournalSection = {
  heading?: string;
  paragraphs: string[];
};

export type JournalPost = {
  slug: string;
  title: string;
  date: string; // ISO date — the actual publication date
  category:
    | "Development Updates"
    | "Product Releases"
    | "Studio News"
    | "Technical Articles"
    | "Project Stories"
    | "Tutorials & Insights";
  excerpt: string;
  cover: string;
  coverAlt: string;
  minutes: number;
  sections: JournalSection[];
  // Portfolio project ids this article is genuinely about — rendered as
  // links on the article page. Only set where the relation is real.
  relatedProjects?: string[];
};

export const JOURNAL_CATEGORIES = [
  "All",
  "Development Updates",
  "Product Releases",
  "Studio News",
  "Technical Articles",
  "Project Stories",
  "Tutorials & Insights",
] as const;

export const POSTS: JournalPost[] = [
  {
    slug: "client-portal-live",
    title: "The client portal is live: real logins, encrypted project pages",
    date: "2026-11-29",
    category: "Product Releases",
    excerpt:
      "The portal we have been previewing honestly for two versions now exists: invited clients sign in with an Access ID and code, and their project page — encrypted with AES-256-GCM — opens only in their browser. A full account backend is included for when it is needed.",
    cover: "/screenshots/portal-live.jpg",
    coverAlt: "The Viztech Studios client portal sign-in, with Access ID and access code fields",
    minutes: 5,
    sections: [
      {
        paragraphs: [
          "When this site was rebuilt as version 3.0, the client portal page ended with a promise: no fake dashboards, no pretend logins — the portal would ship when the security behind it was real. Today it ships, in two forms, and both are in the repository right now.",
        ],
      },
      {
        heading: "What went live",
        paragraphs: [
          "Active clients receive a personal Access ID (it looks like VZ-4KP9QA) and an access code by email. On the portal page, those two open a private dashboard: live project status, milestones with progress, deliverables and staging links, announcements, invoice records and a full delivery history. Signing out clears the page; the data stays encrypted the whole time.",
          "This is not a preview. The page you reach after login is generated from the same project data the studio tracks internally, published per client and updated on every deploy.",
        ],
      },
      {
        heading: "How the security works",
        paragraphs: [
          "The interesting constraint: the studio site was a static export with no server and no database — and no appetite for a fake login screen. So the portal encrypts before it publishes. Each client's data is sealed with AES-256-GCM, and the key is derived from that client's access code with PBKDF2-SHA256 at 310,000 iterations. The encrypted file is public, but meaningless: the code never ships with the site, and decryption happens in the client's own browser, only after the correct code is entered. A wrong code cannot open the file — there is no deny button to hack around, because there is no server to ask.",
          "Codes are long and random — one hundred bits of entropy — so guessing is not a strategy. Revoking access is one step: re-encrypt the client's file with a new code, and the old one goes silent immediately. No cookies, no analytics, no tracking scripts are involved; the session lives in the page's memory and ends when the tab closes.",
        ],
      },
      {
        heading: "And the real backend?",
        paragraphs: [
          "The studio now runs a real backend as well: a Node API service with a MongoDB Atlas database, reachable on the same domain as the site. It gives the portal full per-client accounts — email and password, server-side sessions, an admin API for creating clients and issuing credentials. The portal page probes it automatically; when it answers, the login upgrades to account mode with no redesign.",
          "Why keep both? Because honesty has layers. The encrypted mode runs today, on infrastructure that costs nothing, with security we can explain end to end. The account mode adds password resets, admin dashboards and server-side revocation. Both modes share the same data shape and the same PBKDF2 parameters, so a client never notices which one is holding the door.",
        ],
      },
      {
        heading: "For clients",
        paragraphs: [
          "If we are building something together and you have not received your Access ID, check the project email — invites go out when work begins. Lost your code? Reply to any project email and a fresh one is issued in a minute. If you are considering a build, start a project and your page is created on day one.",
        ],
      },
    ],
  },
  {
    slug: "viztech-studios-3-1",
    title: "Website 3.1: a quieter design, a clearer voice",
    date: "2026-11-29",
    category: "Studio News",
    excerpt:
      "A refinement of the studio site rather than a redesign: a black, silver and neon-green identity, a founder introduction, a look inside the actual development work, case studies rewritten as documentation, and a leaner repository.",
    cover: "/screenshots/site-3-1-home.jpg",
    coverAlt: "The Viztech Studios 3.1 homepage: We build digital products with purpose, beside a real Aiserie Tracks screenshot",
    minutes: 4,
    sections: [
      {
        paragraphs: [
          "Version 3.0 of this site added pages. Version 3.1 is about tone. Two questions drove the revision: does this sound like a person wrote it, and does every claim on it point at something real?",
        ],
      },
      {
        heading: "The identity, settled",
        paragraphs: [
          "The palette is now the brand it was always reaching for: black, metallic silver, white, and one neon green — flat surfaces, hairline borders, no gradients doing the work of composition. The marquee, the floating glass chips and the glow orbs are gone. The hero now shows an actual screenshot of Aiserie Tracks instead of a decorative mockup: if the point of the site is that we build real things, the first screen should be one.",
          "The logo mark was flattened to a single green tile — same V, same vertex node, less shine.",
        ],
      },
      {
        heading: "The people and the work",
        paragraphs: [
          "There is now a founder introduction on the studio page — editable data, no invented biography, and a clearly labelled placeholder where a photograph will go. And a new section, Inside Viztech, shows the development work behind the claims: the release history, the deploy pipeline, the code of the inquiry wizard, a real build in a terminal, and the mobile passes every layout gets before shipping.",
          "Case studies were rewritten as development documentation: introduction, objective, challenge, approach, design and development, features, technical implementation, final result, screenshots, live link. Same information as before — less essay, more record. Aiserie Tracks' study now traces the improvements across its actual releases, from the v4.0.0 crash fix to the v4.5.0 tab-rail repair.",
        ],
      },
      {
        heading: "A leaner repository",
        paragraphs: [
          "The studio's repository also got the same treatment: 55 unused dependencies removed, scaffold files and template components deleted, and the project re-documented as what it is — a small, focused Next.js site with a release-sync script that pulls product versions straight from GitHub at every build. Fewer moving parts, same functionality, one workflow that still deploys itself on every push.",
        ],
      },
    ],
  },
  {
    slug: "viztech-studios-3-0",
    title: "Website 3.0: the digital studio experience",
    date: "2026-11-29",
    category: "Studio News",
    excerpt:
      "Viztech Studios 3.0 is live: a full multi-page studio platform — portfolio, product showcase, services, process, pricing, journal, partnerships and a seven-step quotation system — with verified release data wired straight from GitHub.",
    cover: "/screenshots/site-3-0-home.jpg",
    coverAlt: "The Viztech Studios 3.0 homepage: We turn ideas into digital products, with a phone preview of Aiserie Tracks",
    minutes: 5,
    sections: [
      {
        paragraphs: [
          "The studio site has grown again. Version 1.0 was a portfolio card. Version 2.0 added case studies, honest pricing and this journal. Version 3.0 — live today at viztechstudios.online — is a complete studio platform, and it was built on one rule: nothing on it that isn't real.",
        ],
      },
      {
        heading: "What is new",
        paragraphs: [
          "The single page became a full platform. Work, Services, Studio, Process, Pricing, Journal and Contact each get a dedicated page now, plus three that are new: Built by Viztech (the products the studio develops and maintains itself, starting with Aiserie Tracks), Partnerships (a proper channel for collaboration proposals), and a Start-a-project wizard — a seven-step guided inquiry that assembles a structured project brief.",
          "Two things were non-negotiable while building it. First, version honesty: the Aiserie Tracks version, release date and download link on this site are fetched from the GitHub Releases API at every deploy, so they can never quietly go stale. Second, delivery honesty: the wizard composes the brief into your own email app — nothing is stored, nothing is pretended. When a backend that can accept submissions exists, the button will say so.",
        ],
      },
      {
        heading: "The client portal, previewed honestly",
        paragraphs: [
          "A client portal — logins, project dashboards, milestones, deliverables, invoices — is designed and on the roadmap. It is not live, and we refuse to fake it: the portal page describes exactly what is planned and why it is not here yet (it needs real authentication and a database, which this deliberately static site does not have). It will launch with invited clients when the infrastructure is ready.",
        ],
      },
      {
        heading: "Same identity, sharper execution",
        paragraphs: [
          "The brand is unchanged — the jungle-green palette, the mint, the serif italics — but every page got the editorial treatment: large type, structured grids, real screenshots in device frames, and motion that only runs where it helps. A refreshed logo mark leads the new identity, and the whole site still ships as a static export with zero monthly hosting cost.",
        ],
      },
      {
        heading: "Where to poke at it",
        paragraphs: [
          "Start with the homepage, open a case study, run the wizard, and check the Built by Viztech page — the version number there is whatever GitHub says it is, the day you look. Found something off? The contact page is one click away.",
        ],
      },
    ],
  },
  {
    slug: "inquiry-wizard-without-backend",
    title: "Shipping a real inquiry form — with or without a backend",
    date: "2026-11-29",
    category: "Development Updates",
    excerpt:
      "The wizard was built to deliver real inquiries from a static site with no server — without storing, faking or leaking anything. Now it carries a real submission endpoint too.",
    cover: "/screenshots/site-3-0-wizard.jpg",
    coverAlt: "The Viztech Studios project inquiry wizard, step one: choose a service",
    minutes: 4,
    sections: [
      {
        paragraphs: [
          "This site started life as a static export: fast, free to host, and with no backend at all. That last part is a problem when a client wants an inquiry form, because most forms POST to a server. There are three honest ways to solve this: rent a server, use a third-party form service, or use the one network client every visitor already has — their email app. The wizard was built the third way first.",
        ],
      },
      {
        heading: "Why not a form service",
        paragraphs: [
          "Form services work, but each adds a dependency, a privacy surface and usually a subscription. For a studio whose own product pitches zero-cost infrastructure and on-device privacy, routing visitor data through a third-party inbox service would sit oddly with the story we tell. So the site uses the visitor's own mail client as the transport: the wizard assembles the brief and hands it to the mail app pre-filled, from the visitor's device, with their explicit send action. Nothing touches a third-party service — the brief moves straight from the visitor's device into their own email app.",
        ],
      },
      {
        heading: "How the wizard works",
        paragraphs: [
          "Seven steps: service, description, features, budget, timeline, contact details, review. Each step validates in the browser — required fields, email format, minimum description length — and the draft is saved to the device's local storage as you go, so an accidental refresh does not eat your work. The final review shows the structured brief exactly as it will be delivered: service, features, budget range, timeline, contact details.",
          "Pressing send does one of two honest things. When the studio's API answers, the brief is submitted directly and the confirmation shows a reference number (VZ-INQ-…) you can quote in any conversation. When no API answers, the wizard builds a mailto link at click time — never before — and opens the visitor's email app with everything pre-filled. There is a copy-to-clipboard path for devices without a mail app, a cooldown that prevents accidental double-submission, and a honeypot field that bots fill and humans never see. The confirmation always tells you which path is carrying the inquiry.",
        ],
      },
      {
        heading: "The one thing we will not do",
        paragraphs: [
          "Pretend. A form that shows a success animation while the message silently dies — or worse, gets stored in a database nobody reads — is a broken form wearing a costume. The submission endpoint now exists, and briefs land in the studio's own database where they show up in the admin dashboard with their reference number; the mail-app path stays as the honest fallback for the moments the API is asleep or unreachable. Whichever path carries the inquiry, the confirmation says so.",
        ],
      },
    ],
  },
  {
    slug: "aiserie-tracks-v4-5-0",
    title: "Aiserie Tracks v4.5.0 — the bottom rail, the Ledger A and a calmer launch",
    date: "2026-11-28",
    category: "Product Releases",
    excerpt:
      "A repair-and-craft update: the tab rail can no longer lose a stacking fight on Android, the icon is redrawn as the Ledger A, and the whole launch sequence now looks finished on every platform.",
    cover: "/screenshots/aiserie-app-wallets.jpg",
    coverAlt: "Aiserie Tracks wallets screen with the official GCash card",
    minutes: 4,
    relatedProjects: ["aiserie-app"],
    sections: [
      {
        paragraphs: [
          "v4.5.0 went out on November 28, 2026 as a signed APK on GitHub Releases. It is a repair-and-craft update, aimed squarely at what testers felt on real devices: a bottom rail that vanished, a launch experience that looked unfinished, and an app icon that never seemed to change. Everything in this release is visible the moment you update.",
        ],
      },
      {
        heading: "The bottom rail always shows now",
        paragraphs: [
          "The strangest bug reports are the ones where the bug is not a crash but an illusion. On Android's new architecture, the screens layer carries explicit z-index values of its own while the tab rail had none — so the device could stack the opaque screen canvas over the rail, hiding HOME · WALLETS · + · REPORTS · FINANCE while taps still fell through to them. Buttons that were \"missing\" but still clickable.",
          "The fix is deliberately boring: the rail now carries an explicit, deterministic z (index plus elevation, scoped to its own layer so modals, sheets and toasts are untouched). The rail can no longer lose a stacking fight on any platform or device.",
        ],
      },
      {
        heading: "One mark everywhere",
        paragraphs: [
          "The icon is redrawn from scratch as the Ledger A — one geometric A on a deep pine field with a single mango-gold node at the apex, the track's peak. The old orbit-ring-plus-sparkle composition is gone. Every launcher layer is rebuilt: legacy icon, adaptive foreground, background and monochrome (Android 13+ themed icons included), plus 192 and 512 maskable web icons and the iOS apple-touch icon.",
          "The same mark now leads the whole identity: boot curtain, PWA install icon and browser favicon. If your launcher cached the old artwork, a device restart makes it re-read.",
        ],
      },
      {
        heading: "A launch that looks finished",
        paragraphs: [
          "The old splash had a light mint background baked into it — a square sticker floating on the deep green launch screen. The new native splash is a transparent glyph designed for the jungle canvas. The boot curtain lost the orbiting satellite, the three ticks and the sheen sweep; what remains is the monogram settling onto a frosted tile, the wordmark, and one honest progress line. Boot is roughly 15% shorter with a 1.25-second curtain minimum, and completely loop-free.",
          "The PWA got the same treatment: instead of sitting on a bare background while the bundle downloaded, it now paints an inline, theme-aware splash the moment it opens.",
        ],
      },
      {
        heading: "Where to get it",
        paragraphs: [
          "v4.5.0 is the current stable release. Android users can grab the signed APK from the v4.5.0 release page on GitHub; iPhone users can install the PWA from the app's website. As always, the full release notes live on the release page, and the next update is already being shaped by what testers send back.",
        ],
      },
    ],
  },
  {
    slug: "indulge-playas-club-notes",
    title: "Building Indulge Playas Club: a storefront designed for drop day",
    date: "2026-11-29",
    category: "Project Stories",
    excerpt:
      "Why IPC's storefront is hand-built HTML instead of a commerce platform, how IPC Pay's QR checkout works, and what a black-and-white brand has to do with any of it.",
    cover: "/screenshots/ipc-hero.jpg",
    coverAlt: "Indulge Playas Club storefront hero in black and white",
    minutes: 5,
    relatedProjects: ["ipc"],
    sections: [
      {
        paragraphs: [
          "Indulge Playas Club sells clothing the hard way: small, numbered batches that sell out in bursts. That single fact shaped most of the storefront — because a drop is not a catalogue, it is an event, and the software has to survive an event.",
        ],
      },
      {
        heading: "The brief, in one line",
        paragraphs: [
          "Build a store that feels like the clothing. IPC's identity is strict black and white — heavy uppercase type, product photography doing the talking, nothing decorative. The temptation with e-commerce templates is that they arrive pre-decorated: gradients, badges, upsell banners. Stripping a template back to monochrome is harder than building clean, so we built clean: hand-written HTML, CSS and JavaScript, served from Render, no commerce platform underneath.",
        ],
      },
      {
        heading: "Commerce that matches how Manila pays",
        paragraphs: [
          "The payment flow is the most Manila thing in the project. Plenty of customers here pay from e-wallet and bank apps by scanning a QR — and for a small label, having a human verify the payment is normal, trusted and free. IPC Pay works exactly that way: the store generates a per-order QR in the browser with a JavaScript QR library, the customer pays from whatever app they already use, and the IPC team verifies and marks the order paid. No gateway fees shaving the margin on every drop.",
          "Around that checkout sit the parts a real store needs: accounts with membership tiers from ROOKIE to HOMIE to OG to VIP, carts and order history, and shipping rates that resolve by location — a flat rate for Metro Manila, zone-based rates elsewhere in the country.",
        ],
      },
      {
        heading: "What shipped",
        paragraphs: [
          "The store is live at indulgeplayasclub.onrender.com, running real drops: numbered pieces under \"FRESH OFF THE RUN\", the QR checkout, the tiers, the zones. It absorbs release-night bursts without a heavy stack behind it, which was the actual requirement — not feature parity with Shopify, but a storefront that sells out a batch and opens the next one without drama.",
        ],
      },
      {
        heading: "What we took from it",
        paragraphs: [
          "Three lessons carry over to every client project: match the checkout to how customers already pay, not to how platforms wish they paid; design the drop-day traffic spike as the happy path, not the exception; and never let a template speak louder than the brand. If your label needs a store like this, the inquiry form on this site is the way in.",
        ],
      },
    ],
  },
  {
    slug: "viztech-studios-2-0",
    title: "Website 2.0: case studies, honest pricing and this journal",
    date: "2026-11-29",
    category: "Studio News",
    excerpt:
      "The site grew up: real screenshots, dedicated case studies, starting prices written honestly, a proper inquiry form and a journal we will actually keep writing.",
    cover: "/og.jpg",
    coverAlt: "Viztech Studios website open graph card",
    minutes: 3,
    sections: [
      {
        paragraphs: [
          "This website started as a portfolio with three cards and a contact button. It worked, but it answered only one of the three questions a potential client has: what has Viztech built? The other two — what exactly do you do, and how do I work with you — needed real answers, not buttons.",
        ],
      },
      {
        heading: "What is new",
        paragraphs: [
          "Every project on the work list now leads to a dedicated case study: the challenge, the solution, the process, the tech and where the project stands today, with actual screenshots captured from the live products. The services section spells out the three disciplines and what each includes, and the pricing section states the starting prices — websites from ₱15,000, applications from ₱40,000, UI/UX design from ₱80,000 — clearly labelled as starting points, not fixed quotes.",
          "There is a proper inquiry form now: nine fields, validated, with a preview of exactly what happens when you press send. This journal exists for development updates, product announcements and behind-the-scenes notes. And a privacy page documents what the site collects — which is nothing.",
        ],
      },
      {
        heading: "How we price, honestly",
        paragraphs: [
          "The prices on this site are starting points for typical builds, not guaranteed quotations. That is not hedging — it is how good software scoping works. A landing page and a storefront are both \"websites\", but they are different weeks of work. We scope first, then hand you a fixed quote in writing, and that quote is the number you pay. The listed prices just tell you where conversations start.",
        ],
      },
      {
        heading: "What is next",
        paragraphs: [
          "On the product side, Aiserie Tracks keeps its release cadence — v4.5.0 shipped the day before this post. On the studio side, we are taking on new client builds: websites, Android applications and interface design. If you have something that should ship, the inquiry form is one scroll away.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): JournalPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getSortedPosts(): JournalPost[] {
  return [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getRelated(slug: string, count = 2): JournalPost[] {
  const post = getPost(slug);
  // Same-category posts first, then most recent — always truthful neighbours.
  return getSortedPosts()
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aMatch = post && a.category === post.category ? 1 : 0;
      const bMatch = post && b.category === post.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, count);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
