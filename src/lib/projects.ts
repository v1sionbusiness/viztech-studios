// Client and studio portfolio projects.
// Version and download data for Aiserie Tracks is imported from releases.ts —
// never hardcode a version here.

import { LATEST_RELEASE, RELEASE_COUNT } from "@/lib/releases";

export type Project = {
  id: string;
  index: string;
  kind: string;
  category: "Application" | "Website" | "E-commerce" | "UI/UX Design" | "Experiment";
  // How the project relates to the studio — displayed as a chip. Only set
  // where the relationship is verifiable; client/commissioned work stays
  // unlabelled rather than invented.
  relation?: "product" | "product-website";
  title: string;
  blurb: string;
  stack: string[];
  facts: string[];
  links: { label: string; href: string; external?: boolean }[];
  caseStudy: string;
  cover: string;
  coverAlt: string;
  gallery: { src: string; alt: string; phone?: boolean }[];
  accent: "mint" | "slate" | "mono";
};

export const PROJECTS: Project[] = [
  {
    id: "aiserie-app",
    index: "01",
    kind: "Personal finance app · Android APK · iOS PWA · Web",
    category: "Application",
    relation: "product",
    title: "Aiserie Tracks",
    blurb:
      "A personal finance tracker that ships as a signed Android APK, an installable iPhone PWA and a web app. Jungle-green glassmorphism, 22 bank and e-wallet tiles, on-device receipt OCR, purchase detection, a privacy shield and a PIN lock — all data stays on the device.",
    stack: ["Expo SDK 58", "React Native", "TypeScript", "ML Kit OCR", "AsyncStorage"],
    facts: [
      `${LATEST_RELEASE.tag} is the latest stable release — a signed APK on GitHub Releases`,
      "48 dependency-free test assertions on the finance engine",
      "₱0 distribution cost: GitHub Releases + free static hosting",
    ],
    links: [
      {
        label: `Get the APK — ${LATEST_RELEASE.tag}`,
        href: LATEST_RELEASE.htmlUrl,
        external: true,
      },
      {
        label: "Official website",
        href: "https://v1sionbusiness.github.io/aiserie-tracks-site/",
        external: true,
      },
      { label: "GitHub repo", href: "https://github.com/ViztechStudios/aiserie-tracks", external: true },
    ],
    caseStudy: "/work/aiserie-tracks/",
    cover: "/screenshots/aiserie-app-wallets.jpg",
    coverAlt:
      "Aiserie Tracks wallets screen showing the GCash wallet card with an official brand tile, monthly total and expense, income and transfer actions",
    gallery: [
      {
        src: "/screenshots/aiserie-app-home.jpg",
        alt: "Aiserie Tracks home screen showing safe to spend, total balance, savings rate and recent transactions",
        phone: true,
      },
      {
        src: "/screenshots/aiserie-app-wallets.jpg",
        alt: "Aiserie Tracks wallets screen with an official GCash card, month chips and expense, income and transfer actions",
        phone: true,
      },
      {
        src: "/screenshots/aiserie-app-reports.jpg",
        alt: "Aiserie Tracks insights screen with monthly in, out and kept figures and a day-by-day calendar",
        phone: true,
      },
    ],
    accent: "mint",
  },
  {
    id: "aiserie-site",
    index: "02",
    kind: "Marketing website · Product tour",
    category: "Website",
    relation: "product-website",
    title: "Aiserie Tracks — Website",
    blurb:
      "The showroom for the app: a single-page product tour with the feature list, wallet catalogue, install guides and a one-click APK download pinned to a tagged release. Plain HTML, CSS and JavaScript — no build step, no dependencies, fully static.",
    stack: ["HTML", "CSS", "JavaScript", "Static hosting"],
    facts: [
      "Zero dependencies, zero build step",
      `Download button pinned to the ${LATEST_RELEASE.tag} APK release`,
      "Served free on static hosting with scroll reveals",
    ],
    links: [
      { label: "Live site", href: "https://v1sionbusiness.github.io/aiserie-tracks-site/", external: true },
      { label: "GitHub repo", href: "https://github.com/v1sionbusiness/aiserie-tracks-site", external: true },
    ],
    caseStudy: "/work/aiserie-tracks-site/",
    cover: "/screenshots/aiserie-site-hero.jpg",
    coverAlt:
      "Aiserie Tracks marketing site hero with the headline Track every peso, privately and a phone mockup on a jungle-green background",
    gallery: [
      {
        src: "/screenshots/aiserie-site-hero.jpg",
        alt: "Aiserie Tracks marketing site hero with the headline Track every peso, privately",
      },
      {
        src: "/screenshots/aiserie-site-detail.jpg",
        alt: "Aiserie Tracks website features section listing glassmorphism, 22 wallet tiles, purchase detection, receipt scanning and the finance advisor",
      },
    ],
    accent: "slate",
  },
  {
    id: "ipc",
    index: "03",
    kind: "E-commerce website · Brand storefront",
    category: "E-commerce",
    title: "Indulge Playas Club",
    blurb:
      "A storefront for a Manila-born streetwear label: numbered small-batch drops, a QR checkout (IPC Pay) with manual verification, membership tiers from ROOKIE to VIP, and location-based shipping rates. Black-and-white, minimal, built to sell out fast.",
    stack: ["HTML/CSS/JS", "QR code payments", "Accounts & tiers", "Render"],
    facts: [
      "IPC Pay QR checkout with manual verification",
      "ROOKIE → HOMIE → OG → VIP membership tiers",
      "Metro Manila flat rate, zone rates elsewhere",
    ],
    links: [{ label: "Live store", href: "https://indulgeplayasclub.onrender.com/", external: true }],
    caseStudy: "/work/indulge-playas-club/",
    cover: "/screenshots/ipc-hero.jpg",
    coverAlt:
      "Indulge Playas Club storefront hero in black and white with oversized INDULGE PLAYAS CLUB typography and a model photo",
    gallery: [
      { src: "/screenshots/ipc-hero.jpg", alt: "Indulge Playas Club storefront hero in black and white with oversized typography" },
      { src: "/screenshots/ipc-products.jpg", alt: "Indulge Playas Club Fresh Off The Run section showing two products on white background" },
    ],
    accent: "mono",
  },
];

export const RELEASE_SYNC_NOTE = `${RELEASE_COUNT} public releases — the number, the tag and the download link on this page are read from the GitHub Releases API at every deploy, so they can never go stale.`;

export function getProject(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
