import { createFileRoute } from '@tanstack/react-router'
import ExamplePost, { metadata } from '../../app/blog/example/page.mdx'
import { BlogLayout } from '../components/BlogLayout'
import { seo } from '../utils/seo'

export const Route = createFileRoute('/blog/example')({
  head: () =>
    seo({
      title: `${metadata.title} | Harrison King`,
      description: metadata.description,
      canonical: '/blog/example',
    }),
  component: ExampleBlogPage,
})

export function ExampleBlogPage() {
  return (
    <BlogLayout>
      <ExamplePost />
    </BlogLayout>
  )
}
