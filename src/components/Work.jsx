import { useEffect, useRef } from 'react'
import Reveal from './fx/Reveal'
import RevealWords from './fx/RevealWords'
import SpotlightCard from './fx/SpotlightCard'
import Magnetic from './fx/Magnetic'
import useMediaQuery from './fx/useMediaQuery'
import { useReducedMotion } from './fx/hooks'
import { clamp, scrollProgress, useScrollScrub } from './fx/scroll'
import './Work.css'

// Real products, described from their live sites and their source code.
const WORK = [
  {
    id: 'bookanything',
    name: 'Book Anything',
    domain: 'bookanything.dev',
    url: 'https://bookanything.dev',
    status: 'Live',
    kicker: 'Website builder & booking platform',
    pitch:
      'Lets small, independent UK businesses build a website and take bookings and payments, without paying commission.',
    features: [
      "Payments go straight into each business's own Stripe account",
      'Two-way Google Calendar sync for every member of the team',
      '19 ready-made templates, from salons to tradespeople',
      'Gift vouchers, memberships, deposits, a shop and discount codes',
      'Demo businesses anyone can log in to and try',
    ],
    stack: ['Next.js', 'MongoDB', 'Stripe', 'Google Calendar API', 'Claude API', 'Vercel'],
    secondary: { label: 'Try the live demo', href: 'https://bookanything.dev/#demos' },
    accent: '#34d399',
    accentInk: '#04140d',
    shots: {
      desktop: '/images/work/bookanything-desktop.webp',
      mobile: '/images/work/bookanything-mobile.webp',
    },
  },
  {
    id: 'modelling',
    name: 'Modelling.Network',
    domain: 'modelling.network',
    url: 'https://modelling.network',
    status: 'Beta',
    kicker: 'Networking platform for UK creatives',
    pitch:
      "Helps models, photographers and other creatives find each other by where they'll shoot, with rates shown upfront.",
    features: [
      'Search by shoot location, using coverage areas drawn on a map',
      'Travel costs worked out from real road miles',
      "Two-way Google Calendar sync, so busy time can't be booked",
      'One log-in, with a separate profile for each role',
      'Direct messaging, plus group shoots and tours people can book',
    ],
    stack: ['Next.js', 'TypeScript', 'Express', 'MongoDB', 'Mapbox', 'Google Calendar API'],
    secondary: { label: 'Browse profiles', href: 'https://modelling.network/profiles' },
    accent: '#f4f4f5',
    accentInk: '#0a0a0a',
    shots: {
      desktop: '/images/work/modelling-desktop.webp',
      mobile: '/images/work/modelling-mobile.webp',
    },
  },
]

// Large screens pin each case while its site scrolls inside the browser frame.
const PIN_QUERY = '(min-width: 1025px) and (min-height: 720px)'
const pad = (n) => String(n).padStart(2, '0')

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

