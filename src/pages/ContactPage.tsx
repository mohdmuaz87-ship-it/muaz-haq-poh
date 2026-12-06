import { useState, type FormEvent } from 'react'
import { PageShell } from '../components/PageShell'
import { site, whatsappHref } from '../data/site'

export function ContactPage() {
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [goal, setGoal] = useState('')
  const [status, setStatus] = useState('')

  const message = [
    site.whatsappMessage,
    name ? `Name: ${name}` : '',
    business ? `Business: ${business}` : '',
    goal ? `What I want to grow: ${goal}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const href = whatsappHref(message)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer')
      return
    }
    try {
      await navigator.clipboard.writeText(message)
      setStatus('Message copied. Paste it into WhatsApp when you are ready.')
    } catch {
      setStatus(message)
    }
  }

  return (
    <PageShell eyebrow="WhatsApp" title="Tell me the business, and the demand you want captured.">
      <p className="page-lead">
        Send the commercial pages, the market, and what a good enquiry looks like.
        I will reply with the nearest questions, not a generic pitch.
      </p>
      {!site.whatsapp ? (
        <p className="draft-flag">
          WhatsApp number is not set yet. Add it in src/data/site.ts. Until then,
          this form copies the message.
        </p>
      ) : null}
      <form className="contact-form" onSubmit={onSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label>
          Business
          <input value={business} onChange={(event) => setBusiness(event.target.value)} required />
        </label>
        <label>
          What should search bring in?
          <textarea value={goal} onChange={(event) => setGoal(event.target.value)} rows={5} required />
        </label>
        <button type="submit" className="close-cta">
          {href ? 'Open WhatsApp' : 'Copy WhatsApp message'}
        </button>
        {status ? <p className="form-status">{status}</p> : null}
      </form>
    </PageShell>
  )
}
