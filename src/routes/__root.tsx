/// <reference types="vite/client" />

import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { ThemeProvider } from 'next-themes'
import * as React from 'react'
import { DefaultCatchBoundary } from '../components/DefaultCatchBoundary'
import { NotFound } from '../components/NotFound'
import { PixelCursor } from '../components/PixelCursor'
import { PortfolioFooter } from '../components/PortfolioFooter'
import { PortfolioHeader } from '../components/PortfolioHeader'
import { SITE_DESCRIPTION, SITE_TITLE } from '../data'
import fontsCss from '../styles/fonts.css?url'
import appCss from '../styles/globals.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        name: 'theme-color',
        media: '(prefers-color-scheme: light)',
        content: '#ffffff',
      },
      {
        name: 'theme-color',
        media: '(prefers-color-scheme: dark)',
        content: '#161618',
      },
      { title: SITE_TITLE },
      { name: 'description', content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'stylesheet', href: fontsCss },
      {
        rel: 'icon',
        type: 'image/ico',
        media: '(prefers-color-scheme: light)',
        href: '/icon-light.ico',
      },
      {
        rel: 'icon',
        type: 'image/ico',
        media: '(prefers-color-scheme: dark)',
        href: '/icon-dark.ico',
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider
          enableSystem
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <PixelCursor />
          <main className="portfolio-home">
            <PortfolioHeader />
            {children}
            <PortfolioFooter />
          </main>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
