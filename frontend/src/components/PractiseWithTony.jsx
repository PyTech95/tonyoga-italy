import { links, offers } from '../content.js'

export default function PractiseWithTony() {
  return (
    <section className="band practise" id="practise">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">Practise with Tony</div>
          <h2>Wherever you are, on TonYoga</h2>
        </div>
        <div className="cards">
          {offers.map((offer) => (
            <div className="card" key={offer.title}>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
              <a href={offer.href}>{offer.linkText}</a>
            </div>
          ))}
        </div>
        <div className="app" id="app">
          <div>
            <h3>Get the TonYoga app</h3>
            <p>Videos, live classes and your practice in one place. On iPhone, search for TonYoga in the App Store.</p>
          </div>
          <div className="cta">
            <a className="btn btn-ivory" href={links.googlePlay}>Google Play</a>
            <a className="btn btn-line" href={links.site}>Open tonyoga.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}
