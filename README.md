# Harrison King's Portfolio

A personal portfolio and blog built with TanStack Start, React, and Tailwind CSS.
The production target is a Cloudflare Worker. The previous Next.js application
remains in `app/` as a rollback option while the migration is verified.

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

The Start dev server uses port `3001` so the legacy Next.js app can run beside it
on port `3000`.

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
and blog pages. Robots and sitemap responses, redirects, and missing routes are
handled by Start server routes.

## Next.js rollback

The original Next.js App Router remains available until the Cloudflare migration
is fully verified:

```bash
npm run next:dev
npm run next:build
npm run next:start
```

Blog MDX content remains under `app/blog/`; Start route definitions live under
`src/routes/`.
