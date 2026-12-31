import { useEffect, useRef } from 'react'

export function PixelCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const fineQuery = matchMedia('(hover: hover) and (pointer: fine)')
    const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)')
    let enabled = false

    const onMove = (e: PointerEvent) => {
      if (!enabled || e.pointerType !== 'mouse') {
        cursor.dataset.state = 'off'
        return
      }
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

    const sync = () => {
      const next = fineQuery.matches && !reducedQuery.matches
      if (next === enabled) return
      enabled = next
      if (enabled) {
        document.body.classList.add('has-cursor')
        window.addEventListener('pointermove', onMove)
        document.addEventListener('pointerleave', onLeave)
      } else {
        cursor.dataset.state = 'off'
        document.body.classList.remove('has-cursor')
        window.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerleave', onLeave)
      }
    }

    sync()
    fineQuery.addEventListener('change', sync)
    reducedQuery.addEventListener('change', sync)

    return () => {
      fineQuery.removeEventListener('change', sync)
      reducedQuery.removeEventListener('change', sync)
      cursor.dataset.state = 'off'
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
