import EnquiryForm from './EnquiryForm.jsx'
import { contactEmail } from '../content.js'

export default function Contact() {
  return (
    <section className="band contact" id="contact">
      <div className="wrap split">
        <div className="head">
          <div className="eyebrow">Contact</div>
          <h2>Write to Tony</h2>
          <p>Questions about the championship, classes or private sessions? Send a message and Tony's team replies by email.</p>
          <p className="direct">Or write directly: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
        </div>
        <div className="form-card">
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
