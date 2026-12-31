import { useEffect, useRef } from 'react'

export function PixelCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const finePtr = matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePtr || reduced) return

    document.body.classList.add('has-cursor')

    const onMove = (e: PointerEvent) => {
      const sx = 4 * Math.round((e.clientX - 8) / 4)
      const sy = 4 * Math.round((e.clientY - 8) / 4)
      cursor.style.transform = `translate(${sx}px, ${sy}px)`
      const el = document.elementFromPoint(e.clientX, e.clientY)
      if (!el || el.closest('.theme-switch, .pause-btn')) {
        cursor.dataset.state = 'off'
      } else if (el.closest('[data-over]')) {
        cursor.dataset.state = 'over'
      } else if (el.closest('a, button')) {
        cursor.dataset.state = 'link'
      } else {
        cursor.dataset.state = 'on'
      }
    }

    const onLeave = () => {
      cursor.dataset.state = 'off'
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="onebit-cursor"
      data-state="off"
      aria-hidden="true"
    />
  )
}
