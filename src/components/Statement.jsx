import Reveal from './fx/Reveal'
import ScrollFillText from './fx/ScrollFillText'
import './Statement.css'

// Words between *asterisks* get the gradient highlight.
const STATEMENT =
  "From the database to the last pixel, I build *every layer* of your web application. One developer, one codebase, no hand-offs: just a *fast, reliable product* that's ready to grow with your business."

export default function Statement() {
  return (
    <section className="statement" aria-labelledby="statement-eyebrow">
      <div className="container">
        <Reveal as="p" id="statement-eyebrow" className="statement-eyebrow">
          How I work
        </Reveal>
        <ScrollFillText className="statement-text" text={STATEMENT} />
      </div>
    </section>
  )
}
