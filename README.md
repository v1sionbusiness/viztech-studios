# Viztech Studios — Studio Site

The public website for **Viztech Studios**: a small studio building Android APKs, websites and interface systems.

Featured work on the site:

- **Aiserie Tracks** — personal finance app (Android APK, iOS PWA, Web): [github.com/ViztechStudios/aiserie-tracks](https://github.com/ViztechStudios/aiserie-tracks)
- **Aiserie Tracks — Site** — the app's marketing site: [github.com/v1sionbusiness/aiserie-tracks-site](https://github.com/v1sionbusiness/aiserie-tracks-site)
- **Indulge Playas Club** — Manila streetwear storefront: [indulgeplayasclub.onrender.com](https://indulgeplayasclub.onrender.com/)

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Framer Motion (scroll reveals)
- Lucide icons

## Run locally

```bash
bun install
bun run dev
# http://localhost:3000
```

Or with npm / pnpm / yarn — any package manager works:

```bash
npm install
npm run dev
```

## Deploy

The site is a single page with no database or server dependencies, so it deploys anywhere:

- **Vercel** — `npx vercel` (zero config)
- **Render** — Web Service, build `npm run build`, start `npm run start`
- **Docker** — add a standard Node image, `npm ci && npm run build`

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # fonts, metadata, theme provider
│   ├── page.tsx            # one-page site composition
│   └── globals.css         # Tailwind + Viztech brand palette (light/dark)
├── components/site/
│   ├── navbar.tsx          # sticky nav + mobile menu
│   ├── hero.tsx            # hero with app preview mock
│   ├── services.tsx        # APK development, websites, UI design
│   ├── work.tsx            # selected work with UI mockups
│   ├── process.tsx         # 4-step process
│   ├── studio.tsx          # studio principles + stack
│   ├── contact.tsx         # CTA panel
│   ├── footer.tsx
│   ├── logo.tsx            # Viztech monogram
│   └── reveal.tsx          # scroll-reveal wrapper (Framer Motion)
└── lib/
    └── site.ts             # all copy, links and content data
```

Edit `src/lib/site.ts` to change services, projects, stats or links without touching components.

## License

MIT
