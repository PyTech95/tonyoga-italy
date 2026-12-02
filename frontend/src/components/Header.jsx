import { links } from '../content.js'

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="mark" href={links.site}>TonYoga</a>
        <nav aria-label="Page sections">
          <a className="link" href="#event">The event</a>
          <a className="link" href="#tony">About Tony</a>
          <a className="link" href="#practice">The practice</a>
          <a className="link" href="#contact">Contact</a>
          <a className="btn btn-gold" href={links.site}>Join free</a>
        </nav>
      </div>
    </header>
  )
}
