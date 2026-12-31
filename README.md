# Harrison King's Portfolio

Personal portfolio (`harrisonk.ing`) built with TanStack Start, React 19, and
Tailwind CSS v4 using the Onebit Swiss design system (`v13`), deployed as a
Cloudflare Worker.

## Requirements

- Node.js 24 or newer
- npm

## Develop and validate

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
npm run worker:preview
```

The dev server runs on port `3001`.

## Structure

- `src/data.ts` — navigation, bio brand tints, selected work items, previous roles, footer links, and writing metadata
- `src/lib/onebit.ts` — 8×8 Bayer dithering engine, scene painters, and heightmap IK pixel runner for the raster wordmark
- `src/components/` — `PortfolioHeader`, `PortfolioHome`, `PortfolioFooter`, `RasterWordmark`, `BayerWorkCard`, `PixelCursor`, `ThemeSwitch`, `TintedLink`, `NotFound`, `DefaultCatchBoundary`
- `src/styles/` — Onebit Swiss CSS variables, Tailwind CSS v4 `@theme inline` tokens, and self-hosted Geist / Geist Mono (`@fontsource/geist`, `@fontsource/geist-mono`)
- `src/routes/` — TanStack Start routes (`/`), `/llms.txt`, `/robots.txt`, `/sitemap.xml`, and legacy `/blog/*` `308` redirects to `docs.harrisonk.ing`
- `public/portfolio/` — static artwork assets (`lccc.webp`, `canopy.webp`, `structa.webp`, `bath.svg`)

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

`npm run build` includes the TypeScript check (`tsc --noEmit`) and prerenders
the public portfolio homepage (`/`). Legacy `/blog/*` `308` redirects to
`docs.harrisonk.ing`, `/llms.txt`, `/robots.txt`, `/sitemap.xml`, and missing
routes are handled by Start server routes.

Writing links point to `https://docs.harrisonk.ing`.
