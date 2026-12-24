# Harrison King's Portfolio

A personal portfolio and blog built with TanStack Start, React, and Tailwind CSS,
deployed as a Cloudflare Worker.

## Requirements

- Node.js 24 or newer
- npm

## Develop and validate

```bash
npm install
npm run dev
npm run build
npm run preview
npm run worker:preview
```

The dev server runs on port `3001`.

## Cloudflare Workers

The Worker is configured in `wrangler.jsonc`. Build and deploy with:

```bash
npm run deploy
```

`npm run worker:preview` runs `npx wrangler preview` for a Workers Builds
preview branch. In Workers Builds, use `npm run build` as the build command,
`npx wrangler deploy` as the production deploy command, and
`npx wrangler preview` as the preview command.

Generate Cloudflare runtime types after changing the Worker configuration:

```bash
npm run cf-typegen
```

`npm run build` includes the TypeScript check and prerenders the public portfolio
homepage (`/`). Legacy `/blog/*` `308` redirects to `docs.harrisonk.ing`, robots
and sitemap responses, and missing routes are handled by Start server routes.

Route definitions live under `src/routes/`. Writing links point to
`https://docs.harrisonk.ing/articles/...`.
