import { postures } from '../content.js'

export default function PracticeGallery() {
  return (
    <section className="band" id="practice">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">The practice</div>
          <h2>Six postures from Tony's new studio series</h2>
          <p>Photographed in November 2026 for the new Core videos on TonYoga.</p>
        </div>
        <div className="gallery">
          {postures.map((posture) => (
            <figure key={posture.name}>
              <div className="frame">
                <img src={posture.image} width="900" height="900" alt={posture.alt} />
              </div>
              <figcaption><b>{posture.name}</b><span>{posture.group}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
