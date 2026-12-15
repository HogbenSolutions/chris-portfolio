import { useRef } from 'react'
import { entranceClass, useEntrance } from './hooks'

/**
 * Fades and slides its content up the first time it scrolls into view.
 * Skimming past plays it quickly instead (see useEntrance).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const entrance = useEntrance(ref)

  return (
    <Tag
      ref={ref}
      className={`reveal${entranceClass(entrance)} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
