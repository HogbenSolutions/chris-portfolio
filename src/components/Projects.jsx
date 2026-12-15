import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import Reveal from './fx/Reveal'
import RevealWords from './fx/RevealWords'
import SpotlightCard from './fx/SpotlightCard'
import { canMorph, usePresence } from './fx/hooks'
import './Projects.css'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce application with product catalog, shopping cart, secure checkout, and admin dashboard for inventory management.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT Auth'],
    features: ['User Authentication', 'Product Search', 'Real-time Cart', 'Order History', 'Admin Panel'],
  },
  {
    id: 2,
    title: 'Analytics Dashboard',
    description: 'Real-time analytics platform with interactive charts, data visualization, and role-based access control for team collaboration.',
    tech: ['React', 'Express', 'MongoDB', 'Chart.js', 'WebSockets'],
    features: ['Live Data', 'Custom Reports', 'User Roles', 'Data Export', 'Notifications'],
  },
  {
    id: 3,
    title: 'Content Management System',
    description: 'Headless CMS with rich content editor, media management, and REST API for publishing across multiple platforms.',
    tech: ['React', 'Node.js', 'MongoDB', 'Multer', 'REST API'],
    features: ['WYSIWYG Editor', 'Media Library', 'Content Versioning', 'API Keys', 'Webhooks'],
  },
  {
    id: 4,
    title: 'Task Management App',
    description: 'Collaborative task management system with real-time updates, team workspaces, and project tracking capabilities.',
    tech: ['React', 'Express', 'MongoDB', 'Socket.io', 'Redux'],
    features: ['Team Collaboration', 'Real-time Updates', 'Custom Workflows', 'File Attachments', 'Comments'],
  },
  {
    id: 5,
    title: 'Booking & Scheduling',
    description: 'Appointment booking system with calendar integration, automated reminders, and payment processing for service businesses.',
    tech: ['React', 'Node.js', 'MongoDB', 'Nodemailer', 'Google Calendar'],
    features: ['Calendar View', 'Auto Reminders', 'Payment Integration', 'Client Portal', 'Availability Management'],
  },
  {
    id: 6,
    title: 'Social Network Platform',
    description: 'Social platform with user profiles, real-time messaging, activity feeds, and community engagement tools.',
    tech: ['React', 'Express', 'MongoDB', 'Socket.io', 'Google Cloud Storage'],
    features: ['User Profiles', 'Real-time Chat', 'Activity Feed', 'File Uploads', 'Friend System'],
  },
]

// The clicked card and the dialog share this name, so the browser's View
// Transitions API morphs one into the other.
const MORPH_NAME = 'project-surface'
const EXIT_MS = 260

// Tells the CSS which way the morph is going (timings differ), for its duration.
function runMorph(direction, update) {
  const root = document.documentElement
  root.dataset.morph = direction
  const transition = document.startViewTransition(update)
  transition.finished.finally(() => {
    if (root.dataset.morph === direction) delete root.dataset.morph
  })
  return transition
}
const pad = (n) => String(n).padStart(2, '0')

function scrollToContactForm() {
  const form = document.querySelector('.contact-form')
  if (form) {
    form.scrollIntoView({ behavior: 'smooth', block: 'start' })
    form.querySelector('input')?.focus({ preventScroll: true })
  }
}

