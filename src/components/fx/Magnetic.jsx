import { useRef } from 'react'
import { useReducedMotion } from './hooks'
import { useSpring } from './spring'

const SPRING = { stiffness: 260, damping: 18, mass: 0.4 }

/** Pulls its child towards the mouse pointer, then springs back. */
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const pos = useRef({ x: 0, y: 0 })

  const apply = () => {
    if (ref.current) ref.current.style.translate = `${pos.current.x.toFixed(2)}px ${pos.current.y.toFixed(2)}px`
  }
  const x = useSpring((v) => {
    pos.current.x = v
    apply()
  }, SPRING)
  const y = useSpring((v) => {
    pos.current.y = v
    apply()
  }, SPRING)

  const handleMove = (e) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    // Measure from the resting position, not wherever it has been pulled to.
    x.set((e.clientX - (r.left - pos.current.x + r.width / 2)) * strength)
    y.set((e.clientY - (r.top - pos.current.y + r.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <span
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </span>
  )
}
