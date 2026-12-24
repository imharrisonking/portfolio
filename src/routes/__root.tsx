/// <reference types="vite/client" />

import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { ThemeProvider } from 'next-themes'
import * as React from 'react'
import { Footer } from '../components/Footer'
import { StartHeader } from '../components/StartHeader'
import { DefaultCatchBoundary } from '../components/DefaultCatchBoundary'
import { NotFound } from '../components/NotFound'
import appCss from '../styles/globals.css?url'
import fontsCss from '../styles/fonts.css?url'

const description =
  'Building distributed quantitative forecasting models professionally. Creating beautiful products personally.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#ffffff' },
      { title: 'Harrison King | Software Engineer' },
      { name: 'description', content: description },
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
          <div className="flex min-h-screen w-full flex-col font-sans">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20">
              <StartHeader />
              <div>{children}</div>
              <Footer />
            </div>
          </div>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
