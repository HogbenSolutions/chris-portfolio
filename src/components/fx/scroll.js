import { useEffect, useRef } from 'react'
import { useSpring } from './spring'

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

/**
 * Like useScrollY, but the value glides instead of jumping. `measure()`
 * returns where things should be for the current scroll position (or null
 * to skip); `render(value)` draws them. A fast flick then plays out over
 * about a third of a second instead of in a single frame. With `smooth`
 * false (reduced motion) it follows the scroll exactly.
 */
const SCRUB_SPRING = { stiffness: 170, damping: 26, restDelta: 0.0005 }

export function useScrollScrub(measure, render, { smooth = true } = {}) {
  const measureRef = useRef(measure)
  const smoothRef = useRef(smooth)
  measureRef.current = measure
  smoothRef.current = smooth
  const started = useRef(false)
  const spring = useSpring(render, SCRUB_SPRING)

  useScrollY(() => {
    const target = measureRef.current()
    if (target == null) return
    // Land in place on first paint, e.g. when the page reloads mid-way down.
    if (!started.current || !smoothRef.current) {
      started.current = true
      spring.jump(target)
    } else {
      spring.set(target)
    }
  })
  return spring
}

// ---------- Scroll speed ----------
let speed = 0
let lastY = 0
let lastTime = 0
let tracking = false

function trackSpeed() {
  const now = performance.now()
  const y = window.scrollY
  const dt = now - lastTime
  // After a pause, start fresh rather than averaging over the gap.
  if (dt > 120) speed = 0
  else if (dt > 0) speed = speed * 0.5 + (Math.abs(y - lastY) / dt) * 500
  lastY = y
  lastTime = now
}

/** Start measuring scroll speed (safe to call more than once). */
export function trackScrollSpeed() {
  if (tracking || typeof window === 'undefined') return
  tracking = true
  lastY = window.scrollY
  lastTime = performance.now()
  window.addEventListener('scroll', trackSpeed, { passive: true })
}

/**
 * Whether the page is moving fast enough that the visitor is skimming:
 * more than 2.5 screen heights a second.
 */
export function isScrollingFast() {
  if (performance.now() - lastTime > 150) return false
  return speed > window.innerHeight * 2.5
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
