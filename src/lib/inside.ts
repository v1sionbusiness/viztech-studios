// "Inside Viztech" — behind-the-scenes development evidence.
//
// Every entry below is a REAL artifact captured from the studio's actual
// development work: the build pipeline, the release history, the code, the
// terminal. Adding a future update = adding one object here and (optionally)
// an image in /public/screenshots/. Nothing here is staged or fabricated.

export type InsideEntry = {
  id: string;
  title: string;
  caption: string;
  detail: string;
  image: string;
  imageAlt: string;
  tag: "Pipeline" | "Releases" | "Code" | "Build" | "Testing" | "Interfaces" | "Websites";
  tall?: boolean;
};

export const INSIDE_ENTRIES: InsideEntry[] = [
  {
    id: "release-history",
    title: "Every release is tagged and public",
    caption: "The Aiserie Tracks release history on GitHub",
    detail:
      "Nineteen tagged releases, each a signed APK with notes written the day it shipped. When something breaks on a real device, the fix usually ships the same week.",
    image: "/screenshots/inside-releases.jpg",
    imageAlt: "Screenshot of the Aiserie Tracks releases page on GitHub listing tagged versions v4.5.0 down to v1.2.0",
    tag: "Releases",
  },
  {
    id: "deploy-pipeline",
    title: "A deploy that runs itself",
    caption: "This website deploying through GitHub Actions",
    detail:
      "Every push to the repository builds the site, verifies the output and deploys it — no manual steps, no server to babysit. The same pattern runs app releases.",
    image: "/screenshots/inside-deploy.jpg",
    imageAlt: "Screenshot of a successful GitHub Actions workflow run building and deploying the Viztech Studios website",
    tag: "Pipeline",
  },
  {
    id: "wizard-code",
    title: "The inquiry wizard, in code",
    caption: "The seven-step wizard's validation logic",
    detail:
      "Client-facing features get the same care as products: per-step validation, a saved draft so a refresh never eats your work, and delivery that never pretends.",
    image: "/screenshots/inside-code.jpg",
    imageAlt: "Screenshot of the inquiry wizard component source code on GitHub, showing validation and step logic",
    tag: "Code",
  },
  {
    id: "build-terminal",
    title: "A production build, from the terminal",
    caption: "The static export compiling every page",
    detail:
      "Twenty-five pages compiled to static files in seconds — the whole site ships as plain HTML that loads fast and costs nothing to host. This is the real output of a production build.",
    image: "/screenshots/inside-build.jpg",
    imageAlt: "The studio's actual production build output in a terminal: 25 static pages compiled, generated and finalized",
    tag: "Build",
  },
  {
    id: "mobile-pass",
    title: "Every layout gets a mobile pass",
    caption: "The storefront and this site at phone width",
    detail:
      "Nothing ships before it has been checked at phone, tablet and desktop sizes — on real viewports, not just in a design tool.",
    image: "/screenshots/inside-mobile.jpg",
    imageAlt: "Screenshots of the Aiserie Tracks website and the Viztech Studios site at mobile viewport width",
    tag: "Websites",
  },
  {
    id: "interface-iterations",
    title: "Interfaces that earn their screens",
    caption: "Aiserie Tracks home, wallets and insights screens",
    detail:
      "Frosted cards over a dark canvas, each element tied to a job: the balance you can spend today, the wallet you actually use, the month at a glance.",
    image: "/screenshots/inside-interfaces.jpg",
    imageAlt: "Three Aiserie Tracks app screens: the home advisor, the wallets list with brand tiles, and monthly insights",
    tag: "Interfaces",
  },
] as const;
