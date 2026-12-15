import { createFileRoute } from '@tanstack/react-router'
import Post, {
  metadata,
} from '../../app/blog/multithreaded-producer-consumer-patterns/page.mdx'
import { BlogLayout } from '../components/BlogLayout'
import { seo } from '../utils/seo'

export const Route = createFileRoute(
  '/blog/multithreaded-producer-consumer-patterns',
)({
  head: () =>
    seo({
      title: `${metadata.title} | Harrison King`,
      description: metadata.description,
      canonical: '/blog/multithreaded-producer-consumer-patterns',
    }),
  component: MultithreadedBlogPage,
})

export function MultithreadedBlogPage() {
  return (
    <BlogLayout>
      <Post />
    </BlogLayout>
  )
}
