import { createFileRoute } from '@tanstack/react-router'
import { DOCS_URL } from '../../lib/constants'

const target = `${DOCS_URL}/articles/monte-carlo-simulations-spark-rdd`

export const Route = createFileRoute('/blog/monte-carlo-simulations-spark-rdd')(
  {
    server: {
      handlers: {
        GET: () => Response.redirect(target, 308),
        HEAD: () => Response.redirect(target, 308),
      },
    },
  },
)
