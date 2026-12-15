import { createFileRoute } from '@tanstack/react-router'
import { WEBSITE_URL } from '../../lib/constants'

const publicPaths = [
  '/',
  '/blog/multithreaded-producer-consumer-patterns',
  '/blog/monte-carlo-simulations-spark-rdd',
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPaths.map((path) => `  <url><loc>${WEBSITE_URL}${path === '/' ? '' : path}</loc></url>`).join('\n')}
</urlset>
`

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
          },
        }),
    },
  },
})
