import { useEffect, useRef, useState } from 'react'
import RevealWords from './fx/RevealWords'
import Magnetic from './fx/Magnetic'
import useMediaQuery from './fx/useMediaQuery'
import { useReducedMotion } from './fx/hooks'
import { scrollProgress, useScrollY } from './fx/scroll'
import CodeWindow from './CodeWindow'
import './Hero.css'

const STACK = ['MongoDB', 'Express', 'React', 'Node.js']

// CSS entrance on load, delayed by `d` seconds (see .fx-intro in fx.css)
const intro = (d) => ({ className: 'fx-intro', style: { '--d': `${d}s` } })

export default function Hero() {
  const [imageLoaded, setImageLoaded] = useState(false)
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const visualRef = useRef(null)
  const cueRef = useRef(null)
  const reduce = useReducedMotion()
  const wide = useMediaQuery('(min-width: 1025px)')
  const parallax = wide && !reduce

  // As the hero scrolls away, its two columns drift apart at different speeds.
  useScrollY(() => {
    const section = sectionRef.current
    if (!section) return
    const p = scrollProgress(section, 0, 0)
    if (cueRef.current) cueRef.current.style.opacity = String(Math.max(0, 1 - p / 0.12))
    if (!parallax) return
    if (contentRef.current) {
      contentRef.current.style.translate = `0 ${(p * 160).toFixed(1)}px`
      contentRef.current.style.opacity = String(Math.max(0, 1 - p / 0.75))
    }
    if (visualRef.current) {
      visualRef.current.style.translate = `0 ${(p * 260).toFixed(1)}px`
      visualRef.current.style.scale = String(1 - p * 0.12)
    }
  })

  // Clear parallax styles when it switches off (narrow screen or reduced motion).
  useEffect(() => {
    if (parallax) return
    for (const el of [contentRef.current, visualRef.current]) {
      if (el) {
        el.style.translate = ''
        el.style.opacity = ''
        el.style.scale = ''
      }
    }
  }, [parallax])

  useEffect(() => {
    const img = new Image()
    img.src = '/images/home-bg.webp'
    img.onload = () => setImageLoaded(true)
  }, [])

  return (
    <section ref={sectionRef} className={`hero${imageLoaded ? ' image-loaded' : ''}`} id="home">
      <div className="container">
        <div ref={contentRef} className="hero-content">
          <div {...intro(0.1)}>
            <div className="kicker">
              <span className="dot"></span>
              <span className="chip">MERN Stack Developer</span>
            </div>
          </div>

          <RevealWords
            as="h1"
            className="hero-title"
            delay={0.25}
            segments={[
              { text: 'Full-stack web applications' },
              { text: 'that scale', className: 'gradient' },
            ]}
          />

          <p className="hero-lead fx-intro" style={{ '--d': '0.75s' }}>
            I build production-ready web applications using MongoDB, Express, React, and Node.js. From concept to deployment, I handle the entire stack to create reliable, performant solutions for startups and businesses.
          </p>

          <div className="hero-cta fx-intro" style={{ '--d': '0.9s' }}>
            <Magnetic>
              <a href="#contact" className="btn accent">
                Start a Project
                <svg className="btn-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#projects" className="btn ghost">
                What I Build
              </a>
            </Magnetic>
          </div>

          <div className="hero-tech fx-intro" style={{ '--d': '1.05s' }}>
            <p className="tech-label">Core Stack</p>
            <div className="tech-badges">
              {STACK.map((tech, i) => (
                <span key={tech} className="badge fx-pop" style={{ '--d': `${1.15 + i * 0.07}s` }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div ref={visualRef} className="hero-visual">
          <CodeWindow startDelay={1300} />
        </div>
      </div>

      {wide && (
        <div ref={cueRef} className="scroll-cue-wrap">
          <a href="#projects" className="scroll-cue fx-intro" style={{ '--d': '1.8s' }} aria-label="Scroll to projects">
            <span className="scroll-cue-wheel" />
          </a>
        </div>
      )}
    </section>
  )
}
