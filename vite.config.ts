import mdx from '@mdx-js/rollup'
import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { defineConfig } from 'vite'

const prerenderedPaths = new Set([
  '/',
  '/blog/example',
  '/blog/example-mdx-metadata',
  '/blog/multithreaded-producer-consumer-patterns',
  '/blog/monte-carlo-simulations-spark-rdd',
])

export default defineConfig({
  server: {
    port: 3001,
    strictPort: true,
  },
  resolve: {
    tsconfigPaths: true,
  },
  css: {
    // Keep the existing PostCSS config available to Next.js during rollback.
    // Start uses the Tailwind Vite plugin instead.
    postcss: {
      plugins: [],
    },
  },
  plugins: [
    { enforce: 'pre', ...mdx({ providerImportSource: '@mdx-js/react' }) },
    tailwindcss(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoSubfolderIndex: false,
        filter: ({ path }) => prerenderedPaths.has(path),
      },
    }),
    viteReact(),
  ],
})
