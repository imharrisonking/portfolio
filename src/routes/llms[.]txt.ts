import { createFileRoute } from '@tanstack/react-router'
import { DOCS_URL, WEBSITE_URL } from '../../lib/constants'
import { BLOG_POSTS, EMAIL, PREVIOUSLY_ITEMS, WORK_ITEMS } from '../data'

const workLines = WORK_ITEMS.map((item) => {
  const code = item.codeHref ? ` (code: ${item.codeHref})` : ''
  const bullets = item.bullets?.length
    ? `\n${item.bullets.map((b) => `  - ${b}`).join('\n')}`
    : ''
  return `- ${item.name} (${item.dateOrLocation}): ${item.subtitle}${item.secondaryMeta ? `, ${item.secondaryMeta}` : ''} — ${item.href}${code}${bullets}`
}).join('\n')

const previousLines = PREVIOUSLY_ITEMS.map(
  (item) => `- ${item.prefix}${item.label}: ${item.href}`,
).join('\n')

const writingLines = BLOG_POSTS.map(
  (post) => `- ${post.title}: ${post.link} — ${post.description}`,
).join('\n')

const llmsTxt = `# Harrison King

> Senior Quant Dev building European power-market stack models at LCCC. Outside work, I founded Propagate, developing ML tools and products like Canopy and Structa.

- Website: ${WEBSITE_URL}
- Writing: ${DOCS_URL}
- Email: mailto:${EMAIL}
- GitHub: https://github.com/imharrisonking
- LinkedIn: https://www.linkedin.com/in/imharrisonking
- Source: https://github.com/imharrisonking/portfolio

## Selected Work

${workLines}

## Previously

${previousLines}

## Writing

${writingLines}
`

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () =>
        new Response(llmsTxt, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
          },
        }),
    },
  },
})
