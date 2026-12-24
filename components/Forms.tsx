'use client'
import { useState } from 'react'
import { sendForm } from '@/cms/client'

function useFormState<T extends Record<string, string>>(initial: T) {
  const [form, setForm] = useState(initial)
  const [hp, setHp] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const set = (k: keyof T) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const submit = (kind: string) => async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('sending'); setError('')
    const r = await sendForm(kind, form, hp)
    if (r.ok) { setStatus('sent'); setForm(initial) } else { setStatus('error'); setError(r.message || 'The message could not be sent.') }
  }
  const honeypot = (
    <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden>
      <label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
    </div>
  )
  return { form, set, status, error, submit, honeypot }
}

export function ContactForm({ services, success, email }: { services: string[]; success: string; email: string }) {
  const f = useFormState({ name: '', email: '', phone: '', service: '', message: '' })
  if (f.status === 'sent') return <div className="form-success" role="status">{success}</div>
  return (
    <form className="form" onSubmit={f.submit('contact')}>
      {f.honeypot}
      <div className="form-row">
        <div><label className="label" htmlFor="c-name">Name *</label><input id="c-name" className="input" autoComplete="name" required value={f.form.name} onChange={f.set('name')} /></div>
        <div><label className="label" htmlFor="c-email">Email *</label><input id="c-email" type="email" className="input" autoComplete="email" required value={f.form.email} onChange={f.set('email')} /></div>
      </div>
      <div><label className="label" htmlFor="c-phone">Phone</label><input id="c-phone" type="tel" className="input" autoComplete="tel" value={f.form.phone} onChange={f.set('phone')} /></div>
      <div>
        <label className="label" htmlFor="c-service">Service interested in</label>
        <select id="c-service" className="input" value={f.form.service} onChange={f.set('service')}>
          <option value="">Select a service…</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div><label className="label" htmlFor="c-msg">Message *</label><textarea id="c-msg" className="input" rows={5} required value={f.form.message} onChange={f.set('message')} placeholder="Tell us about your energy needs…" /></div>
      <button type="submit" className="btn btn--primary" disabled={f.status === 'sending'}>{f.status === 'sending' ? 'Sending…' : 'Send Message'}</button>
      {f.status === 'error' && <p className="form-error" role="alert">{f.error}{email && <> You can also email <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a>.</>}</p>}
    </form>
  )
}

export function QuoteForm({ services, success, initialService, email }: { services: string[]; success: string; initialService: string; email: string }) {
  const f = useFormState({ company: '', name: '', email: '', phone: '', service: services.includes(initialService) ? initialService : '', volume: '', location: '', message: '' })
  if (f.status === 'sent') return <div className="form-success" role="status">{success}</div>
  return (
    <form className="form" onSubmit={f.submit('quote')}>
      {f.honeypot}
      <div className="form-row">
        <div><label className="label" htmlFor="q-company">Company name</label><input id="q-company" className="input" autoComplete="organization" value={f.form.company} onChange={f.set('company')} /></div>
        <div><label className="label" htmlFor="q-name">Contact name *</label><input id="q-name" className="input" autoComplete="name" required value={f.form.name} onChange={f.set('name')} /></div>
      </div>
      <div className="form-row">
        <div><label className="label" htmlFor="q-email">Email *</label><input id="q-email" type="email" className="input" autoComplete="email" required value={f.form.email} onChange={f.set('email')} /></div>
        <div><label className="label" htmlFor="q-phone">Phone / WhatsApp</label><input id="q-phone" type="tel" className="input" autoComplete="tel" value={f.form.phone} onChange={f.set('phone')} /></div>
      </div>
      <div className="form-row">
        <div>
          <label className="label" htmlFor="q-service">Service required *</label>
          <select id="q-service" className="input" required value={f.form.service} onChange={f.set('service')}>
            <option value="">Select service…</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div><label className="label" htmlFor="q-loc">Location / country</label><input id="q-loc" className="input" value={f.form.location} onChange={f.set('location')} /></div>
      </div>
      <div><label className="label" htmlFor="q-vol">Quantity or volume</label><input id="q-vol" className="input" value={f.form.volume} onChange={f.set('volume')} placeholder="e.g. 20 cylinders of 12.5kg per month, 30,000 L of diesel" /></div>
      <div><label className="label" htmlFor="q-msg">Project details *</label><textarea id="q-msg" className="input" rows={5} required value={f.form.message} onChange={f.set('message')} placeholder="Describe your energy requirements, timeline and any specific needs…" /></div>
      <button type="submit" className="btn btn--primary" disabled={f.status === 'sending'}>{f.status === 'sending' ? 'Submitting…' : 'Submit Quote Request'}</button>
      {f.status === 'error' && <p className="form-error" role="alert">{f.error}{email && <> You can also email <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a>.</>}</p>}
    </form>
  )
}
