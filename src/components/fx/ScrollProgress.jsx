import { useRef } from 'react'
import { useScrollY } from './scroll'
import { useSpring } from './spring'

/** Thin bar along the top of the window that fills as the page scrolls. */
export default function ScrollProgress() {
  const ref = useRef(null)
  const spring = useSpring(
    (v) => {
      if (ref.current) ref.current.style.transform = `scaleX(${v.toFixed(4)})`
    },
    { stiffness: 200, damping: 30, restDelta: 0.0005 }
  )

  useScrollY((y) => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    spring.set(max > 0 ? y / max : 0)
  })

  return <div ref={ref} className="scroll-progress" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
}
