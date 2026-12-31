import * as React from 'react'
import type { BrandTint } from '../data'

type TintedLinkProps = {
  href: string
  tint: BrandTint
  children: React.ReactNode
  external?: boolean
}

export function TintedLink({
  href,
  tint,
  children,
  external = true,
}: TintedLinkProps) {
  const style = {
    '--tint': tint.bg,
    '--tint-ink': tint.ink,
  } as React.CSSProperties

  return (
    <a
      href={href}
      className="tinted"
      data-over=""
      style={style}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
