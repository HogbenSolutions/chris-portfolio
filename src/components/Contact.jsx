import { useEffect, useState } from 'react'
import { activePartners, partnerLink } from '../data/partners.js'

// Partners offered as an introduction on the form (see src/data/partners.js)
const introPartners = activePartners.filter((p) => p.introOption)
import Reveal from './fx/Reveal'
import RevealWords from './fx/RevealWords'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tel: '',
    subject: '',
    message: '',
  })
  // ids of partners the visitor wants an introduction to
  const [intros, setIntros] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  // Drives the button: a progress bar while sending, a tick once sent, a shake on error.
  let sendState = 'idle'
  if (loading) sendState = 'sending'
  else if (submitted) sendState = 'sent'
  else if (error) sendState = 'error'

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError(null)
  }

  const toggleIntro = (id) =>
    setIntros((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  // A partner's "Ask me for an introduction" link comes here as ?intro=<partner id>
  useEffect(() => {
    const wanted = (new URLSearchParams(window.location.search).get('intro') || '').split(',')
    const ids = introPartners.filter((p) => wanted.includes(p.id)).map((p) => p.id)
    if (ids.length) setIntros(ids)

    // A partner banner on this page asks to tick its box (no reload)
    const onIntro = (e) => {
      if (introPartners.some((p) => p.id === e.detail)) {
        setIntros((prev) => (prev.includes(e.detail) ? prev : [...prev, e.detail]))
      }
    }
    window.addEventListener('partner-intro', onIntro)
    return () => window.removeEventListener('partner-intro', onIntro)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          tel: formData.tel,
          subject: formData.subject,
          message: formData.message,
          // Partners they asked to be introduced to (see src/data/partners.js)
          introductions: introPartners.filter((p) => intros.includes(p.id)).map((p) => p.name),
        }),
      })

      const data = await response.json()
      
      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', tel: '', subject: '', message: '' })
        setIntros([])
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(data.error || 'Form submission failed')
        console.error('Form submission failed:', data.error)
      }
    } catch (error) {
      setError('Network error: ' + error.message)
      console.error('Form submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  const scrollToForm = () => {
    setTimeout(() => {
      const form = document.querySelector('.contact-form')
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' })
        form.querySelector('input')?.focus()
      }
    }, 100)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-head">
          <RevealWords as="h2" text="Let's Build Something Great" inView />
          <Reveal as="p" className="sub" delay={0.15}>
            Tell me about your project, timeline, and goals. I'll get back to you with a clear plan and estimate.
          </Reveal>
        </div>

        <div className="contact-grid">
          <Reveal className="info-card">
            <h3>Why Choose Me?</h3>
            <ul className="benefits">
              <Reveal as="li" delay={0.2}>
                <span className="icon" aria-label="Lightning bolt icon">
                  <svg className="draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" pathLength="1" />
                  </svg>
                </span>
                <div>
                  <strong>Fast & Responsive</strong>
                  <p>Quick communication and rapid development cycles</p>
                </div>
              </Reveal>
              <Reveal as="li" delay={0.3}>
                <span className="icon">
                  <svg className="draw" viewBox="0 0 24 26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 1L3 5v7c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" pathLength="1" />
                  </svg>
                </span>
                <div>
                  <strong>Solid Architecture</strong>
                  <p>Scalable, maintainable code that grows with your business</p>
                </div>
              </Reveal>
              <Reveal as="li" delay={0.4}>
                <span className="icon">
                  <svg className="draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" pathLength="1" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" pathLength="1" style={{ '--k': 1 }} />
                  </svg>
                </span>
                <div>
                  <strong>Security First</strong>
                  <p>JWT auth, secure APIs, and best-practice data handling</p>
                </div>
              </Reveal>
              <Reveal as="li" delay={0.5}>
                <span className="icon">
                  <svg className="draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 8v13H3V8" pathLength="1" />
                    <path d="M1 3h22" pathLength="1" style={{ '--k': 1 }} />
                    <path d="M10 12v4M14 12v4M6 12v4M18 12v4" pathLength="1" style={{ '--k': 2 }} />
                  </svg>
                </span>
                <div>
                  <strong>Results Focused</strong>
                  <p>Building applications that deliver real business value</p>
                </div>
              </Reveal>
            </ul>
          </Reveal>

          <Reveal as="form" className="contact-form" delay={0.08} onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your name *"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email address *"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="tel"
                placeholder="Phone number"
                value={formData.tel}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Project title or goal"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full">
              <textarea
                name="message"
                placeholder="Tell me about your project and what you're looking to build *"
                required
                rows="6"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            {introPartners.map((partner) => (
              <label key={partner.id} className="form-check">
                <input
                  type="checkbox"
                  name={`intro-${partner.id}`}
                  checked={intros.includes(partner.id)}
                  onChange={() => toggleIntro(partner.id)}
                />
                <span>
                  {partner.introOption}: introduce me to{' '}
                  <a href={partnerLink(partner, 'contact')} target="_blank" rel="noopener">
                    {partner.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <small className="form-check-note">
                    I&apos;ll pass your name, email and phone number to {partner.name}.
                  </small>
                </span>
              </label>
            ))}

            <p className="form-privacy">
              I&apos;ll only use your details to get back to you.{' '}
              <a href="/privacy">Privacy policy</a>
            </p>

            <button type="submit" className={`btn accent send-btn is-${sendState}`} disabled={loading}>
              <span className="send-label">
                {loading ? 'Sending...' : submitted ? 'Message sent' : 'Send Message'}
              </span>
              {submitted && (
                <svg className="send-tick draw" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5 9.5 17 19 7.5" pathLength="1" />
                </svg>
              )}
              <span className="send-progress" aria-hidden="true" />
            </button>

            {error && (
              <div className="error-message" role="alert">
                ✗ {error}
              </div>
            )}
            {submitted && (
              <div className="success-message" role="status">
                ✓ Thanks! I'll get back to you soon.
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
