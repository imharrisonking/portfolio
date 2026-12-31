import { useTheme } from 'next-themes'
import { useEffect, useRef } from 'react'
import type { WorkItem } from '../data'
import { mountDitherCard, type DitherCardController } from '../lib/onebit'

type BayerWorkCardProps = {
  item: WorkItem
}

export function BayerWorkCard({ item }: BayerWorkCardProps) {
  const articleRef = useRef<HTMLElement | null>(null)
  const shotRef = useRef<HTMLAnchorElement | null>(null)
  const ctrlRef = useRef<DitherCardController | null>(null)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const article = articleRef.current
    const shot = shotRef.current
    if (!article || !shot) return

    const isDark = document.documentElement.classList.contains('dark')
    const ctrl = mountDitherCard(shot, item.scene, {
      cell: 2,
      equalize: false,
      darkHex: isDark ? '#161618' : '#000000',
      lightHex: isDark ? '#e7e5e4' : '#ffffff',
    })
    ctrlRef.current = ctrl

    const onEnter = () => ctrl.setTarget(1)
    const onLeave = () => ctrl.setTarget(0)

    article.addEventListener('pointerenter', onEnter)
    article.addEventListener('pointerleave', onLeave)
    article.addEventListener('focusin', onEnter)
    article.addEventListener('focusout', onLeave)

    const finePtr = matchMedia('(hover: hover) and (pointer: fine)').matches
    let io: IntersectionObserver | null = null
    if (!finePtr && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ctrl.setTarget(entry.isIntersecting ? 1 : 0)
          })
        },
        { rootMargin: '-38% 0px -38% 0px', threshold: 0.01 },
      )
      io.observe(article)
    }

    return () => {
      article.removeEventListener('pointerenter', onEnter)
      article.removeEventListener('pointerleave', onLeave)
      article.removeEventListener('focusin', onEnter)
      article.removeEventListener('focusout', onLeave)
      io?.disconnect()
      ctrl.destroy()
      ctrlRef.current = null
    }
  }, [item.scene])

  useEffect(() => {
    if (!resolvedTheme) return
    const isDark = resolvedTheme === 'dark'
    ctrlRef.current?.setColors(
      isDark ? '#161618' : '#000000',
      isDark ? '#e7e5e4' : '#ffffff',
    )
  }, [resolvedTheme])

  return (
    <article ref={articleRef} data-resolve="">
      <a
        ref={shotRef}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-shot"
        data-over=""
        aria-label={item.name}
      >
        <canvas className="scene-canvas" aria-hidden="true" />
        <canvas className="dither-canvas" aria-hidden="true" />
      </a>
      <div className="portfolio-meta">
        <h2>
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            {item.name}
          </a>
          {item.codeHref ? (
            <a
              href={item.codeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="more"
            >
              code
            </a>
          ) : null}
        </h2>
        <span>{item.dateOrLocation}</span>
      </div>
      <p className="portfolio-sub">
        <span>{item.subtitle}</span>
        {item.secondaryMeta ? <span>{item.secondaryMeta}</span> : null}
      </p>
      {item.bullets?.length ? (
        <ul>
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}
    </article>
  )
}
