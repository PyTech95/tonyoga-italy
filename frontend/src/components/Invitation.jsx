import { links } from '../content.js'

export default function Invitation() {
  return (
    <section className="band invite" id="event">
      <div className="wrap split">
        <div className="head">
          <div className="eyebrow">The invitation</div>
          <h2>Invited as World Yoga Champion</h2>
          <p>The championship is an international gathering of yoga asana athletes. Tony joins it as a guest of the federation.</p>
          <p className="fine">Official event information: <a href={links.federation}>iysf.org</a></p>
        </div>
        <figure>
          <blockquote>As a World Yoga Champion, your presence would be a great inspiration to our athletes and the next generation of Yogasana practitioners.</blockquote>
          <figcaption><strong>Rajashree Choudhury</strong>, President, International Yoga Sports Federation</figcaption>
        </figure>
      </div>
    </section>
  )
}
