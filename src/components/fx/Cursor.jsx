import { useEffect, useRef, useState } from 'react'
import useMediaQuery from './useMediaQuery'
import { useReducedMotion } from './hooks'
import { useSpring } from './spring'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]'
const RING_SPRING = { stiffness: 450, damping: 34, mass: 0.4, initial: -400 }
const GLOW_SPRING = { stiffness: 70, damping: 20, initial: -400 }

/**
 * A ring that trails the mouse and swells over anything clickable, plus a
 * soft light that drifts behind the page content. The native cursor stays.
 * Only rendered for mouse users who haven't asked for reduced motion.
 */
export default function Cursor() {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduce = useReducedMotion()
  if (!finePointer || reduce) return null
  return <CursorLayers />
}

function useFollower(elRef, config) {
  const pos = useRef({ x: config.initial, y: config.initial })
  const place = () => {
    if (elRef.current) elRef.current.style.translate = `${pos.current.x.toFixed(1)}px ${pos.current.y.toFixed(1)}px`
  }
  const x = useSpring((v) => {
    pos.current.x = v
    place()
  }, config)
  const y = useSpring((v) => {
    pos.current.y = v
    place()
  }, config)
  return {
    set: (px, py) => {
      x.set(px)
      y.set(py)
    },
    jump: (px, py) => {
      x.jump(px)
      y.jump(py)
    },
  }
}

function CursorLayers() {
  const ringRef = useRef(null)
  const glowRef = useRef(null)
  const ring = useFollower(ringRef, RING_SPRING)
  const glow = useFollower(glowRef, GLOW_SPRING)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    let onScreen = false
    const move = (e) => {
      // Arriving from outside the window: start at the pointer, don't fly in.
      if (!onScreen) {
        ring.jump(e.clientX, e.clientY)
        glow.jump(e.clientX, e.clientY)
        onScreen = true
      }
      ring.set(e.clientX, e.clientY)
      glow.set(e.clientX, e.clientY)
      setVisible(true)
    }
    const over = (e) => setActive(Boolean(e.target.closest?.(INTERACTIVE)))
    const leaveWindow = (e) => {
      if (!e.relatedTarget) {
        onScreen = false
        setVisible(false)
      }
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('mouseout', leaveWindow)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('mouseout', leaveWindow)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
    // ring and glow are created once and never change, so this runs once.
  }, [])

  const state = `${visible ? ' is-visible' : ''}${active ? ' is-active' : ''}${pressed ? ' is-pressed' : ''}`

  return (
    <>
      <div ref={glowRef} className={`cursor-glow${state}`} aria-hidden="true" />
      <div ref={ringRef} className={`cursor-ring${state}`} aria-hidden="true" />
    </>
  )
}
