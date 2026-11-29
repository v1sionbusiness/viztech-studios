export type JournalSection = {
  heading?: string;
  paragraphs: string[];
};

export type JournalPost = {
  slug: string;
  title: string;
  date: string; // ISO date — the actual publication date
  category: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  minutes: number;
  sections: JournalSection[];
};

export const POSTS: JournalPost[] = [
  {
    slug: "aiserie-tracks-v4-5-0",
    title: "Aiserie Tracks v4.5.0 — the bottom rail, the Ledger A and a calmer launch",
    date: "2026-11-28",
    category: "Release",
    excerpt:
      "A repair-and-craft update: the tab rail can no longer lose a stacking fight on Android, the icon is redrawn as the Ledger A, and the whole launch sequence now looks finished on every platform.",
    cover: "/screenshots/aiserie-app-wallets.jpg",
    coverAlt: "Aiserie Tracks wallets screen with the official GCash card",
    minutes: 4,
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
    category: "Project notes",
    excerpt:
      "Why IPC's storefront is hand-built HTML instead of a commerce platform, how IPC Pay's QR checkout works, and what a black-and-white brand has to do with any of it.",
    cover: "/screenshots/ipc-hero.jpg",
    coverAlt: "Indulge Playas Club storefront hero in black and white",
    minutes: 5,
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
    category: "Studio",
    excerpt:
      "The site grew up: real screenshots, dedicated case studies, starting prices written honestly, a proper inquiry form and a journal we will actually keep writing.",
    cover: "/og.jpg",
    coverAlt: "Viztech Studios website 2.0 open graph card",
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
  return getSortedPosts()
    .filter((p) => p.slug !== slug)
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
