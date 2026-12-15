import { createFileRoute } from '@tanstack/react-router'
import Post, {
  metadata,
} from '../../app/blog/monte-carlo-simulations-spark-rdd/page.mdx'
import { BlogLayout } from '../components/BlogLayout'
import { seo } from '../utils/seo'

export const Route = createFileRoute('/blog/monte-carlo-simulations-spark-rdd')(
  {
    head: () =>
      seo({
        title: `${metadata.title} | Harrison King`,
        description: metadata.description,
        canonical: '/blog/monte-carlo-simulations-spark-rdd',
      }),
    component: MonteCarloBlogPage,
  },
)

export function MonteCarloBlogPage() {
  return (
    <BlogLayout>
      <Post />
    </BlogLayout>
  )
}
