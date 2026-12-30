import Magnetic from './fx/Magnetic'
import { useReducedMotion } from './fx/hooks'
import { activePartners, partnerLink } from '../data/partners.js'
import './Footer.css'

// Recommended businesses (see src/data/partners.js)
const footerPartners = activePartners.filter((p) => p.showInFooter)

export default function Footer() {
  const year = new Date().getFullYear()
  const reduce = useReducedMotion()

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    // Keyboard users carry on from the top of the page, not the footer.
    document.querySelector('header a')?.focus({ preventScroll: true })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Christopher Hogben</h4>
            <p>Full-stack MERN developer building modern web applications</p>
          </div>

          <div className="footer-section">
            <h4>Links</h4>
            <ul>
              <li>
                <a href="/#home">Home</a>
              </li>
              <li>
                <a href="/#work">Work</a>
              </li>
              <li>
                <a href="/#skills">Skills</a>
              </li>
              <li>
                <a href="/#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Connect</h4>
            <ul>
              <li>
                <a href="https://www.linkedin.com/in/christopher-hogben-b79932283" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:chris@hogben.solutions">Email</a>
              </li>
            </ul>
          </div>

          {footerPartners.length > 0 && (
            <div className="footer-section">
              <h4>Partners</h4>
              <ul>
                {footerPartners.map((partner) => (
                  <li key={partner.id}>
                    <a href={partnerLink(partner, 'footer')} target="_blank" rel="noopener">
                      {partner.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {partner.category && <span className="footer-partner-type">{partner.category}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>


        <div className="footer-bottom">
          <p>
            © {year} Christopher Hogben. All rights reserved.
            <a className="footer-legal" href="/privacy">Privacy policy</a>
          </p>
          <Magnetic strength={0.35}>
            <button type="button" className="to-top" onClick={toTop} aria-label="Back to top">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