export default function Projects() {
  const [openId, setOpenId] = useState(null)
  const [shownId, setShownId] = useState(null)
  const [morphing, setMorphing] = useState(false)
  const cardRef = useRef(null)
  const gridRef = useRef(null)
  const columns = useColumnCount(gridRef)
  // When morphing, the browser animates the close, so unmount straight away.
  const { mounted, leaving } = usePresence(openId !== null, morphing ? 0 : EXIT_MS)
  const shown = mounted ? projects.find((p) => p.id === shownId) : null

  const open = (id, card) => {
    cardRef.current = card
    const morph = canMorph()
    const show = () => {
      setShownId(id)
      setMorphing(morph)
      setOpenId(id)
    }
    if (!morph) {
      show()
      return
    }
    // Old snapshot: the card carries the name. New snapshot: the dialog does
    // (and the card itself is hidden, so there's only ever one copy).
    card.style.setProperty('view-transition-name', MORPH_NAME)
    runMorph('open', () => {
      card.style.removeProperty('view-transition-name')
      flushSync(show)
    })
  }

  const close = useCallback(
    (after) => {
      const card = cardRef.current
      const finish = () => {
        if (after) after()
        else card?.querySelector('.card-more')?.focus({ preventScroll: true })
      }
      if (!morphing || !canMorph()) {
        setOpenId(null)
        setTimeout(finish, morphing ? 0 : EXIT_MS)
        return
      }
      const transition = runMorph('close', () => {
        flushSync(() => setOpenId(null))
        card?.style.setProperty('view-transition-name', MORPH_NAME)
      })
      transition.finished.finally(() => {
        card?.style.removeProperty('view-transition-name')
        finish()
      })
    },
    [morphing]
  )

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-head">
          <RevealWords as="h2" text="What I Can Build For You" inView />
          <Reveal as="p" className="sub" delay={0.15}>
            The kinds of full-stack applications I build, from online shops to real-time dashboards
          </Reveal>
        </div>

        <ul ref={gridRef} className="projects-grid">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.id} className="project-item" delay={(i % columns) * 0.1}>
              <SpotlightCard
                as="article"
                tilt={5}
                className={openId === project.id ? 'project-card is-open' : 'project-card'}
                data-cursor
                onClick={(e) => open(project.id, e.currentTarget)}
              >
                <div className="card-top">
                  <span className="card-index">{pad(i + 1)}</span>
                  <span className="badge-mern">MERN</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="card-more"
                  aria-haspopup="dialog"
                  aria-label={`View details for ${project.title}`}
                >
                  View details
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </ul>
      </div>

      {shown && (
        <ProjectModal
          project={shown}
          index={projects.indexOf(shown)}
          morphing={morphing}
          leaving={leaving}
          onClose={() => close()}
          onStart={() => close(scrollToContactForm)}
        />
      )}
    </section>
  )
}

// How many columns the grid is showing, so cards can deal in left to right.
function useColumnCount(ref) {
  const [columns, setColumns] = useState(3)
  useEffect(() => {
    const grid = ref.current
    if (!grid) return undefined
    const measure = () => {
      const count = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length
      setColumns(Math.max(1, count))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(grid)
    return () => observer.disconnect()
  }, [ref])
  return columns
}

function ProjectModal({ project, index, morphing, leaving, onClose, onStart }) {
  const surfaceRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = `project-title-${project.id}`
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // Layout effect so the scroll lock and focus are in place before the
  // browser takes the "after" snapshot of the morph.
  useLayoutEffect(() => {
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      // Keep Tab cycling inside the dialog.
      if (e.key !== 'Tab' || !surfaceRef.current) return
      const focusable = surfaceRef.current.querySelectorAll('a[href], button:not([disabled])')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  let rootClass = 'modal-root'
  if (!morphing) rootClass += ' is-static'
  if (leaving) rootClass += ' is-leaving'

  return createPortal(
    <div className={rootClass}>
      <div className="modal-backdrop" onClick={onClose} />
      <div
        ref={surfaceRef}
        className="modal-surface"
        style={morphing ? { viewTransitionName: MORPH_NAME } : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="modal-body">
          <p className="modal-kicker">
            Project {pad(index + 1)} <span aria-hidden="true">·</span> MERN
          </p>
          <h3 id={titleId} className="modal-title">
            {project.title}
          </h3>
          <p className="modal-description">{project.description}</p>

          <div className="modal-columns">
            <div>
              <p className="section-title">Stack</p>
              <div className="tech-list is-open">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="section-title">Key features</p>
              <ul className="features-list">
                {project.features.map((feature, i) => (
                  <li key={feature} style={{ '--i': i }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="#contact"
            className="btn accent modal-cta"
            onClick={(e) => {
              e.preventDefault()
              onStart()
            }}
          >
            Start a project like this
            <svg className="btn-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>,
    document.body
  )
}
