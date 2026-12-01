// Central studio facts for Viztech Studios.
// Only verifiable information lives here — no invented history, headcounts or claims.

export const STUDIO = {
  name: "Viztech Studios",
  legal: "Viztech Studios",
  tagline: "We turn ideas into digital products.",
  headline: "Small studio. Full stack. Shipped.",
  // Stored as parts and assembled at click time by studioEmail() — the
  // address never appears as a contiguous string in page HTML or JS bundles.
  site: "https://viztechstudios.online",
  github: "https://github.com/ViztechStudios",
  githubOrgHandle: "ViztechStudios",
  positioning:
    "Viztech Studios is an independent technology and digital product studio specializing in application development, website development, UI/UX design and digital experiences — for its own products and for clients.",
  intro:
    "An independent technology studio that designs, builds, launches and maintains digital products. One team owns the whole stack: product thinking, interface design, engineering, release management and post-launch support.",
} as const;

/** The studio's email address, assembled at click time so it never ships as
 *  a contiguous string in page HTML or JS bundles. */
export function studioEmail(): string {
  const [user, domain, tld] = ["info", "viztechstudios", "online"];
  return `${user}${String.fromCharCode(64)}${domain}.${tld}`;
}

/** Main navigation — five focused tabs. Everything else lives in the mobile
 *  menu "More" group, the footer and cross-links (services → pricing/process). */
export const NAV_LINKS = [
  { label: "Work", href: "/work/" },
  { label: "Services", href: "/services/" },
  { label: "Studio", href: "/studio/" },
  { label: "Journal", href: "/journal/" },
  { label: "Contact", href: "/contact/" },
] as const;

/** Secondary destinations — the mobile menu "More" group and the footer
 *  "More" column. Surfaces skip entries they already show elsewhere
 *  (the navbar CTA covers Start a project, the Explore column covers Home). */
export const SECONDARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Process", href: "/process/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Built by Viztech", href: "/products/" },
  { label: "Partnerships", href: "/partnerships/" },
  { label: "Client portal", href: "/portal/" },
  { label: "Start a project", href: "/start/" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms of service", href: "/terms/" },
] as const;

/**
 * Studio stats — every number is verifiable against public artifacts
 * (GitHub releases, live deployments). Update when the source changes.
 */
export const STUDIO_STATS = [
  { value: "19", label: "public releases shipped", href: "https://github.com/ViztechStudios/aiserie-tracks/releases" },
  { value: "3", label: "live products in production", href: "/work/" },
  { value: "48", label: "test assertions guarding the finance engine", href: "https://github.com/ViztechStudios/aiserie-tracks" },
  { value: "₱0", label: "distribution cost per release", href: "/products/" },
] as const;

/**
 * Selected achievements — real, dated and linkable. Nothing here is invented:
 * each item points at the public artifact that proves it.
 */
export const ACHIEVEMENTS = [
  {
    year: "2026",
    title: "Aiserie Tracks in production on Android, iOS and web",
    detail: "19 tagged releases published to GitHub Releases — every one a signed, installable APK — plus an installable PWA for iPhone and desktop.",
    href: "https://github.com/ViztechStudios/aiserie-tracks/releases",
  },
  {
    year: "2026",
    title: "Three products live and serving real users",
    detail: "Aiserie Tracks, its official product website and the Indulge Playas Club storefront — all deployed, all verifiable, all linked from the work page.",
    href: "/work/",
  },
  {
    year: "2026",
    title: "A storefront built for drop-day reality",
    detail: "Indulge Playas Club: QR checkout with manual verification, membership tiers from ROOKIE to VIP and location-based shipping — live on Render.",
    href: "https://indulgeplayasclub.onrender.com/",
  },
  {
    year: "2026",
    title: "Zero-cost production infrastructure",
    detail: "Free static hosting, GitHub Releases and on-device storage run every Viztech product today — the same approach offered to clients by default.",
    href: "/pricing/",
  },
] as const;

/** Studio principles — how the work actually gets done. */
export const STUDIO_PRINCIPLES = [
  {
    title: "Ship, then polish",
    body: "A signed build in a user's hand beats a perfect mockup in a folder. We cut v1 to the bone, release it, and let real usage drive v1.1.",
  },
  {
    title: "Privacy is a feature",
    body: "On-device storage, no accounts, no trackers. It is cheaper to build, easier to trust and simpler to maintain than a cloud backend nobody asked for.",
  },
  {
    title: "Small team, direct line",
    body: "You talk to the people writing the code. No account managers, no handovers — the person who scopes your build is the one who ships it.",
  },
  {
    title: "Design that survives contact",
    body: "Every screen sits on tokens and components, so a rebrand is a palette swap rather than a rewrite.",
  },
] as const;

/** Honest empty state for client feedback — no manufactured testimonials. */
export const TESTIMONIALS_NOTE = {
  heading: "Client feedback — published only with permission",
  body: "No testimonials are published here yet. When a client gives written permission to quote them, their words will appear on this page. Until then, the work speaks for itself: every project listed is live, and every link is real.",
};
