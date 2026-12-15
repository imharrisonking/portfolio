import type { MetadataRoute } from 'next'
import { WEBSITE_URL } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: WEBSITE_URL },
    {
      url: `${WEBSITE_URL}/blog/multithreaded-producer-consumer-patterns`,
    },
    {
      url: `${WEBSITE_URL}/blog/monte-carlo-simulations-spark-rdd`,
    },
  ]
}
