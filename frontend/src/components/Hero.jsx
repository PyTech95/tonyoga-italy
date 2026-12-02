import heroPhoto from '../assets/hero-standing-bow.jpg'
import { links } from '../content.js'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow rise">4 to 6 December 2026 · Marina di Camerota, Italy</div>
        {/* Four fixed lines, so the sentence never breaks as "...at the World". */}
        <h1 className="rise d1">
          <span>Tony Sanchez</span>{' '}
          <span>is at the</span>{' '}
          <em>World Championship</em>{' '}
          <span>of Yogasana Sports</span>
        </h1>
        <p className="lede rise d2">The International Yoga Sports Federation has invited World Yoga Champion Tony Sanchez to its 17th World Championship. Follow him: <a href={links.site}>website</a>, <a href="#app">app</a>, and <a href={links.instagram}>social network</a>.</p>
        <div className="cta rise d3">
          <a className="btn btn-gold" href={links.site}>Practise with Tony</a>
          <a className="btn btn-line" href="#event">About the event</a>
        </div>
      </div>
      <figure className="hero-photo">
        <img
          src={heroPhoto}
          width="1800"
          height="1200"
          alt="Tony Sanchez balancing on one leg in Standing Bow pose in a white studio"
        />
        <figcaption>Standing Bow</figcaption>
      </figure>
    </section>
  )
}
