import { useRef } from 'react'
import { entranceClass, useEntrance } from './hooks'

/**
 * Headline whose words rise out of a mask one after another, either on
 * load or (with `inView`) when it scrolls into view. The animation itself
 * is CSS; see .rw in fx.css.
 *
 * Screen readers get the whole line from aria-label, so use it as a heading
 * (or another element that can carry a label); the animated words are
 * aria-hidden. Search engines read the words themselves, once.
 * `segments` lets part of the line carry its own class, e.g.
 *   [{ text: 'Web apps' }, { text: 'that scale', className: 'gradient' }]
 */
export default function RevealWords({
  as: Tag = 'span',
  text,
  segments,
  className = '',
  delay = 0,
  stagger = 0.06,
  inView = false,
  ...rest
}) {
  const ref = useRef(null)
  const entrance = useEntrance(ref, { margin: '-10%' })
  // Without `inView` it plays straight away, on load.
  const state = inView ? entranceClass(entrance) : ' is-visible'

  const parts = segments ?? [{ text }]
  const fullText = parts.map((p) => p.text).join(' ')
  const words = parts.flatMap((p) =>
    p.text
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ w, className: p.className }))
  )

  return (
    <Tag
      ref={ref}
      className={`rw${state} ${className}`.trim()}
      style={{ '--rw-delay': `${delay}s`, '--rw-stagger': `${stagger}s` }}
      aria-label={fullText}
      {...rest}
    >
      <span aria-hidden="true">
        {words.map(({ w, className: wordClass }, i) => (
          <span key={i}>
            <span className="rw-mask">
              <span className={wordClass ? `rw-word ${wordClass}` : 'rw-word'} style={{ '--i': i }}>
                {w}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </Tag>
  )
}
