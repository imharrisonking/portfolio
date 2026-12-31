import { createFileRoute } from '@tanstack/react-router'
import { PortfolioHome } from '../components/PortfolioHome'
import { SITE_DESCRIPTION, SITE_TITLE } from '../data'
import { seo } from '../utils/seo'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      canonical: '/',
    }),
  component: PortfolioHome,
})
