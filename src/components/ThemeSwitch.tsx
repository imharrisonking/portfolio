import * as React from 'react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

type ThemeOption = {
  id: 'light' | 'dark' | 'system'
  idx: number
  label: string
  icon: React.ReactNode
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'light',
    idx: 0,
    label: 'Light',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path d="M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z" />
      </svg>
    ),
  },
  {
    id: 'dark',
    idx: 1,
    label: 'Dark',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z" />
      </svg>
    ),
  },
  {
    id: 'system',
    idx: 2,
    label: 'System',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path d="M4 2h16v2H4zm0 14h16v2H4zM2 4h2v12H2zm18 0h2v12h-2zm-9 14h2v2h-2zm-3 2h8v2H8z" />
      </svg>
    ),
  },
]

export function ThemeSwitch() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const activeTheme = mounted ? (theme ?? 'system') : 'system'
  const activeIdx = activeTheme === 'dark' ? 1 : activeTheme === 'light' ? 0 : 2

  return (
    <div
      className="theme-switch"
      role="group"
      aria-label="Color theme"
      style={{ '--ts-idx': activeIdx } as React.CSSProperties}
    >
      <span className="ts-thumb" aria-hidden="true" />
      {THEME_OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className="ts-btn"
          aria-pressed={activeTheme === opt.id}
          aria-label={`Switch to ${opt.label} theme`}
          title={`${opt.label} theme`}
          disabled={!mounted}
          onClick={() => setTheme(opt.id)}
        >
          {opt.icon}
        </button>
      ))}
    </div>
  )
}
