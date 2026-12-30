import { useState } from 'react'
import './Hosting.css'

export default function Hosting() {
  const [billingPeriod, setBillingPeriod] = useState('monthly')

  return (
    <div className="hosting-page">
      <div className="container">
        <div className="hosting-header">
          <h1>Web Hosting Solutions</h1>
          <p className="sub">Professional hosting for your projects</p>
        </div>

        <div className="billing-toggle">
          <button
            className={`toggle-option${billingPeriod === 'monthly' ? ' active' : ''}`}
            onClick={() => setBillingPeriod('monthly')}
          >
            Monthly
          </button>
          <button
            className={`toggle-option${billingPeriod === 'annual' ? ' active' : ''}`}
            onClick={() => setBillingPeriod('annual')}
          >
            Annually
            <span className="save-badge">Save £20</span>
          </button>
        </div>

        <div className="hosting-grid">
          <div className="hosting-card">
            <h2>Shared Hosting</h2>
            <div className="price">
              {billingPeriod === 'monthly' ? (
                <>
                  <span className="amount">£20</span>
                  <span className="period">/month</span>
                </>
              ) : (
                <>
                  <span className="amount">£220</span>
                  <span className="period">/year</span>
                </>
              )}
            </div>

            <ul className="features">
              <li>✓ Your site loads instantly worldwide for every visitor</li>
              <li>✓ 99.99% uptime guarantee - your site is always online</li>
              <li>✓ Contact form to capture customer inquiries</li>
              <li>✓ Automatic backups protect your data</li>
              <li>✓ Built-in security with free SSL certificates</li>
              <li>✓ Priority email support when you need help</li>
            </ul>

            <a href="/#contact" className="btn accent full-width">
              Get in touch
            </a>
            <p className="hosting-note">Tell me about your site and I'll get it set up for you.</p>
          </div>

          <div className="hosting-info">
            <h3>Why Choose Our Hosting?</h3>
            <div className="info-list">
              <div className="info-item">
                <h4>Lightning Fast</h4>
                <p>Global CDN ensures your site loads quickly for visitors worldwide</p>
              </div>
              <div className="info-item">
                <h4>Secure</h4>
                <p>SSL certificates, DDoS protection, and regular security updates included</p>
              </div>
              <div className="info-item">
                <h4>Scalable</h4>
                <p>Automatically scales to handle traffic spikes without downtime</p>
              </div>
              <div className="info-item">
                <h4>Developer Friendly</h4>
                <p>Git-based deployments, environment variables, and advanced configuration options</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
