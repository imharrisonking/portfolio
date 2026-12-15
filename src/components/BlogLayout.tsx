import { MDXProvider } from '@mdx-js/react'
import type { ReactNode } from 'react'
import { useMDXComponents } from '../../mdx-components'
import { ScrollProgress } from '../../components/ui/scroll-progress'

export function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <MDXProvider components={useMDXComponents({})}>
      <div className="bg-backround pointer-events-none fixed top-0 left-0 z-10" />
      <ScrollProgress
        className="bg-accent fixed top-0 z-20 h-0.5"
        springOptions={{ bounce: 0 }}
      />
      <main className="prose prose-p:leading-relaxed prose-primary dark:prose-invert prose-p:text-base prose-a:text-base prose-li:text-base prose-figure:text-base prose-ul:text-base prose-ol:text-base prose-pre:text-sm prose-pre:bg-transparent prose-code:text-[13px] prose-code:bg-accent/5 dark:prose-code:bg-accent/5 prose-h1:text-2xl prose-h1:md:text-3xl prose-h1:font-medium prose-h2:text-xl prose-h2:md:text-2xl prose-h2:font-medium prose-h2:mt-12 prose-h2:scroll-m-20 prose-h3:text-lg prose-h3:md:text-xl prose-h3:font-medium prose-h4:text-base prose-h4:font-normal prose-h4:mt-5 prose-strong:font-medium pb-20">
        {children}
      </main>
    </MDXProvider>
  )
}
