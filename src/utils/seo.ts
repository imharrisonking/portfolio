import { WEBSITE_URL } from '../../lib/constants'

export function seo({
  title,
  description,
  canonical,
}: {
  title: string
  description?: string
  canonical: string
}) {
  const canonicalHref =
    canonical === '/'
      ? WEBSITE_URL
      : `${WEBSITE_URL}${canonical.startsWith('/') ? canonical : `/${canonical}`}`

  return {
    meta: [
      { title },
      ...(description ? [{ name: 'description', content: description }] : []),
    ],
    links: [{ rel: 'canonical', href: canonicalHref }],
  }
}
