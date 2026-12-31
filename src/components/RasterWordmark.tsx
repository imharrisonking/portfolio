import { useTheme } from 'next-themes'
import { useEffect, useRef } from 'react'
import { mountWordmark, type WordmarkController } from '../lib/onebit'

type RasterWordmarkProps = {
  text?: string
  paused: boolean
}

export function RasterWordmark({
  text = 'Harrison King',
  paused,
}: RasterWordmarkProps) {
  const hostRef = useRef<HTMLSpanElement | null>(null)
  const ctrlRef = useRef<WordmarkController | null>(null)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const isDark = document.documentElement.classList.contains('dark')
    const ctrl = mountWordmark(host, {
      cell: 3,
      tile: 3,
      fgColor: isDark ? '#e7e5e4' : '#000000',
      bgColor: isDark ? '#161618' : '#ffffff',
      headColor: isDark ? '#f5a623' : '#2450ff',
      initialPaused: paused,
    })
    ctrlRef.current = ctrl

    return () => {
      ctrl.destroy()
      ctrlRef.current = null
    }
    // Mount once; palette and pause updates flow through dedicated effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    ctrlRef.current?.setPaused(paused)
  }, [paused])

  useEffect(() => {
    if (!resolvedTheme) return
    const isDark = resolvedTheme === 'dark'
    ctrlRef.current?.setPalette(
      isDark ? '#e7e5e4' : '#000000',
      isDark ? '#161618' : '#ffffff',
      isDark ? '#f5a623' : '#2450ff',
    )
  }, [resolvedTheme])

  return (
    <span ref={hostRef} className="wm-wrap" data-over="">
      <span className="wm-text">{text}</span>
      <canvas className="wm-bits" aria-hidden="true" />
      <canvas className="wm-runner" aria-hidden="true" />
      <canvas className="wm-head" aria-hidden="true" />
    </span>
  )
}
