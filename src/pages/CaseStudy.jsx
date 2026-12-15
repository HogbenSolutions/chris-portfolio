import { useParams } from 'react-router-dom'
import Reveal from '../components/fx/Reveal'
import RevealWords from '../components/fx/RevealWords'
import Magnetic from '../components/fx/Magnetic'
import { WORK } from '../data/work.js'
import usePageMeta from '../usePageMeta'
import NotFound from './NotFound'
import '../components/Work.css'
import './CaseStudy.css'

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
)

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

/** A long-form write-up of one product from the Work section: /work/<slug>. */
export default function CaseStudy() {
  const { slug } = useParams()
  const index = WORK.findIndex((w) => w.slug === slug)
  const project = WORK[index]
  usePageMeta(project ? `/work/${slug}` : null)

  if (!project) return <NotFound />

  const { story } = project
  const next = WORK[(index + 1) % WORK.length]

  return (
    <article
      className="study"
      style={{ '--accent': project.accent, '--accent-ink': project.accentInk, '--name-chars': project.name.length }}
    >
      {/* ---------- Intro ---------- */}
      <header className="study-hero">
        <div className="container study-hero-grid">
          <div className="study-intro">
            <nav className="study-crumbs" aria-label="Breadcrumb">
              <a href="/#work">Work</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{project.name}</span>
            </nav>
            <p className="case-meta fx-intro" style={{ '--d': '0.05s' }}>
              <span className={`case-status is-${project.status.toLowerCase()}`}>{project.status}</span>
              <span>{project.kicker}</span>
            </p>
            <RevealWords as="h1" className="study-title" text={project.name} delay={0.1} />
            <p className="study-lead fx-intro" style={{ '--d': '0.35s' }}>
              {story.intro}
            </p>
            <div className="case-links fx-intro" style={{ '--d': '0.5s' }}>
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
            </div>
          </div>

          <div className="case-visual study-visual fx-intro" style={{ '--d': '0.3s' }}>
            <div className="browser study-browser">
              <div className="browser-bar" aria-hidden="true">
                <span className="browser-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="browser-url">{project.domain}</span>
                <span />
              </div>
              {/* Scrollable, so visitors can look down the whole homepage */}
              <div className="browser-viewport study-viewport" tabIndex={0} aria-label={`The ${project.name} homepage, scrollable`}>
                <img className="browser-shot" src={project.shots.desktop} width="1280" height="4800" alt={`The ${project.name} homepage`} />
              </div>
            </div>
            <div className="phone" aria-hidden="true">
              <img src={project.shots.mobile} width="600" height="1298" alt="" />
            </div>
          </div>
        </div>

        <div className="container">
          <dl className="study-facts">
            {story.facts.map((f) => (
              <Reveal key={f.label} className="study-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </header>

      {/* ---------- The write-up ---------- */}
      <div className="container study-body">
        {story.sections.map((section) => (
          <section key={section.heading} className="study-section" aria-labelledby={`${section.id}-heading`}>
            <Reveal as="h2" id={`${section.id}-heading`} className="study-heading">
              {section.heading}
            </Reveal>
            <div className="study-section-body">
              {section.body?.map((para) => (
                <Reveal as="p" key={para.slice(0, 40)}>
                  {para}
                </Reveal>
              ))}
              {section.items && (
                <ul className={section.cards ? 'study-cards' : 'study-list'}>
                  {section.items.map((item, i) => (
                    <Reveal as="li" key={item.title} delay={section.cards ? (i % 2) * 0.08 : 0}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section className="study-section" aria-labelledby="stack-heading">
          <Reveal as="h2" id="stack-heading" className="study-heading">
            How it&apos;s built
          </Reveal>
          <div className="study-section-body">
            <dl className="study-stack">
              {story.stack.map((s) => (
                <Reveal key={s.name} className="study-stack-row">
                  <dt>{s.name}</dt>
                  <dd>{s.use}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>
      </div>

      {/* ---------- Next steps ---------- */}
      <div className="container">
        <Reveal className="study-cta">
          <div>
            <h2>Want something like this for your business?</h2>
            <p>Tell me what you need and I&apos;ll come back with a clear plan and estimate.</p>
          </div>
          <Magnetic>
            <a href="/#contact" className="btn case-primary">
              Start a project
              <Arrow />
            </a>
          </Magnetic>
        </Reveal>

        <a className="study-next" href={`/work/${next.slug}`}>
          <span className="study-next-label">Next case study</span>
          <span className="study-next-name">
            {next.name}
            <Arrow />
          </span>
        </a>
      </div>
    </article>
  )
}
