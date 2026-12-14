import { useEffect, useRef } from 'react'
import { useReducedMotion } from './hooks'

const wrap = (min, max, v) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

/**
 * Endless row of words that drifts sideways. Scrolling the page speeds it
 * up, and scrolling back up flips its direction.
 * `baseVelocity` is in px per second; a negative value runs it the other way.
 */
export default function Marquee({ items, baseVelocity = 40, variant, ariaHidden = false }) {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const groupRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    const track = trackRef.current
    const group = groupRef.current
    if (reduce || !root || !track || !group) return undefined

    let width = group.offsetWidth
    const resize = new ResizeObserver(() => {
      width = group.offsetWidth
    })
    resize.observe(group)

    // Skip the work entirely while the strip is off screen.
    let onScreen = true
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
    })
    visibility.observe(root)

    let x = 0
    let direction = 1
    let lastY = window.scrollY
    let smoothVelocity = 0
    let last = performance.now()
    let frame = requestAnimationFrame(function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.064)
      last = now

      // Scroll speed in px/s, smoothed so the strip eases rather than jerks.
      const y = window.scrollY
      const velocity = dt > 0 ? (y - lastY) / dt : 0
      lastY = y
      smoothVelocity += (velocity - smoothVelocity) * (1 - Math.exp(-dt * 10))
      const boost = smoothVelocity / 250 // 1000 px/s of scrolling = 4x speed
      if (boost < -0.05) direction = -1
      else if (boost > 0.05) direction = 1

      if (onScreen && width) {
        let moveBy = direction * baseVelocity * dt
        moveBy += moveBy * Math.abs(boost)
        x = wrap(-width, 0, x - moveBy)
        track.style.translate = `${x.toFixed(2)}px 0`
      }
      frame = requestAnimationFrame(loop)
    })

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
    }
  }, [reduce, baseVelocity])

  return (
    <div
      ref={rootRef}
      className={variant ? `marquee marquee--${variant}` : 'marquee'}
      aria-hidden={ariaHidden || undefined}
    >
      <div ref={trackRef} className="marquee-track">
        {[0, 1, 2].map((copy) => (
          <ul
            key={copy}
            ref={copy === 0 ? groupRef : undefined}
            className="marquee-group"
            aria-hidden={copy > 0 || undefined}
          >
            {items.map((item) => (
              <li key={item} className="marquee-item">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
