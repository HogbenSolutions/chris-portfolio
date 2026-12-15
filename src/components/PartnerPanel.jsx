import Reveal from './fx/Reveal'
import { partnerDomain, partnerLink } from '../data/partners.js'
import './PartnerPanel.css'

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

/** A recommended partner (see src/data/partners.js), in its own colours. */
export default function PartnerPanel({ partner, placement }) {
  const link = partnerLink(partner, placement)
  const headingId = `partner-${partner.id}-heading`

  return (
    <Reveal
      as="section"
      className="partner-panel"
      aria-labelledby={headingId}
      style={{ '--p-accent': partner.colors.accent, '--p-glow': partner.colors.glow, '--p-ink': partner.colors.ink }}
    >
      <div className="partner-panel-intro">
        {partner.eyebrow && <p className="partner-panel-eyebrow">{partner.eyebrow}</p>}
        <h2 id={headingId}>{partner.heading}</h2>
        {partner.area && (
          <p className="partner-panel-area">
            <PinIcon />
            {partner.area}
          </p>
        )}
        <p>{partner.description}</p>
        <div className="partner-panel-links">
          <a className="btn partner-panel-primary" href={link} target="_blank" rel="noopener">
            Visit {partner.name}
            <ExternalIcon />
            <NewTab />
          </a>
          {partner.introOption && (
            <a className="btn ghost" href={`/?intro=${partner.id}#contact`}>
              Ask me for an introduction
            </a>
          )}
        </div>
      </div>

      <div className="partner-panel-side">
        <a className="partner-panel-logo" href={link} target="_blank" rel="noopener">
          <img src={partner.logo.src} width={partner.logo.width} height={partner.logo.height} alt={partner.logo.alt} loading="lazy" />
          <NewTab />
        </a>
        {partner.packages?.length > 0 && (
          <ul className="partner-panel-packages">
            {partner.packages.map((p) => (
              <li key={p.name}>
                <div className="partner-panel-package-head">
                  <h3>{p.name}</h3>
                  {p.price && <span>{p.price}</span>}
                </div>
                {p.body && <p>{p.body}</p>}
              </li>
            ))}
          </ul>
        )}
        <p className="partner-panel-note">
          {partner.packagesNote && `${partner.packagesNote} `}See{' '}
          <a href={link} target="_blank" rel="noopener">
            {partnerDomain(partner)}
            <NewTab />
          </a>{' '}
          for everything they offer.
        </p>
      </div>
    </Reveal>
  )
}
