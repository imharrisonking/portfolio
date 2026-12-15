import { createFileRoute } from '@tanstack/react-router'
import ExampleMetadataPost from '../../app/blog/example-mdx-metadata/page.mdx'
import { BlogLayout } from '../components/BlogLayout'
import { seo } from '../utils/seo'

export const Route = createFileRoute('/blog/example-mdx-metadata')({
  head: () =>
    seo({
      title: 'Harrison King | Software Engineer',
      description:
        'Building distributed quantitative forecasting models professionally. Creating beautiful products personally.',
      canonical: '/',
    }),
  component: ExampleMetadataBlogPage,
})

export function ExampleMetadataBlogPage() {
  return (
    <BlogLayout>
      <ExampleMetadataPost />
    </BlogLayout>
  )
}
