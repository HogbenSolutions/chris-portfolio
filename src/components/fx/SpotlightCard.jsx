import { useRef } from 'react'
import { entranceClass, useEntrance, useReducedMotion } from './hooks'
import { useSpring } from './spring'

const TILT_SPRING = { stiffness: 220, damping: 22, mass: 0.6 }
// Tilting cards always keep a 3D transform, even flat. Dropping it when the
// tilt settles makes the browser re-render the card's text, a visible snap.
const tiltTransform = (x, y) =>
  `perspective(1000px) rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`
const FLAT = tiltTransform(0, 0)

/**
 * A surface with a light that follows the pointer and a glowing edge.
 * - `tilt` (max degrees) makes it lean towards the pointer in 3D.
 * - `reveal` fades it up when it scrolls into view, after `revealDelay` seconds.
 * Tilt uses `transform` and the reveal uses `translate`, so they never clash.
 */
export default function SpotlightCard({
  as: Tag = 'div',
  tilt = 0,
  reveal = false,
  revealDelay = 0,
  className = '',
  style,
  onPointerMove,
  onPointerLeave,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const entrance = useEntrance(ref)
  const angle = useRef({ x: 0, y: 0 })
  const canTilt = tilt > 0 && !reduce

  const applyTilt = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = tiltTransform(angle.current.x, angle.current.y)
  }
  const rotateX = useSpring((v) => {
    angle.current.x = v
    applyTilt()
  }, TILT_SPRING)
  const rotateY = useSpring((v) => {
    angle.current.y = v
    applyTilt()
  }, TILT_SPRING)

  const handleMove = (e) => {
    const el = ref.current
    if (el) {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
      if (canTilt && e.pointerType === 'mouse') {
        rotateY.set((px - 0.5) * tilt * 2)
        rotateX.set((0.5 - py) * tilt * 2)
      }
    }
    onPointerMove?.(e)
  }

  const handleLeave = (e) => {
    rotateX.set(0)
    rotateY.set(0)
    onPointerLeave?.(e)
  }

  let classes = `spotlight ${className}`.trim()
  if (reveal) classes += ` reveal${entranceClass(entrance)}`
  let styles = style
  if (canTilt) styles = { transform: FLAT, ...styles }
  if (reveal) styles = { '--reveal-delay': `${revealDelay}s`, ...styles }

  return (
    <Tag
      ref={ref}
      className={classes}
      style={styles}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
