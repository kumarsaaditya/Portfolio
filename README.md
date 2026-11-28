# Aaditya Kumar — Portfolio

My portfolio!

## Cloudflare Workers deployment

This Next.js app exports static files to out/. wrangler.jsonc builds the site and deploys those assets to the existing portfolio Worker.

Cloudflare Workers Git build settings:
- Build command: leave empty (Wrangler runs npm run build).
- Deploy command: npx wrangler deploy
- Root directory: /

Commit and push wrangler.jsonc, package.json, and package-lock.json to trigger a new build. The existing domain configuration stays in the dashboard.

Check deployment packaging without publishing: npx wrangler deploy --dry-run
