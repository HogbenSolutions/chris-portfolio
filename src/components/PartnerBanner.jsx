import { useEffect, useRef } from 'react'
import Reveal from './fx/Reveal'
import Magnetic from './fx/Magnetic'
import { useReducedMotion } from './fx/hooks'
import { activePartners, partnerLink } from '../data/partners.js'
import './PartnerBanner.css'

// Partners with a home page banner (see src/data/partners.js)
const homePartners = activePartners.filter((p) => p.home)

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

const pad = (n) => String(n).padStart(2, '0')

/** HH:MM:SS:FF at 25 frames a second, like a UK camera's timecode. */
const timecode = (ms) => {
  const totalFrames = Math.floor(ms / 40)
  const s = Math.floor(totalFrames / 25)
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(totalFrames % 25)}`
}

/**
 * Runs the viewfinder's timecode while the banner is on screen; pauses
 * when it isn't, and stays at zero with reduced motion.
 */
function useTimecode(boxRef, textRef, enabled) {
  useEffect(() => {
    const box = boxRef.current
    const text = textRef.current
    if (!enabled || !box || !text) return undefined
    let frame = 0
    let elapsed = 0
    let last = 0
    const tick = (now) => {
      if (last) elapsed += now - last
      last = now
      text.textContent = timecode(elapsed)
      frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    observer.observe(box)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [boxRef, textRef, enabled])
}

function Banner({ partner }) {
  const { home } = partner
  const reduce = useReducedMotion()
  const screenRef = useRef(null)
  const timeRef = useRef(null)
  const link = partnerLink(partner, 'home')
  useTimecode(screenRef, timeRef, home.recording && !reduce)

  // On the home page the contact form is right here: tick the partner's box
  // and scroll to it, rather than reloading the page.
  const askForIntro = (e) => {
    const contact = document.getElementById('contact')
    if (!contact) return
    e.preventDefault()
    window.dispatchEvent(new CustomEvent('partner-intro', { detail: partner.id }))
    contact.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <Reveal
      as="section"
      className="partner-banner"
      aria-labelledby={`banner-${partner.id}-heading`}
      style={{
        '--p-accent': partner.colors.accent,
        '--p-glow': partner.colors.glow,
        '--p-ink': partner.colors.ink,
        '--p-logo': `url("${partner.logo.src}")`,
      }}
    >
      <a className="pb-screen" ref={screenRef} href={link} target="_blank" rel="noopener" aria-label={`${partner.name} (opens in a new tab)`}>
        {/* Viewfinder corners, in one frame so they can "focus" together */}
        <span className="pb-frame" aria-hidden="true">
          <span className="pb-corner pb-corner-tl" />
          <span className="pb-corner pb-corner-tr" />
          <span className="pb-corner pb-corner-bl" />
          <span className="pb-corner pb-corner-br" />
        </span>
        {home.recording && (
          <>
            <span className="pb-rec" aria-hidden="true">
              <span className="pb-rec-dot" />
              REC
            </span>
            <span className="pb-time" ref={timeRef} aria-hidden="true">
              00:00:00:00
            </span>
          </>
        )}
        <span className="pb-logo">
          <img src={partner.logo.src} width={partner.logo.width} height={partner.logo.height} alt={partner.logo.alt} loading="lazy" />
        </span>
      </a>

      <div className="pb-copy">
        <p className="pb-eyebrow">Recommended partner</p>
        <h2 id={`banner-${partner.id}-heading`}>{home.heading}</h2>
        {partner.area && (
          <p className="pb-area">
            <PinIcon />
            {partner.area}
          </p>
        )}
        <p className="pb-text">{home.text}</p>
        {home.services?.length > 0 && (
          <ul className="pb-services" aria-label="Services">
            {home.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        <div className="pb-actions">
          <Magnetic>
            <a className="btn pb-primary" href={link} target="_blank" rel="noopener">
              Visit {partner.name}
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Magnetic>
          {partner.introOption && (
            <a className="btn ghost" href={`/?intro=${partner.id}#contact`} onClick={askForIntro}>
              Ask me for an introduction
            </a>
          )}
          {home.priceFrom && <span className="pb-price">Packages from {home.priceFrom}</span>}
        </div>
      </div>
    </Reveal>
  )
}

/** Home page banners for recommended partners. Renders nothing if there are none. */
export default function PartnerBanners() {
  if (!homePartners.length) return null
  return (
    <div className="partner-banners">
      <div className="container">
        {homePartners.map((partner) => (
          <Banner key={partner.id} partner={partner} />
        ))}
      </div>
    </div>
  )
}
