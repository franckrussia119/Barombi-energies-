'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'sent' : 'error')
      if (res.ok) setForm({ name: '', email: '', phone: '', service: '', message: '' })
    } catch { setStatus('error') }
  }

  return (
    <>
      <div style={{ paddingTop: '106px', position: 'relative', minHeight: '350px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,15,35,0.88)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '4rem 5%', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Get In Touch</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Contact Us</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <Link href="/" style={{ color: '#38bdf8' }}>Home</Link> / Contact
          </p>
        </div>
      </div>

      <section style={{ padding: '7rem 5%', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem' }}>
          <div>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Send Us a Message</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#050f23', marginBottom: '0.5rem' }}>We Would Love to Hear From You</h2>
            <div style={{ width: '50px', height: '4px', background: '#0ea5e9', marginBottom: '2rem', borderRadius: '2px' }} />

            {status === 'sent' ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #10b981', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✅</p>
                <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, color: '#10b981', fontSize: '1.1rem' }}>Message Sent Successfully!</p>
                <p style={{ color: '#6b7a8a', marginTop: '0.5rem', fontSize: '0.9rem' }}>Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Name *</label>
                    <input type="text" className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Email *</label>
                    <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Phone</label>
                  <input type="tel" className="form-input" placeholder="+1 234 567 890" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Service Interested In</label>
                  <select className="form-input" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                    <option value="">Select a service...</option>
                    <option>Petroleum Products</option>
                    <option>Solar Energy</option>
                    <option>Domestic Gas</option>
                    <option>Electric Power</option>
                    <option>Aero Power Plant</option>
                    <option>Energy Consulting</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Message *</label>
                  <textarea className="form-input" rows={5} placeholder="Tell us about your energy needs..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" disabled={status === 'sending'} style={{ background: '#0ea5e9', color: 'white', padding: '1rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', borderRadius: '6px', transition: 'background 0.2s' }}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'error' && <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>Something went wrong. Please email us directly.</p>}
              </form>
            )}
          </div>

          <div>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#0ea5e9', display: 'block', marginBottom: '0.75rem' }}>Our Details</span>
            <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#050f23', marginBottom: '2rem' }}>Contact Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { icon: '✉️', title: 'Email', value: 'info@barombienergies.com', href: 'mailto:info@barombienergies.com' },
                { icon: '📞', title: 'Phone', value: '+7 950 229-46-42', href: 'tel:+79502294642' },
                { icon: '🕐', title: 'Business Hours', value: 'Monday - Friday: 9:00 AM - 6:00 PM', href: null },
                { icon: '🌍', title: 'Coverage', value: 'Pan-African Operations - 15+ Countries', href: null },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', padding: '1.5rem', background: 'white', borderRadius: '12px', border: '1px solid #e8f4fd' }}>
                  <div style={{ width: 50, height: 50, background: '#eff6ff', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <p style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6b7a8a', marginBottom: '0.35rem' }}>{item.title}</p>
                    {item.href ? (
                      <a href={item.href} style={{ color: '#050f23', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem' }}>{item.value}</a>
                    ) : (
                      <p style={{ color: '#050f23', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: '1rem' }}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
