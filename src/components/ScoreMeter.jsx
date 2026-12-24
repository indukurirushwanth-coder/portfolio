import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window === 'undefined' ||
  !('IntersectionObserver' in window) ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * An animated score bar for a completed qualification.
 * The percentage counts up and the bar fills the first time the meter
 * scrolls into view. Both are rendered from the real score, and the
 * final value is always visible when motion is reduced or unsupported.
 */
export function ScoreMeter({ obtained, total, label = 'Score' }) {
  const percentage = total > 0 ? (obtained / total) * 100 : 0
  const target = Number(percentage.toFixed(1))

  const elementRef = useRef(null)
  const [value, setValue] = useState(() =>
    prefersReducedMotion() ? target : 0,
  )
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const element = elementRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsVisible(true)
        observer.disconnect()
      },
      { threshold: 0.35 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return undefined

    let frame = 0
    const duration = 1100
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      // Ease-out so the number settles instead of stopping abruptly.
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.round(target * eased * 10) / 10)

      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isVisible, target])

  return (
    <div
      ref={elementRef}
      className={`score-meter ${isVisible ? 'is-visible' : ''}`.trim()}
      style={{
        '--score-value': `${target}%`,
        '--score-delay': '140ms',
      }}
    >
      <div className="score-meter__head">
        <span className="card-kicker">{label}</span>
        <span className="score-meter__value" aria-hidden="true">
          <strong>{value.toFixed(1)}%</strong>
        </span>
      </div>

      <div
        className="score-meter__track"
        role="img"
        aria-label={`${label}: ${obtained} out of ${total}, ${target}%`}
      >
        <span className="score-meter__fill" aria-hidden="true" />
      </div>

      <p className="score-meter__marks" aria-hidden="true">
        <span>
          {obtained} / {total}
        </span>
        <span>{target}%</span>
      </p>
    </div>
  )
}
