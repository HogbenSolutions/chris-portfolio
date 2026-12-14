import { useEffect, useRef } from 'react'

/**
 * A damped spring that moves one number towards a target, like a weight on
 * a spring. `onUpdate` gets every new value. It only runs on animation
 * frames while it is moving, then goes to sleep.
 *
 *   const spring = createSpring((v) => (el.style.translate = `${v}px 0`))
 *   spring.set(120)   // springs over to 120
 *   spring.jump(0)    // snaps to 0 without animating
 */
export function createSpring(
  onUpdate,
  { stiffness = 170, damping = 26, mass = 1, restDelta = 0.01, initial = 0 } = {}
) {
  let value = initial
  let velocity = 0
  let target = initial
  let frame = 0
  let last = 0

  const step = (now) => {
    const dt = Math.min(Math.max((now - last) / 1000, 0), 1 / 30)
    last = now

    // Several small physics steps per frame keep stiff springs stable.
    const substeps = Math.max(1, Math.ceil(dt * 240))
    const h = dt / substeps
    for (let i = 0; i < substeps; i += 1) {
      const force = -stiffness * (value - target) - damping * velocity
      velocity += (force / mass) * h
      value += velocity * h
    }

    if (Math.abs(velocity) < restDelta * 10 && Math.abs(target - value) < restDelta) {
      value = target
      velocity = 0
      frame = 0
      onUpdate(value)
      return
    }
    onUpdate(value)
    frame = requestAnimationFrame(step)
  }

  return {
    set(next) {
      target = next
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(step)
      }
    },
    jump(next) {
      cancelAnimationFrame(frame)
      frame = 0
      value = next
      target = next
      velocity = 0
      onUpdate(value)
    },
    get: () => value,
    stop() {
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}

/** A spring that lives as long as the component. `onUpdate` can change between renders. */
export function useSpring(onUpdate, options) {
  const callback = useRef(onUpdate)
  callback.current = onUpdate
  const spring = useRef(null)
  if (!spring.current) spring.current = createSpring((v) => callback.current(v), options)
  useEffect(() => () => spring.current.stop(), [])
  return spring.current
}

// Same curve as CSS cubic-bezier(0.22, 1, 0.36, 1), used across the site.
export const easeOutQuint = (t) => 1 - (1 - t) ** 5

/** Animate a number from `from` to `to` over `duration` seconds. Returns a cancel function. */
export function tween({ from = 0, to, duration = 1, delay = 0, ease = easeOutQuint, onUpdate }) {
  let frame = 0
  let start = 0
  const step = (now) => {
    if (!start) start = now + delay * 1000
    const t = Math.min(Math.max((now - start) / (duration * 1000), 0), 1)
    onUpdate(from + (to - from) * ease(t))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(frame)
}
