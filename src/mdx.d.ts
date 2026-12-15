declare module '*.mdx' {
  import type { ComponentType } from 'react'
  import type { MDXComponents } from 'mdx/types'

  const MDXContent: ComponentType<{ components?: MDXComponents }>

  export default MDXContent
  export const metadata: {
    title: string
    description: string
    alternates?: {
      canonical?: string
    }
  }
}
