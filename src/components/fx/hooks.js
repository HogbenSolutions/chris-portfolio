import { useEffect, useState } from 'react'
import useMediaQuery from './useMediaQuery'
import { isScrollingFast, trackScrollSpeed } from './scroll'

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

const HIDDEN = { visible: false, quick: false }

/**
 * Decides when an element plays its entrance: once its top edge has risen
 * `margin` above the bottom of the screen ('-12%' = 12% of the screen
 * height). Works for elements of any height.
 *
 * `quick` is true when the visitor is skimming (scrolling fast) or the
 * element is already above the screen, e.g. after a reload part-way down.
 * Entrances then play in a fraction of the time, so the content is in
 * place by the time the page stops moving.
 */
export function useEntrance(ref, { margin = '-12%' } = {}) {
  const [state, setState] = useState(HIDDEN)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    trackScrollSpeed()
    const observer = new IntersectionObserver(
      ([entry]) => {
        const passed = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0
        if (!entry.isIntersecting && !passed) return
        setState({ visible: true, quick: passed || isScrollingFast() })
        observer.disconnect()
      },
      { rootMargin: `0px 0px ${margin} 0px` }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, margin])

  return state
}

/** The class names for an element using useEntrance. */
export const entranceClass = ({ visible, quick }) =>
  visible ? (quick ? ' is-visible is-quick' : ' is-visible') : ''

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
