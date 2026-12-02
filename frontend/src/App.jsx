import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import EventDates from './components/EventDates.jsx'
import Invitation from './components/Invitation.jsx'
import AboutTony from './components/AboutTony.jsx'
import PracticeGallery from './components/PracticeGallery.jsx'
import FromItaly from './components/FromItaly.jsx'
import PractiseWithTony from './components/PractiseWithTony.jsx'
import Contact from './components/Contact.jsx'
import JoinFree from './components/JoinFree.jsx'
import Footer from './components/Footer.jsx'

// One page, top to bottom. Each section is its own component in ./components.
export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <EventDates />
        <Invitation />
        <AboutTony />
        <PracticeGallery />
        <FromItaly />
        <PractiseWithTony />
        <Contact />
        <JoinFree />
      </main>
      <Footer />
    </>
  )
}
