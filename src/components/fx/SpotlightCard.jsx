import { useRef } from 'react'
import { useInView, useReducedMotion } from './hooks'
import { useSpring } from './spring'

const TILT_SPRING = { stiffness: 220, damping: 22, mass: 0.6 }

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
  const seen = useInView(ref)
  const angle = useRef({ x: 0, y: 0 })

  const applyTilt = () => {
    const el = ref.current
    if (!el) return
    const { x, y } = angle.current
    el.style.transform =
      Math.abs(x) < 0.01 && Math.abs(y) < 0.01
        ? ''
        : `perspective(1000px) rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`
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
      if (tilt > 0 && !reduce && e.pointerType === 'mouse') {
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
  if (reveal) classes += seen ? ' reveal is-visible' : ' reveal'

  return (
    <Tag
      ref={ref}
      className={classes}
      style={reveal ? { '--reveal-delay': `${revealDelay}s`, ...style } : style}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
