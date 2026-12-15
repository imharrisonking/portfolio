import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
)({
  beforeLoad: () => {
    throw redirect({
      to: '/blog/example',
      statusCode: 308,
    })
  },
})
