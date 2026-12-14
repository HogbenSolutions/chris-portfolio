import { useEffect, useState } from 'react'
import useMediaQuery from './useMediaQuery'

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/**
 * Becomes true once the element's top edge has risen `margin` above the
 * bottom of the screen ('-12%' = 12% of the screen height above it).
 * Works for elements of any height.
 */
export function useInView(ref, { margin = '-12%', once = true } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin: `0px 0px ${margin} 0px` }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, margin, once])

  return inView
}

/**
 * Keeps something on screen for `exitMs` after `show` turns false, so it
 * can play an exit animation first. `leaving` is true during that time.
 * With `exitMs` of 0 it unmounts immediately.
 */
export function usePresence(show, exitMs = 250) {
  const [rendered, setRendered] = useState(show)

  useEffect(() => {
    if (show) {
      setRendered(true)
      return undefined
    }
    const timer = setTimeout(() => setRendered(false), exitMs)
    return () => clearTimeout(timer)
  }, [show, exitMs])

  const mounted = show || (exitMs > 0 && rendered)
  return { mounted, leaving: mounted && !show }
}

/** Whether to morph with the browser's View Transitions API. */
export function canMorph() {
  return (
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}
