import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/blog/distributed-monte-carlo-simulations-spark-rdds-openmpi-alternative',
)({
  beforeLoad: () => {
    throw redirect({
      to: '/blog/monte-carlo-simulations-spark-rdd',
      statusCode: 308,
    })
  },
})
