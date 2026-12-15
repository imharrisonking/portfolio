import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  async redirects() {
    return [
      {
        source:
          '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
        destination: '/blog/example',
        permanent: true,
      },
      {
        source:
          '/blog/distributed-monte-carlo-simulations-spark-rdds-openmpi-alternative',
        destination: '/blog/monte-carlo-simulations-spark-rdd',
        permanent: true,
      },
    ]
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
})

export default withMDX(nextConfig)
