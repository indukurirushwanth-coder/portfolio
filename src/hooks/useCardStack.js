import { useEffect, useRef } from 'react'

/**
 * Drives the "cards stack as you scroll" effect.
 *
 * The stack is given a fixed height so its cards can overlap. As the section
 * scrolls through the viewport, each card (except the last) lifts up slightly
 * and dims while the card after it slides over the top of it.
 *
 * Everything is written straight to CSS custom properties, so the scroll stays
 * on the compositor: no React re-render per frame.
 */
export function useCardStack(itemCount) {
  const containerRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const container = containerRef.current
    const cards = cardRefs.current.filter(Boolean)
    if (!container || cards.length < 2) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    let frame = 0
    let travel = 0

    const write = () => {
      frame = 0
      const top = container.getBoundingClientRect().top
      const progress = Math.min(Math.max(-top / (travel || 1), 0), 1)
      container.style.setProperty('--stack-progress', String(progress))

      cards.forEach((card, index) => {
        // Each step covers an equal slice of the scroll distance.
        const step = Math.min(Math.max(progress * (itemCount - 1) - index, 0), 1)
        card.style.setProperty('--step', String(step))
      })
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(write)
    }

    const measure = () => {
      const first = cards[0]
      const last = cards[cards.length - 1]
      const height = container.offsetHeight
      // The distance the section must scroll before the last card is in place.
      travel = Math.max(height - window.innerHeight * 0.45, 1)
      container.style.setProperty('--stack-travel', `${travel}px`)
      // Offset of the last card's top, used to size the sticky area.
      container.style.setProperty(
        '--stack-tail',
        `${Math.max(last.offsetTop + last.offsetHeight - first.offsetTop, 1)}px`,
      )
      schedule()
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [itemCount])

  return { containerRef, cardRefs }
}