function WorkCase({ project, index }) {
  const caseRef = useRef(null)
  const visualRef = useRef(null)
  const viewportRef = useRef(null)
  const shotRef = useRef(null)
  const thumbRef = useRef(null)
  const phoneRef = useRef(null)
  const reduce = useReducedMotion()
  const pinned = useMediaQuery(PIN_QUERY) && !reduce
  const titleId = `case-${project.id}-title`

  // How far through the case the page has scrolled, from 0 to 1.
  const measure = () => {
    if (reduce || !caseRef.current || !visualRef.current) return null
    return pinned
      ? scrollProgress(caseRef.current, 0, 1) // through the pinned stretch
      : scrollProgress(visualRef.current, 1, 0) // as the frame crosses the screen
  }

  // Scroll the site's screenshot through the browser frame to match.
  const render = (p) => {
    const shot = shotRef.current
    const viewport = viewportRef.current
    if (reduce || !shot || !viewport) return
    // Hold briefly at the top and bottom of the site.
    const t = pinned ? clamp((p - 0.05) / 0.85, 0, 1) : clamp((p - 0.25) / 0.5, 0, 1)

    const travel = Math.max(0, shot.offsetHeight - viewport.clientHeight)
    shot.style.translate = `0 ${(-t * travel).toFixed(1)}px`

    if (thumbRef.current && shot.offsetHeight) {
      const track = viewport.clientHeight - 8
      const thumb = Math.max(28, (track * viewport.clientHeight) / shot.offsetHeight)
      thumbRef.current.style.height = `${thumb.toFixed(1)}px`
      thumbRef.current.style.translate = `0 ${(t * (track - thumb)).toFixed(1)}px`
    }
    if (phoneRef.current) phoneRef.current.style.translate = `0 ${((0.5 - p) * 80).toFixed(1)}px`
  }
  // Glides after the scroll, so a fast flick doesn't jump the screenshot.
  const scrub = useScrollScrub(measure, render)

  useEffect(() => {
    if (!reduce) return
    for (const el of [shotRef.current, thumbRef.current, phoneRef.current]) if (el) el.style.translate = ''
  }, [reduce])

  return (
    <article
      ref={caseRef}
      className={`case${pinned ? ' is-pinned' : ''}${reduce ? ' is-static' : ''}`}
      style={{ '--accent': project.accent, '--accent-ink': project.accentInk }}
      aria-labelledby={titleId}
    >
      <div className="case-pin">
        <div className="container case-grid">
          <div className="case-copy">
            <span className="case-number" aria-hidden="true">
              {pad(index + 1)}
            </span>
            <Reveal as="p" className="case-meta">
              <span className={`case-status is-${project.status.toLowerCase()}`}>{project.status}</span>
              <span>{project.kicker}</span>
            </Reveal>

            <h3 id={titleId} className="case-title">
              <RevealWords text={project.name} inView />
            </h3>

            <Reveal as="p" className="case-pitch" delay={0.1}>
              {project.pitch}
            </Reveal>

            <ul className="case-features">
              {project.features.map((feature, i) => (
                <Reveal as="li" key={feature} delay={0.15 + i * 0.06}>
                  {feature}
                </Reveal>
              ))}
            </ul>

            <Reveal className="case-stack" delay={0.4}>
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </Reveal>

            <Reveal className="case-links" delay={0.45}>
              <Magnetic>
                <a className="btn case-primary" href={project.url} target="_blank" rel="noopener noreferrer">
                  Visit {project.domain}
                  <ExternalIcon />
                  <NewTab />
                </a>
              </Magnetic>
              {project.secondary && (
                <Magnetic>
                  <a className="btn ghost" href={project.secondary.href} target="_blank" rel="noopener noreferrer">
                    {project.secondary.label}
                    <NewTab />
                  </a>
                </Magnetic>
              )}
            </Reveal>
          </div>

          <div ref={visualRef} className="case-visual">
            <SpotlightCard
              as="a"
              tilt={4}
              className="browser"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.domain} in a new tab`}
            >
              <div className="browser-bar" aria-hidden="true">
                <span className="browser-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="browser-url">
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  {project.domain}
                </span>
                <span className="browser-open">
                  <ExternalIcon />
                </span>
              </div>
              <div ref={viewportRef} className="browser-viewport">
                <img
                  ref={shotRef}
                  className="browser-shot"
                  src={project.shots.desktop}
                  width="1280"
                  height="4800"
                  alt={`The ${project.name} homepage`}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => render(scrub.get())}
                />
                <span className="browser-scrollbar" aria-hidden="true">
                  <span ref={thumbRef} className="browser-thumb" />
                </span>
                <span className="browser-hint" aria-hidden="true">
                  Visit site <ExternalIcon />
                </span>
              </div>
            </SpotlightCard>

            <div ref={phoneRef} className="phone" aria-hidden="true">
              <img src={project.shots.mobile} width="600" height="1298" alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="container">
        <div className="section-head">
          <RevealWords as="h2" text="Selected Work" inView />
          <Reveal as="p" className="sub" delay={0.15}>
            Live products I've built and launched. Scroll through them here, or open them up and look around.
          </Reveal>
        </div>
      </div>

      {WORK.map((project, i) => (
        <WorkCase key={project.id} project={project} index={i} />
      ))}
    </section>
  )
}
