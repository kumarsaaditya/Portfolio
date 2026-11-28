# Aaditya Kumar — Portfolio

Next.js App Router + React, exported as a static website for Cloudflare Pages.

## Local development

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. Changes refresh automatically.

## Production

```sh
npm run build
```

The generated `out/` folder contains the deployable website. Because this is a static export, use a static host for production (not `next start`).

Cloudflare Pages settings for the existing GitHub-connected project:
- Framework preset: Next.js (Static HTML Export)
- Build command: `npm run build`
- Build output directory: `out`
- Node.js: 22 or later

Update these settings before pushing the migration. Keep the existing custom domain.

## Editing

- `app/page.jsx`: portfolio content and links
- `app/globals.css`: appearance
- `components/`: React components for the dot grid, typing heading, and cat
- `lib/`: animation logic and scoped event listener cleanup
- `public/`: static assets
- `legacy/`: preserved pre-migration source (not used by Next.js)

The click ripple remains commented out in `lib/dot-grid.js`.
