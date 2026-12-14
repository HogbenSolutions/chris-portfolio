import { useEffect, useMemo, useState } from 'react'
import SpotlightCard from './fx/SpotlightCard'
import { usePresence, useReducedMotion } from './fx/hooks'
import './CodeWindow.css'

const CODE = `const buildApp = () => {
  const backend = express()
    .use(mongooseDB)
    .use(authentication)

  const frontend = <App />
    .render(backend.api)

  return deploy(frontend)
}`

const LINE_COUNT = CODE.split('\n').length

// Tiny highlighter for the snippet above: whitespace, JSX tag, keyword,
// .property, function call, identifier, punctuation.
const TOKEN_RE = /(\s+)|(<\w+\s*\/>)|\b(const|return)\b|(\.\w+)|(\w+)(?=\(|\s=\s\()|(\w+)|(=>|[=(){}.])/g

function tokenize(src) {
  const tokens = []
  for (const m of src.matchAll(TOKEN_RE)) {
    const [text, ws, tag, kw, prop, fn, id] = m
    const type = ws ? 'ws' : tag ? 'tag' : kw ? 'kw' : prop ? 'prop' : fn ? 'fn' : id ? 'id' : 'punc'
    tokens.push({ text, type })
  }
  return tokens
}

const TOKENS = tokenize(CODE)

// Vary the gap between keystrokes so it reads like a person typing.
function keystrokeDelay(typed) {
  if (typed === '\n') return 170
  if (typed === ' ') return 30
  return 18 + Math.random() * 40
}

export default function CodeWindow({ startDelay = 1200 }) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? CODE.length : 0)
  const [run, setRun] = useState(0)
  const done = count >= CODE.length
  const toast = usePresence(done, 200)

  useEffect(() => {
    if (reduce) {
      setCount(CODE.length)
      return undefined
    }
    let i = 0
    let timer
    setCount(0)
    const tick = () => {
      const typed = CODE[i]
      i += 1
      // Editors auto-indent, so jump straight over leading spaces.
      if (typed === '\n') while (CODE[i] === ' ') i += 1
      setCount(i)
      if (i < CODE.length) timer = setTimeout(tick, keystrokeDelay(typed))
    }
    timer = setTimeout(tick, run === 0 ? startDelay : 400)
    return () => clearTimeout(timer)
  }, [run, reduce, startDelay])

  const visible = useMemo(() => {
    const out = []
    let remaining = count
    for (const t of TOKENS) {
      if (remaining <= 0) break
      out.push({ type: t.type, text: t.text.slice(0, remaining) })
      remaining -= t.text.length
    }
    return out
  }, [count])

  return (
    <div className="code-stage">
      <SpotlightCard tilt={6} className="code-card">
        <figure className="code-window">
          <figcaption className="sr-only">
            Animated code editor writing a full-stack app and deploying it
          </figcaption>

          <div className="code-titlebar">
            <div className="traffic" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="code-tabs" aria-hidden="true">
              <span className="code-tab is-active">app.jsx</span>
              <span className="code-tab">server.js</span>
            </div>
            <button
              type="button"
              className="code-replay"
              onClick={() => setRun((r) => r + 1)}
              disabled={!done}
              aria-label="Replay the typing animation"
              title="Replay"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7" />
                <polyline points="3 3 3 9 9 9" />
              </svg>
            </button>
          </div>

          <div className="code-body" aria-hidden="true">
            <div className="code-gutter">
              {Array.from({ length: LINE_COUNT }, (_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>
            <pre className="code-pre">
              {/* invisible full copy reserves the final size so nothing jumps */}
              <code className="code-ghost">{CODE}</code>
              <code className="code-typed">
                {visible.map((t, i) => (
                  <span key={i} className={`tok-${t.type}`}>
                    {t.text}
                  </span>
                ))}
                <span className={done ? 'caret is-idle' : 'caret'} />
              </code>
            </pre>
          </div>

          <div className="code-status">
            <span
              className="code-progress"
              style={{ transform: `scaleX(${count / CODE.length})` }}
              aria-hidden="true"
            />
            <span className="code-branch">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="6" cy="6" r="2.5" />
                <circle cx="6" cy="18" r="2.5" />
                <circle cx="18" cy="8" r="2.5" />
                <path d="M6 8.5v7M18 10.5c0 4-6 3-11 6" />
              </svg>
              main
            </span>
            <span key={done ? 'ready' : 'typing'} className={done ? 'code-state is-ok' : 'code-state'}>
              {done ? 'Build passed' : 'Compiling…'}
            </span>
          </div>
        </figure>

        {toast.mounted && (
          <div className={toast.leaving ? 'deploy-toast is-leaving' : 'deploy-toast'} aria-hidden="true">
            <span className="deploy-check">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="deploy-text">
              <strong>Deployed to production</strong>
              <small>All checks passed</small>
            </span>
          </div>
        )}
      </SpotlightCard>
    </div>
  )
}
