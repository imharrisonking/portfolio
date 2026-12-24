import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { defineConfig, loadEnv } from 'vite'

const prerenderedPaths = new Set(['/'])

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const allowedHosts = env.VITE_ALLOWED_HOSTS?.split(',')
    .map((host) => host.trim())
    .filter(Boolean)

  return {
    server: {
      port: 3001,
      strictPort: true,
      ...(allowedHosts?.length ? { allowedHosts } : {}),
    },
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [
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
  }
})
