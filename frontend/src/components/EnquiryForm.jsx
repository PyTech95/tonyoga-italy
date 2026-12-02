import { useEffect, useRef, useState } from 'react'
import { contactEmail, links } from '../content.js'

// The form posts to the TonYoga site's own enquiry service (backend/routers/enquiries.py in the
// main repository). That service saves the message and emails it to Tony's team.
const ENQUIRY_URL = '/api/enquiries'

// The service only exists on tonyoga.com, so on any other address the form says it is a preview.
// localhost is allowed so the form can be tried against a backend running on the same machine.
function canSendFrom(hostname) {
  return /(^|\.)tonyoga\.com$/i.test(hostname) || hostname === 'localhost' || hostname === '127.0.0.1'
}

export default function EnquiryForm() {
  const [stage, setStage] = useState('form') // 'form' | 'sending' | 'done'
  const [note, setNote] = useState({ text: '', isError: false })
  const doneRef = useRef(null)

  // Move keyboard and screen-reader focus to the thank-you message when it appears.
  useEffect(() => {
    if (stage === 'done' && doneRef.current) doneRef.current.focus()
  }, [stage])

  async function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key) => String(data.get(key) || '').trim()

    // "company" is a hidden trap field. People never see it, so a filled one means a bot:
    // show the thank-you and send nothing.
    if (value('company')) {
      setStage('done')
      return
    }

    if (!canSendFrom(window.location.hostname)) {
      setNote({
        text: 'Preview only: this form sends messages once the page is live at tonyoga.com/italy.',
        isError: false,
      })
      return
    }

    setStage('sending')
    setNote({ text: '', isError: false })

    let refusal = ''
    try {
      const response = await fetch(ENQUIRY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: value('name'),
          email: value('email'),
          phone: value('phone'),
          interest: 'Italy championship 2026',
          message: value('message'),
          source: 'italy',
        }),
      })
      const body = await response.json().catch(() => ({}))
      if (response.ok && body && body.ok) {
        setStage('done')
        return
      }
      // The service explains a refusal in "detail" (for example an empty message).
      if (body && typeof body.detail === 'string') refusal = body.detail
    } catch {
      // Network failure: the general message below is shown.
    }

    setStage('form')
    setNote({
      text: `${refusal || 'The message could not be sent.'} Please try again, or write to ${contactEmail}.`,
      isError: true,
    })
  }

  if (stage === 'done') {
    return (
      <div className="done" id="enq-done" tabIndex={-1} ref={doneRef}>
        <h3>Thank you. Your message has been received.</h3>
        <p>Tony's team will reply to you by email.</p>
      </div>
    )
  }

  const sending = stage === 'sending'

  return (
    <form id="enquiry-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="enq-name">Name</label>
        <input id="enq-name" name="name" type="text" autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="enq-email">Email</label>
        <input id="enq-email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="enq-phone">Phone or WhatsApp <span>(optional)</span></label>
        <input id="enq-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </div>
      <div className="field">
        <label htmlFor="enq-message">Message</label>
        <textarea id="enq-message" name="message" rows={5} required maxLength={3000} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="enq-company">Company</label>
        <input id="enq-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="consent" htmlFor="enq-consent">
        <input id="enq-consent" name="consent" type="checkbox" required />
        <span>I agree that TonYoga uses these details to reply to me. See the <a href={links.privacy}>privacy policy</a>.</span>
      </label>
      <button className="btn btn-green" type="submit" id="enq-submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>
      <p className={note.isError ? 'form-note error' : 'form-note'} id="enq-status" role="status" aria-live="polite">
        {note.text}
      </p>
    </form>
  )
}
