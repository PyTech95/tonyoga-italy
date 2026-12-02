import { links } from '../content.js'

export default function JoinFree() {
  return (
    <section className="band join on-dark" id="join">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">Stay close</div>
          <h2>Start with a free TonYoga account</h2>
          <p>Create your account on tonyoga.com to practise with Tony after the championship. The photos and videos from Italy stay on this page.</p>
        </div>
        <div className="actions">
          <a className="btn btn-gold" href={links.site}>Join free on tonyoga.com</a>
          <small>Questions? <a href="#contact">Write to Tony</a></small>
        </div>
      </div>
    </section>
  )
}
