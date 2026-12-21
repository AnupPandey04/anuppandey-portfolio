import { useState } from 'react'
import { FiArrowUpRight, FiMail, FiSend } from 'react-icons/fi'
import { links } from '../../constants'

const service = "service_df8v0sz"
const template = "template_0xu0nkh"
const publicKey = "LXwiKjMV9cMNzEcYz"

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  async function sendEmail(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    setStatus('sending')
    try {
      // EmailJS reads localStorage on import, which can throw in restricted browsers.
      const { sendForm } = await import('@emailjs/browser')
      await sendForm(service, template, form, { publicKey })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="wrap block-section contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Let’s talk</h2>
        <p>Have a project in mind or a question about my work? Send me a message.</p>
        <a href={'mailto:' + links.email}><FiMail aria-hidden="true" />{links.email}</a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <form onSubmit={sendEmail} onInput={() => setStatus('idle')}>
        <label>Name<input name="user_name" autoComplete="name" pattern=".*\S.*" readOnly={sending} required /></label>
        <label>Email<input type="email" name="user_email" autoComplete="email" readOnly={sending} required /></label>
        <label className="full">Subject<input name="subject" pattern=".*\S.*" readOnly={sending} required /></label>
        <label className="full">Message
          <textarea name="message" rows="4" required readOnly={sending}
            onChange={event => event.target.setCustomValidity(event.target.value.trim() ? '' : 'Please enter a message.')} />
        </label>
        <button className="btn primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <FiSend aria-hidden="true" />
        </button>
        <p role="status" className="full">
          {status === 'sent' && 'Thanks! Your message was sent.'}
          {status === 'failed' && <>Message could not be sent. Try again or <a href={'mailto:' + links.email}>email me directly</a>.</>}
        </p>
      </form>
    </section>
  )
}
