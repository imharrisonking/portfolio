import { createFileRoute } from '@tanstack/react-router'
import { DOCS_URL } from '../../lib/constants'

const target = `${DOCS_URL}/articles/multithreaded-producer-consumer-patterns`

export const Route = createFileRoute(
  '/blog/multithreaded-producer-consumer-patterns',
)({
  server: {
    handlers: {
      GET: () => Response.redirect(target, 308),
      HEAD: () => Response.redirect(target, 308),
    },
  },
})
