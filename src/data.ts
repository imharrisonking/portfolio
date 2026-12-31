import { DOCS_URL } from '../lib/constants'

export type SceneKind =
  'lccc' | 'canopy' | 'rencal' | 'structa' | 'docs' | 'bath'

export type BrandTint = {
  bg: string
  ink: string
}

export const BRAND_TINTS = {
  lccc: { bg: '#5fbb46', ink: '#ffffff' },
  propagate: { bg: '#5e8e3e', ink: '#ffffff' },
  canopy: { bg: '#00703c', ink: '#ffffff' },
  structa: { bg: '#bd580f', ink: '#ffffff' },
  arup: { bg: '#f03603', ink: '#ffffff' },
  bath: { bg: '#003b73', ink: '#ffffff' },
} as const satisfies Record<string, BrandTint>

export type NavLink = {
  label: string
  href: string
  external?: boolean
}

export type WorkItem = {
  id: string
  name: string
  href: string
  codeHref?: string
  dateOrLocation: string
  subtitle: string
  secondaryMeta?: string
  bullets?: string[]
  scene: SceneKind
}

export type PreviouslyItem = {
  prefix: string
  label: string
  href: string
  tint: BrandTint
}

export type FooterLink = {
  label: string
  href: string
  external?: boolean
}

export type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

export const EMAIL = 'hi@harrisonk.ing'
export const COPYRIGHT = '© 2027 Harrison King'

export const SITE_TITLE = 'Harrison King'
export const SITE_DESCRIPTION =
  'Senior Quant Dev building European power-market stack models at LCCC. Outside work, I founded Propagate, developing ML tools and products like Canopy and Structa.'

export const NAV_LINKS: NavLink[] = [
  { label: 'Writing', href: DOCS_URL, external: true },
  { label: 'Email', href: `mailto:${EMAIL}` },
  {
    label: 'GitHub',
    href: 'https://github.com/imharrisonking',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/imharrisonking',
    external: true,
  },
]

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 'lccc',
    name: 'LCCC',
    href: 'https://www.lowcarboncontracts.uk',
    dateOrLocation: 'Nov 2022 – Present',
    subtitle: 'Senior Quantitative Developer',
    secondaryMeta: 'London, UK',
    scene: 'lccc',
  },
  {
    id: 'canopy',
    name: 'Canopy',
    href: 'https://github.com/imharrisonking/canopy',
    codeHref: 'https://github.com/imharrisonking/canopy',
    dateOrLocation: '2023',
    subtitle: 'Rooftop segmentation package & CLI',
    bullets: [
      'PyTorch vision & geospatial pipelines on Modal',
      'Building footprint models for residential solar PV screening',
    ],
    scene: 'canopy',
  },
  {
    id: 'rencal',
    name: 'RenCal',
    href: 'https://docs.lowcarboncontracts.uk/',
    codeHref: 'https://github.com/LCCC-Tech/rencal',
    dateOrLocation: '2026',
    subtitle: 'Open-source load-factor forecasting package',
    bullets: [
      'LCCC’s first public Python modelling library',
      'Built with xarray and Polars on ERA5 weather data and Elexon generation data',
    ],
    scene: 'rencal',
  },
  {
    id: 'structa',
    name: 'Structa',
    href: 'https://structa.so',
    codeHref: 'https://github.com/propagateco/structa',
    dateOrLocation: '2025',
    subtitle: 'Agentic AI workspace for home renovations',
    bullets: [
      'Multimodal document RAG and live spatial graphs',
      'TypeScript, TanStack Start, Hono & Cloudflare',
    ],
    scene: 'structa',
  },
  {
    id: 'docs',
    name: 'Docs',
    href: DOCS_URL,
    codeHref: 'https://github.com/imharrisonking/docs',
    dateOrLocation: '2026',
    subtitle: 'Self-hosted platform for writing & design work',
    bullets: [
      'Markdown articles, design-system decks, and live canvases',
      'TanStack Start, Cloudflare Workers, R2 & D1',
    ],
    scene: 'docs',
  },
  {
    id: 'bath',
    name: 'University of Bath',
    href: 'https://www.bath.ac.uk',
    dateOrLocation: 'Bath, UK',
    subtitle: 'Civil & Architectural Engineering',
    scene: 'bath',
  },
]

export const PREVIOUSLY_ITEMS: PreviouslyItem[] = [
  {
    prefix: 'Energy Consultant at ',
    label: 'Arup',
    href: 'https://www.arup.com',
    tint: BRAND_TINTS.arup,
  },
  {
    prefix: 'Civil & Architectural Engineering at ',
    label: 'Bath',
    href: 'https://www.bath.ac.uk',
    tint: BRAND_TINTS.bath,
  },
]

export const FOOTER_LINKS: FooterLink[] = [
  {
    label: 'Source code',
    href: 'https://github.com/imharrisonking/portfolio',
    external: true,
  },
  {
    label: 'Writing',
    href: DOCS_URL,
    external: true,
  },
  {
    label: 'Not a human?',
    href: '/llms.txt',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Multithreaded Producer-Consumer File Writing Patterns',
    description:
      'Multithreaded producer-consumer pattern for non-blocking file writes with PySpark.',
    link: `${DOCS_URL}/articles/multithreaded-producer-consumer-patterns`,
    uid: 'blog-2',
  },
  {
    title: 'Distributed Monte Carlo Simulations with Spark RDDs',
    description:
      'Using PySpark to run 10,000 parallel electricity market simulations every quarter.',
    link: `${DOCS_URL}/articles/monte-carlo-simulations-spark-rdd`,
    uid: 'blog-1',
  },
]
