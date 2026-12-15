import { useEffect, useRef } from 'react'
import Reveal from './fx/Reveal'
import RevealWords from './fx/RevealWords'
import SpotlightCard from './fx/SpotlightCard'
import { useEntrance, useReducedMotion } from './fx/hooks'
import { tween } from './fx/spring'
import './Skills.css'

const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 95 },
      { name: 'JavaScript/ES6+', level: 92 },
      { name: 'CSS/Tailwind', level: 90 },
      { name: 'State Management', level: 88 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js/Express', level: 94 },
      { name: 'RESTful APIs', level: 92 },
      { name: 'Authentication/JWT', level: 90 },
      { name: 'Middleware', level: 88 },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', level: 93 },
      { name: 'Mongoose ODM', level: 92 },
      { name: 'Data Modeling', level: 90 },
      { name: 'Query Optimization', level: 87 },
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      { name: 'Git/GitHub', level: 94 },
      { name: 'npm/yarn', level: 91 },
      { name: 'Deployment', level: 85 },
      { name: 'Debugging', level: 90 },
    ],
  },
]

// Line icons for the highlight cards; each path draws itself in turn.
const ICONS = {
  layers: ['M12 2 2 7l10 5 10-5-10-5Z', 'm2 12 10 5 10-5', 'm2 17 10 5 10-5'],
  calendar: [
    'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
    'M3 10h18',
    'M8 2v4M16 2v4',
  ],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z', 'm9 12 2 2 4-4'],
}

const highlights = [
  {
    icon: 'layers',
    title: 'Full-Stack Development',
    body: 'From conceptualizing architecture to deploying production applications, I handle every layer of the MERN stack. I write clean, maintainable code with best practices for scalability and performance.',
  },
  {
    icon: 'calendar',
    title: 'Payments, Calendars & Maps',
    body: 'Stripe payments that go straight to each business, two-way Google Calendar sync, and location search on Mapbox maps, all running in live products.',
  },
  {
    icon: 'shield',
    title: 'Secure & Scalable',
    body: 'Implementing JWT authentication, role-based access control, secure API design, and database optimization. Building systems designed to grow with your business.',
  },
]

// Bar fills and the number counts up together, once, when it scrolls in.
function SkillBar({ name, level, delay }) {
  const ref = useRef(null)
  const fillRef = useRef(null)
  const labelRef = useRef(null)
  const { visible, quick } = useEntrance(ref, { margin: '-20%' })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!visible) return undefined
    const render = (v) => {
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${(v / 100).toFixed(4)})`
      if (labelRef.current) labelRef.current.textContent = `${Math.round(v)}%`
    }
    if (reduce) {
      render(level)
      return undefined
    }
    return tween({ to: level, duration: quick ? 0.5 : 1, delay: quick ? 0 : delay, onUpdate: render })
  }, [visible, quick, reduce, level, delay])

  return (
    <div ref={ref} className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span ref={labelRef} className="skill-level" aria-hidden="true">
          0%
        </span>
      </div>
      <div
        className="progress-bar"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div ref={fillRef} className="progress-fill" style={{ transform: 'scaleX(0)' }} />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-head">
          <RevealWords as="h2" text="Skills & Expertise" inView />
          <Reveal as="p" className="sub" delay={0.15}>
            Complete MERN stack proficiency with modern development practices
          </Reveal>
        </div>

        <div className="skills-grid">
          {skills.map((group, gi) => (
            <SpotlightCard
              key={group.category}
              className="skill-group"
              reveal
              revealDelay={(gi % 2) * 0.08}
            >
              <h3 className="group-title">{group.category}</h3>
              <div className="skill-items">
                {group.items.map((skill, si) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={0.1 + si * 0.08} />
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="skills-highlight">
          {highlights.map((h, i) => (
            <SpotlightCard key={h.title} className="highlight-card" reveal revealDelay={i * 0.08}>
              <span className="highlight-icon">
                <svg className="draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[h.icon].map((d, k) => (
                    <path key={d} d={d} pathLength="1" style={{ '--k': k }} />
                  ))}
                </svg>
              </span>
              <h3>{h.title}</h3>
              <p>{h.body}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
