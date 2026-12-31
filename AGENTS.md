# Portfolio (`harrisonk.ing`)

Personal site built with TanStack Start, React, Tailwind CSS v4 (Onebit Swiss design system), and Cloudflare Workers (`harrisonk-ing-portfolio`).

## Commands (Node 24+, npm)

- `npm run dev` — local dev server (`http://localhost:3001`)
- `npm run build` — Vite build, prerender (`/`), and `tsc --noEmit`
- `npm run lint` — ESLint
- `npm run deploy` — build and deploy via Wrangler

## Structure & notes

- `src/data.ts` — navigation, brand tints, selected work, previous roles, footer links, and writing links (`docs.harrisonk.ing`)
- `src/lib/onebit.ts` — 8×8 Bayer dithering engine, scene painters, and heightmap IK pixel runner
- `src/components/` — Onebit Swiss layout sections and interactive primitives (`RasterWordmark`, `BayerWorkCard`, `PixelCursor`, `ThemeSwitch`, `TintedLink`)
- `src/routes/` — TanStack Start routes, `/blog/*` `308` redirects to `docs.harrisonk.ing`, `llms.txt`, `sitemap.xml`, `robots.txt`
- `public/portfolio/` — static artwork assets for Bayer-dithered work cards
- `src/routeTree.gen.ts` and `worker-configuration.d.ts` are generated (`npm run cf-typegen` for Worker types); do not edit by hand
- Articles are hosted on `https://docs.harrisonk.ing/articles/...`; keep legacy `/blog/*` `308` redirects intact
- `harrisonk.ing` is a Workers Custom Domain managed by Cloudflare (do not add manual A records)
