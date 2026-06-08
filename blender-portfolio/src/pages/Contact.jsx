import { useState } from 'react'
import './Contact.css'

const INITIAL = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form,     setForm]     = useState(INITIAL)
  const [status,   setStatus]   = useState('idle') // idle | sending | sent | error
  const [errors,   setErrors]   = useState({})

  /* onChange handler */
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  /* Validate */
  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Required'
    if (!form.email.trim())   e.email   = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim()) e.message = 'Required'
    return e
  }

  /* onSubmit handler */
  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('sending')
    /* Simulate async submit (replace with your actual endpoint) */
    await new Promise(r => setTimeout(r, 1400))
    setStatus('sent')
    setForm(INITIAL)
  }

  const fields = [
    { name: 'name',    label: 'NAME',    type: 'text',  placeholder: 'Your name' },
    { name: 'email',   label: 'EMAIL',   type: 'email', placeholder: 'your@email.com' },
    { name: 'subject', label: 'SUBJECT', type: 'text',  placeholder: 'Project inquiry…' },
  ]

  return (
    <main className="contact">
      <div className="contact__inner">

        <div className="contact__header">
          <h1 className="contact__title">
            <span className="accent-red">// </span>CONTACT
          </h1>
          <p className="contact__sub">
            Open for commissions, collaborations, and inquiries.
          </p>
        </div>

        <div className="contact__layout">

          {/* Info sidebar */}
          <div className="contact__info blender-panel">
            <p className="ci-section">
              <span className="accent-blue">▸ STATUS</span>
            </p>
            <div className="ci-status">
              <span className="status-dot" />
              Available for work
            </div>
            <p className="ci-section" style={{ marginTop: '1.5rem' }}>
              <span className="accent-blue">▸ SOCIALS</span>
            </p>
            {[
              { label: 'GitHub',   href: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME}` },
              { label: 'Twitter',  href: '#' },
              { label: 'Blender Artists', href: 'https://blenderartists.org' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="ci-link">
                <span className="accent-green">→</span> {s.label}
              </a>
            ))}
          </div>

          {/* Form */}
          <form className="contact__form blender-panel" onSubmit={handleSubmit} noValidate>
            <div className="form-header">
              <span className="fh-dot red" />
              <span className="fh-dot yellow" />
              <span className="fh-dot green" />
              <span className="fh-title">new_message.blend</span>
            </div>

            {fields.map(f => (
              <div key={f.name} className="form-field">
                <label className="field-label" htmlFor={f.name}>
                  {f.label}
                  {errors[f.name] && <span className="field-error"> — {errors[f.name]}</span>}
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  value={form[f.name]}
                  placeholder={f.placeholder}
                  onChange={handleChange}
                  className={`field-input ${errors[f.name] ? 'field-input--error' : ''}`}
                  autoComplete="off"
                />
              </div>
            ))}

            <div className="form-field">
              <label className="field-label" htmlFor="message">
                MESSAGE
                {errors.message && <span className="field-error"> — {errors.message}</span>}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                placeholder="Tell me about your project…"
                onChange={handleChange}
                className={`field-input field-textarea ${errors.message ? 'field-input--error' : ''}`}
              />
            </div>

            <button
              type="submit"
              className={`submit-btn ${status === 'sending' ? 'submit-btn--loading' : ''}`}
              disabled={status === 'sending' || status === 'sent'}
            >
              {status === 'idle'    && 'SEND MESSAGE'}
              {status === 'sending' && 'SENDING…'}
              {status === 'sent'    && '✓ MESSAGE SENT'}
              {status === 'error'   && '⚠ TRY AGAIN'}
            </button>

            {status === 'sent' && (
              <p className="form-success">
                Message received. I'll get back to you shortly.
              </p>
            )}
          </form>

        </div>
      </div>
    </main>
  )
}
