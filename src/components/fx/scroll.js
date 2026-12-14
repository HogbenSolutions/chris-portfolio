import { useEffect, useRef } from 'react'

// One scroll listener for the whole site, batched to one call per frame.
const listeners = new Set()
let queued = false

function flush() {
  queued = false
  const y = window.scrollY
  listeners.forEach((fn) => fn(y))
}

function schedule() {
  if (!queued) {
    queued = true
    requestAnimationFrame(flush)
  }
}

/** Call `fn(scrollY)` now and on every scroll or resize. Returns an unsubscribe function. */
export function subscribeScroll(fn) {
  if (!listeners.size) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  }
  listeners.add(fn)
  fn(window.scrollY)
  return () => {
    listeners.delete(fn)
    if (!listeners.size) {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }
}

/** Run `onScroll(scrollY)` on every scroll frame for as long as the component is mounted. */
export function useScrollY(onScroll) {
  const callback = useRef(onScroll)
  callback.current = onScroll
  useEffect(() => subscribeScroll((y) => callback.current(y)), [])
}

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max)

/**
 * How far an element has travelled through the screen, from 0 to 1.
 * It is 0 when the element's top is `start` of the way down the screen and
 * 1 when its bottom is `end` of the way down (0 = top edge, 1 = bottom edge).
 */
export function scrollProgress(el, start = 1, end = 0) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  const distance = rect.height + (start - end) * vh
  return distance > 0 ? clamp((start * vh - rect.top) / distance, 0, 1) : 0
}
