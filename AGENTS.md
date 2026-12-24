# Portfolio (`harrisonk.ing`)

Personal site built with TanStack Start, React, Tailwind CSS v4, and Cloudflare Workers (`harrisonk-ing-portfolio`).

## Commands (Node 24+, npm)

- `npm run dev` — local dev server (`http://localhost:3001`)
- `npm run build` — Vite build, prerender (`/`), and `tsc --noEmit`
- `npm run lint` — ESLint
- `npm run deploy` — build and deploy via Wrangler

## Structure & notes

- `src/data.ts` — projects, experience, Writing links (`docs.harrisonk.ing`), and socials
- `src/routes/` — TanStack Start routes, `/blog/*` `308` redirects to `docs.harrisonk.ing`, `sitemap.xml`, `robots.txt`
- `components/` & `src/components/` — page sections and UI primitives
- `src/routeTree.gen.ts` and `worker-configuration.d.ts` are generated (`npm run cf-typegen` for Worker types); do not edit by hand
- Articles are hosted on `https://docs.harrisonk.ing/articles/...`; keep legacy `/blog/*` `308` redirects intact
- `harrisonk.ing` is a Workers Custom Domain managed by Cloudflare (do not add manual A records)
