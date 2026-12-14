import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useScrollY } from './fx/scroll'
import './Header.css'

const LINKS = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'prices', label: 'Prices', href: '/prices' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
]

const SECTION_IDS = ['home', 'projects', 'skills', 'contact']

// Which home-page section is crossing the middle of the screen.
function useActiveSection(enabled) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!enabled) return undefined
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [enabled])

  return active
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'
  const activeSection = useActiveSection(onHome)
  const current = onHome ? activeSection : location.pathname.slice(1)

  // Tuck the header away while scrolling down; bring it back on the way up.
  const lastY = useRef(0)
  useScrollY((y) => {
    const previous = lastY.current
    lastY.current = y
    setScrolled(y > 24)
    if (Math.abs(y - previous) < 4) return
    setHidden(y > previous && y > 200 && !menuOpen)
  })

  const scrollToContact = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    if (!onHome) {
      navigate('/#contact')
      return
    }
    setTimeout(() => {
      const form = document.querySelector('.contact-form')
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'start' })
        form.querySelector('input')?.focus({ preventScroll: true })
      }
    }, 100)
  }

  const pillTarget = hovered ?? current

  // One highlight pill that slides between links: measure the target link,
  // then let a CSS transition carry the pill over to it.
  const pillRef = useRef(null)
  const linkRefs = useRef({})
  useLayoutEffect(() => {
    const pill = pillRef.current
    if (!pill) return undefined
    const place = (animate) => {
      const link = pillTarget ? linkRefs.current[pillTarget] : null
      if (!link || !link.offsetWidth) {
        pill.style.opacity = '0'
        return
      }
      if (!animate) pill.classList.remove('is-ready')
      pill.style.opacity = '1'
      pill.style.width = `${link.offsetWidth}px`
      pill.style.height = `${link.offsetHeight}px`
      pill.style.translate = `${link.offsetLeft}px ${link.offsetTop}px`
      if (!animate) {
        void pill.offsetWidth // apply the jump before turning transitions back on
        pill.classList.add('is-ready')
      }
    }
    // Slide if the pill is already showing; otherwise appear in place.
    place(pill.style.opacity === '1')
    const onResize = () => place(false)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [pillTarget])

  return (
    <header
      className={`header${scrolled || menuOpen ? ' scrolled' : ''}${hidden ? ' is-hidden' : ''}`}
      onFocusCapture={() => setHidden(false)}
    >
      <div className="container">
        <nav className="nav" aria-label="Main">
          <a href="/#home" className="brand" onClick={() => setMenuOpen(false)}>
            <img
              src="https://res.cloudinary.com/dy8oze8dn/image/upload/v1768744961/logo-favicon_ntxcz2.png"
              alt="Hogben Solutions Logo"
              className="logo"
            />
            <span className="brand-name">Hogben.Solutions</span>
          </a>

          <div
            id="site-menu"
            className={`nav-links ${menuOpen ? 'open' : ''}`}
            onMouseLeave={() => setHovered(null)}
          >
            <span ref={pillRef} className="nav-pill" aria-hidden="true" />
            {LINKS.map((link, i) => {
              const isCurrent = current === link.id
              return (
                <a
                  key={link.id}
                  ref={(el) => {
                    linkRefs.current[link.id] = el
                  }}
                  href={link.href}
                  style={{ '--i': i }}
                  className={isCurrent ? 'active' : undefined}
                  aria-current={isCurrent ? (link.id === 'prices' ? 'page' : 'location') : undefined}
                  onMouseEnter={() => setHovered(link.id)}
                  onClick={link.id === 'contact' ? scrollToContact : () => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              )
            })}
          </div>

          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  )
}
