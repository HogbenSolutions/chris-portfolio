import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Work from './components/Work'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hosting from './pages/Hosting'
import Prices from './pages/Prices'
import Preview from './pages/Preview'
import Cursor from './components/fx/Cursor'
import Magnetic from './components/fx/Magnetic'
import Marquee from './components/fx/Marquee'
import ScrollProgress from './components/fx/ScrollProgress'
import { usePresence } from './components/fx/hooks'
import { useScrollY } from './components/fx/scroll'
import './components/fx/fx.css'
import './App.css'

const TECH_ROW_1 = ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'REST APIs', 'Stripe', 'JWT Auth']
const TECH_ROW_2 = ['Socket.io', 'WebSockets', 'Redux', 'Mongoose', 'Tailwind', 'Netlify', 'Git', 'Chart.js']

function scrollToContactForm(e) {
  e.preventDefault()
  setTimeout(() => {
    const form = document.querySelector('.contact-form')
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' })
      form.querySelector('input')?.focus({ preventScroll: true })
    }
  }, 100)
}

function MainLayout() {
  // The floating button appears once the hero's own CTA has scrolled away,
  // and steps aside while the contact form itself is on screen.
  const [pastHero, setPastHero] = useState(() => window.scrollY > window.innerHeight * 0.6)
  const [contactVisible, setContactVisible] = useState(false)

  useScrollY((y) => setPastHero(y > window.innerHeight * 0.6))

  useEffect(() => {
    const contact = document.getElementById('contact')
    if (!contact) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.3 }
    )
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  const cta = usePresence(pastHero && !contactVisible, 250)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <section className="tech-strip" aria-label="Technologies I work with">
          <Marquee items={TECH_ROW_1} baseVelocity={45} />
          <Marquee items={TECH_ROW_2} baseVelocity={-45} variant="outline" ariaHidden />
        </section>
        <Statement />
        <Work />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />

      {cta.mounted && (
        <div className={cta.leaving ? 'sticky-cta-wrap is-leaving' : 'sticky-cta-wrap'}>
          <Magnetic strength={0.4}>
            <a href="#contact" onClick={scrollToContactForm} className="sticky-cta btn outline">
              Get in Touch
            </a>
          </Magnetic>
        </div>
      )}
    </>
  )
}

function AppContent() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location])

  return (
    <div className="app">
      <div className="aurora" aria-hidden="true"></div>
      <ScrollProgress />
      <Cursor />
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/hosting" element={<><Header /><Hosting /><Footer /></>} />
        <Route path="/prices" element={<><Header /><Prices /><Footer /></>} />
        <Route path="/preview/:clientName" element={<Preview />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
