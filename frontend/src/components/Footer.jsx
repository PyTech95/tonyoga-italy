import { links } from '../content.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="row">
          <a className="mark" href={links.site}>TonYoga</a>
          <a href={links.site}>www.tonyoga.com</a>
        </div>
        <p>This page is published by TonYoga. The 17th IYSF World Championship of Yogasana Sports is organised by the International Yoga Sports Federation, which is not responsible for this page.</p>
      </div>
    </footer>
  )
}
