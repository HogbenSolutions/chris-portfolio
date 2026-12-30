import { activePartners } from '../data/partners.js'
import './Privacy.css'

// Change this date whenever the wording below changes.
const UPDATED = '19 December 2026'

// Partners offered as an introduction on the contact form (see src/data/partners.js).
// The introductions section only shows while there is at least one.
const introPartners = activePartners.filter((p) => p.introOption)

export default function Privacy() {
  return (
    <article className="privacy-page">
      <div className="container privacy-body">
        <header className="privacy-header">
          <h1>Privacy policy</h1>
          <p className="privacy-updated">Last updated {UPDATED}</p>
          <p className="privacy-lead">
            This page explains what happens to the details you send me through this website,
            who else sees them and what you can ask me to do with them.
          </p>
        </header>

        <section>
          <h2>Who I am</h2>
          <p>
            This website is run by Christopher Hogben, a sole trader trading as Hogben Solutions.
            I&apos;m responsible for any personal details you send through it.
          </p>
          <address>
            Rakaia, Hinton-in-the-Hedges, Brackley, Northamptonshire, NN13 5NG
            <br />
            <a href="mailto:chris@hogben.solutions">chris@hogben.solutions</a>
          </address>
        </section>

        <section>
          <h2>What I collect and why</h2>

          <h3>The contact form</h3>
          <p>
            When you send a message, I receive your name, email address and message, plus your
            phone number and project title if you give them. I use them to reply to you and, if
            we go on to work together, to discuss and carry out your project. I&apos;m allowed
            to do this because you&apos;ve asked me to get back to you, and replying to
            enquiries is a normal part of running my business.
          </p>
          <p>
            The form sends your message to my email inbox through SendGrid, an email delivery
            service run by Twilio. Nothing you type into the form is stored on this website.
          </p>

          {introPartners.length > 0 && (
            <>
              <h3>Introductions to other businesses</h3>
              <p>
                If you tick a box on the contact form asking me to introduce you to another
                business, I&apos;ll pass your name, email address and phone number (if you gave
                it) to that business so they can get in touch. I only do this when you tick the
                box. Once they have your details, they look after them under their own privacy
                policy. If you change your mind before I&apos;ve passed them on, just email me.
              </p>
              <p>Businesses I can currently introduce you to:</p>
              <ul>
                {introPartners.map((partner) => (
                  <li key={partner.id}>
                    <a href={partner.url} target="_blank" rel="noopener">
                      {partner.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {partner.category && <>: {partner.category[0].toLowerCase() + partner.category.slice(1)}</>}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3>If you become a client</h3>
          <p>
            If we work together, I keep the details I need to do the work, invoice you and keep
            my business records.
          </p>

          <h3>Visiting the website</h3>
          <ul>
            <li>
              This website doesn&apos;t use cookies, analytics or advertising, and doesn&apos;t
              track you.
            </li>
            <li>
              The site is hosted by Netlify. Like any web host, its servers see your IP address
              and browser details when you visit, so they can deliver the pages and protect the
              site from abuse.
            </li>
            <li>
              Some images load from Cloudinary, an image hosting service, which also sees your IP
              address when it sends them.
            </li>
            <li>
              Links to businesses I recommend include a tag telling their website that the visit
              came from here. The tag says nothing about you.
            </li>
          </ul>
        </section>

        <section>
          <h2>Who else sees your details</h2>
          <p>
            Only the services above (SendGrid, Netlify and Cloudinary), my email provider, and
            any business you ask me to introduce you to. I don&apos;t sell your details, and I
            don&apos;t use them for marketing.
          </p>
          <p>
            Some of these services are based in the United States. When your details leave the
            UK, they&apos;re covered by the safeguards UK law requires, such as the UK&ndash;US
            data bridge or contract terms approved for international transfers.
          </p>
        </section>

        <section>
          <h2>How long I keep them</h2>
          <ul>
            <li>Enquiries that don&apos;t lead to any work: up to two years, then deleted.</li>
            <li>
              Clients: for as long as we&apos;re working together, then for six years, because
              tax and accounting rules require me to keep business records.
            </li>
          </ul>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>Under UK data protection law, you can ask me to:</p>
          <ul>
            <li>give you a copy of the details I hold about you</li>
            <li>correct anything that&apos;s wrong</li>
            <li>delete your details</li>
            <li>stop using them, or limit how I use them</li>
            <li>send them to you or another organisation in a common format</li>
          </ul>
          <p>
            If you agreed to something, such as an introduction, you can withdraw that agreement
            at any time. Email <a href="mailto:chris@hogben.solutions">chris@hogben.solutions</a>{' '}
            and I&apos;ll reply within one month. It&apos;s free.
          </p>
        </section>

        <section>
          <h2>Complaints</h2>
          <p>
            If you&apos;re unhappy with how I&apos;ve handled your details, please tell me first
            so I can put it right. You can also complain to the Information Commissioner&apos;s
            Office at{' '}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
              ico.org.uk/make-a-complaint
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{' '}
            or on 0303 123 1113.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>If this policy changes, I&apos;ll update this page and the date at the top.</p>
        </section>
      </div>
    </article>
  )
}
