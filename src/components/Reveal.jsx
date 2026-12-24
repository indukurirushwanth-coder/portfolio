import { useEffect, useRef, useState } from 'react'

function assignRef(target, node) {
  if (!target) return
  if (typeof target === 'function') target(node)
  else target.current = node
}

/**
 * Adds a small entrance animation the first time an element scrolls into view.
 * The CSS itself disables the effect when the visitor prefers reduced motion.
 *
 * `ref` is accepted as a regular prop so callers can reach the rendered node.
 */
export function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
  ref,
  ...rest
}) {
  const elementRef = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false

    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
  })

  useEffect(() => {
    if (isVisible) return undefined

    const element = elementRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <Tag
      ref={(node) => {
        elementRef.current = node
        assignRef(ref, node)
      }}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
