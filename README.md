# Viztech Studios — Studio Website

The public website and platform for **Viztech Studios**, an independent technology and digital product studio: application development, website development, UI/UX design and digital experiences — for its own products and for clients.

**Live site:** [viztechstudios.online](https://viztechstudios.online/)

## Featured on the site

- **Aiserie Tracks** — a personal finance app (Android APK, iOS PWA, web), built and maintained by the studio: [github.com/ViztechStudios/aiserie-tracks](https://github.com/ViztechStudios/aiserie-tracks)
- **Aiserie Tracks — Website** — the app's official product site: [v1sionbusiness.github.io/aiserie-tracks-site](https://v1sionbusiness.github.io/aiserie-tracks-site/)
- **Indulge Playas Club** — a streetwear e-commerce storefront: [indulgeplayasclub.onrender.com](https://indulgeplayasclub.onrender.com/)

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript — static export for GitHub Pages
- Tailwind CSS 4
- Framer Motion (scroll reveals)
- Lucide icons
- One build-time script (`scripts/fetch-releases.mjs`) that pulls verified product release data from the GitHub Releases API

## Structure

```
src/
  app/            # routes — one directory per page
  components/
    site/         # studio site components
    ui/           # shared primitives
  lib/            # content and data (projects, services, journal, process…)
  content/        # generated release snapshot (build input)
scripts/
  fetch-releases.mjs  # release-sync script, runs before every build
  portal-new.mjs      # create a client portal entry (Access ID + code)
  portal-build.mjs    # encrypt client data for publication
portal/           # client portal source data (git-ignored — see portal/README.md)
backend/
  portal-api/     # companion worker: D1 accounts backend for the portal
public/
  screenshots/   # real product captures used across the site
  portal/        # encrypted portal payloads (only ciphertext is committed)
```

Content lives in `src/lib/*.ts` — editing a service, a case study, a journal
entry or the founder profile is a data edit, not a redesign.

## Client portal

Active clients get a private, encrypted project page at
[viztechstudios.online/portal](https://viztechstudios.online/portal/) behind a
personal Access ID + access code.

- **Owner workflow and security model:** see [`portal/README.md`](portal/README.md).
- Plain client data and access codes live only on the studio machine
  (`portal/` is git-ignored); what deploys is AES-256-GCM ciphertext that opens
  only in the client's browser.
- **Optional account backend:** [`backend/portal-api`](backend/portal-api) is a
  small Cloudflare Worker + D1 with per-client accounts and an admin API. When
  deployed, the portal login upgrades to account mode automatically.

## Run locally

```bash
bun install
bun run dev
# http://localhost:3000
```

## Build & deploy

The site deploys itself: every push to `main` triggers the
[GitHub Actions workflow](.github/workflows/deploy-pages.yml), which:

1. Runs the release-sync script (product versions are never hardcoded — they are
   fetched from the GitHub Releases API at build time),
2. Produces the static export into `out/`,
3. Deploys it to GitHub Pages behind the custom domain `viztechstudios.online`.

A secondary Cloudflare Workers deploy target (OpenNext) is configured in
`wrangler.jsonc` / `open-next.config.ts` for preview use:

```bash
bun run build      # standalone build + OpenNext bundle
bun run deploy     # deploy the worker
```

## License & attribution

Site content and brand assets: © Viztech Studios. The open-source software this
site is built on (Next.js, React, Tailwind CSS, Framer Motion, Lucide) remains
under its respective licenses.
