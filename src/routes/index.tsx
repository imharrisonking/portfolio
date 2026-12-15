import { createFileRoute } from '@tanstack/react-router'
import { PortfolioHome } from '../components/PortfolioHome'
import { seo } from '../utils/seo'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Harrison King | Software Engineer',
      description:
        'Building distributed quantitative forecasting models professionally. Creating beautiful products personally.',
      canonical: '/',
    }),
  component: PortfolioHome,
})
