import { useEffect } from 'react'

/**
 * Moves the soft highlight of every `.glow-card` toward the pointer.
 * One delegated listener keeps this cheap no matter how many cards exist.
 * Touch and reduced-motion visitors simply keep the static card style.
 */
export function useSpotlight() {
  useEffect(() => {
    const hasPointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!hasPointer.matches) return undefined

    let current = null

    const handleMove = (event) => {
      const card = event.target.closest?.('.glow-card')
      if (!card) return

      const rect = card.getBoundingClientRect()
      card.style.setProperty('--glow-x', `${event.clientX - rect.left}px`)
      card.style.setProperty('--glow-y', `${event.clientY - rect.top}px`)

      if (current !== card) {
        current?.removeAttribute('data-glowing')
        card.setAttribute('data-glowing', '')
        current = card
      }
    }

    const handleLeave = () => {
      current?.removeAttribute('data-glowing')
      current = null
    }

    document.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerleave', handleLeave)

    return () => {
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
    }
  }, [])
}
