import { createFileRoute } from '@tanstack/react-router'
import { WEBSITE_URL } from '../../lib/constants'

const robots = `User-agent: *
Allow: /
Disallow: /private/

Sitemap: ${WEBSITE_URL}/sitemap.xml
`

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () =>
        new Response(robots, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
          },
        }),
    },
  },
})
