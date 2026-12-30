import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Work from './components/Work'
import Projects from './components/Projects'
import PartnerBanners from './components/PartnerBanner'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hosting from './pages/Hosting'
import Prices from './pages/Prices'
import NotFound from './pages/NotFound'
import CaseStudy from './pages/CaseStudy'
import Privacy from './pages/Privacy'
import { PageMeta } from './usePageMeta'
import Cursor from './components/fx/Cursor'
import Magnetic from './components/fx/Magnetic'
import Marquee from './components/fx/Marquee'
import ScrollProgress from './components/fx/ScrollProgress'
import { usePresence } from './components/fx/hooks'
import { useScrollY } from './components/fx/scroll'
import './components/fx/fx.css'
import './App.css'

const TECH_ROW_1 = ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'REST APIs', 'Stripe', 'JWT Auth']
const TECH_ROW_2 = ['Next.js', 'TypeScript', 'Mongoose', 'Tailwind', 'Mapbox', 'Claude API', 'Netlify', 'Git']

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
  // and goes once the contact section comes into view: from there down
  // (the form, then the footer) it would only point back up the page.
  const [showCta, setShowCta] = useState(false)

  useScrollY((y) => {
    const vh = window.innerHeight
    const contact = document.getElementById('contact')
    const reachedContact = !!contact && contact.getBoundingClientRect().top < vh * 0.7
    setShowCta(y > vh * 0.6 && !reachedContact)
  })

  const cta = usePresence(showCta, 250)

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
        <PartnerBanners />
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
        <Route path="/" element={<><PageMeta path="/" /><MainLayout /></>} />
        <Route path="/hosting" element={<><PageMeta path="/hosting" /><Header /><Hosting /><Footer /></>} />
        <Route path="/prices" element={<><PageMeta path="/prices" /><Header /><Prices /><Footer /></>} />
        <Route path="/privacy" element={<><PageMeta path="/privacy" /><Header /><Privacy /><Footer /></>} />
        <Route path="/work/:slug" element={<><Header /><CaseStudy /><Footer /></>} />
        <Route path="*" element={<><PageMeta path={null} /><Header /><NotFound /><Footer /></>} />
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
