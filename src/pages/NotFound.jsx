import './NotFound.css'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1>Page not found</h1>
        <p className="sub">That page doesn&apos;t exist, or it has moved.</p>
        <a href="/" className="btn accent">
          Back to the home page
        </a>
      </div>
    </section>
  )
}
