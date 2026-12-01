# Viztech Studios — Studio Website

The public website and platform for **Viztech Studios**, an independent technology and digital product studio: application development, website development, UI/UX design and digital experiences — for its own products and for clients.

**Live site:** [viztechstudios.online](https://viztechstudios.online/)

## Featured on the site

- **Aiserie Tracks** — a personal finance app (Android APK, iOS PWA, web), built and maintained by the studio: [github.com/ViztechStudios/aiserie-tracks](https://github.com/ViztechStudios/aiserie-tracks)
- **Aiserie Tracks — Website** — the app's official product site: [v1sionbusiness.github.io/aiserie-tracks-site](https://v1sionbusiness.github.io/aiserie-tracks-site/)
- **Indulge Playas Club** — a streetwear e-commerce storefront: [indulgeplayasclub.onrender.com](https://indulgeplayasclub.onrender.com/)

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
  render-api/     # Node backend: serves the static site + /api/* on MongoDB Atlas
public/
  screenshots/   # real product captures used across the site
  portal/        # encrypted portal payloads (only ciphertext is committed)
```

Content lives in `src/lib/*.ts` — editing a service, a case study, a journal
entry or the founder profile is a data edit, not a redesign.

## Client portal

Active clients get a private page at
[viztechstudios.online/portal](https://viztechstudios.online/portal/) in one of
two modes:

- **Access-code mode** — a personal Access ID + access code opens an encrypted
  dashboard; plain data and codes live only on the studio machine (`portal/` is
  git-ignored), and only AES-256-GCM ciphertext is published.
- **Account mode** — when the backend is reachable, per-client accounts with
  server-side sessions take over automatically. See [`portal/README.md`](portal/README.md)
  for the security model and [`RENDER-SETUP.md`](RENDER-SETUP.md) for the
  deployment guide.

## Run locally

```bash
bun install
bun run dev
# http://localhost:3000
```

Production build and start (static export + API together):

```bash
bun run build
MONGODB_URI="mongodb+srv://…" ADMIN_PASSWORD="…" bun run start
```

## Operations

- [`RENDER-SETUP.md`](RENDER-SETUP.md) — deployment, environment variables, DNS and troubleshooting
- `render.yaml` — Render service blueprint

## License

Site content and brand assets: © Viztech Studios.
