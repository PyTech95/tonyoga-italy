import aboutPhoto from '../assets/about-seated.jpg'
import { facts } from '../content.js'

export default function AboutTony() {
  return (
    <section className="band about" id="tony">
      <div className="wrap split">
        <div className="photo">
          <img
            src={aboutPhoto}
            width="1500"
            height="1000"
            alt="Tony Sanchez sitting cross-legged with eyes closed during a breathing exercise"
          />
        </div>
        <div className="head">
          <div className="eyebrow">About Tony</div>
          <h2>More than 40 years of yoga</h2>
          <p>Tony Sanchez has practised and taught yoga for more than 40 years. He trained in the Ghosh lineage in Kolkata and created the Core Yoga Systems.</p>
          <ul className="facts">
            {facts.map((fact) => (
              <li key={fact.label}><b>{fact.label}</b><span>{fact.text}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
