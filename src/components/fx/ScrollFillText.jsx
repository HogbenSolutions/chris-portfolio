import { useMemo, useRef } from 'react'
import { useReducedMotion } from './hooks'
import { clamp, scrollProgress, useScrollScrub } from './scroll'

const DIM = 0.14

// Words wrapped in *asterisks* are highlighted, e.g. "I build *every layer.*"
function parse(text) {
  const words = []
  let highlight = false
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let w = raw
    if (w.startsWith('*')) {
      highlight = true
      w = w.slice(1)
    }
    const hl = highlight
    if (w.endsWith('*')) {
      highlight = false
      w = w.slice(0, -1)
    }
    words.push({ text: w, hl })
  }
  return words
}

/**
 * Paragraph whose words light up one by one as it scrolls through view.
 * The fill glides after the scroll position, so a fast flick still reads.
 */
export default function ScrollFillText({ text, className = '', as: Tag = 'p' }) {
  const ref = useRef(null)
  const wordRefs = useRef([])
  const lastOpacity = useRef([])
  const words = useMemo(() => parse(text), [text])
  const plain = words.map((w) => w.text).join(' ')
  const reduce = useReducedMotion()

  const render = (progress) => {
    const n = words.length
    wordRefs.current.forEach((span, i) => {
      if (!span) return
      // Each word fades in over a short window that overlaps its neighbours.
      const start = i / n
      const end = Math.min(1, start + 2.5 / n)
      const t = clamp((progress - start) / (end - start), 0, 1)
      const opacity = Math.round((DIM + (1 - DIM) * t) * 1000) / 1000
      if (lastOpacity.current[i] !== opacity) {
        lastOpacity.current[i] = opacity
        span.style.opacity = String(opacity)
      }
    })
  }
  useScrollScrub(() => (ref.current ? scrollProgress(ref.current, 0.85, 0.6) : null), render, {
    smooth: !reduce,
  })

  return (
    <Tag ref={ref} className={`scroll-fill ${className}`.trim()}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span
              ref={(el) => {
                wordRefs.current[i] = el
              }}
              className={w.hl ? 'sf-word hl' : 'sf-word'}
              style={{ opacity: DIM }}
            >
              {w.text}
            </span>{' '}
          </span>
        ))}
      </span>
    </Tag>
  )
}
