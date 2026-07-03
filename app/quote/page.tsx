'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Quote() {
  const [form, setForm] = useState({ company: '', name: '', email: '', phone: '', service: '', volume: '', location: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, type: 'quote' }) })
      setStatus(res.ok ? 'sent' : 'error')
      if (res.ok) setForm({ company: '', name: '', email: '', phone: '', service: '', volume: '', location: '', message: '' })
    } catch { setStatus('error') }
  }

  return (
    <>
      <div style={{ paddingTop: '106px', background: 'linear-gradient(135deg, #050f23 0%, #0a1f4e 100%)', padding: '6rem 5% 4rem', minHeight: '300px', display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', width: '100%' }}>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#38bdf8', display: 'block', marginBottom: '0.75rem' }}>Start Today</span>
          <h1 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'white', lineHeight: 1.15 }}>Get a Free Quote</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginTop: '1rem' }}>Fill out the form below and our energy experts will get back to you within 24 hours</p>
        </div>
      </div>

      <section style={{ padding: '7rem 5%', background: '#f8fafc' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {status === 'sent' ? (
            <div style={{ background: 'white', padding: '4rem', borderRadius: '16px', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <p style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</p>
              <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#050f23', marginBottom: '1rem' }}>Quote Request Received!</h2>
              <p style={{ color: '#6b7a8a', lineHeight: 1.7 }}>Our energy experts will review your requirements and get back to you within 24 hours with a customized quote.</p>
            </div>
          ) : (
            <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Company Name</label>
                    <input type="text" className="form-input" placeholder="Your company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Contact Name *</label>
                    <input type="text" className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Email *</label>
                    <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Phone</label>
                    <input type="tel" className="form-input" placeholder="+1 234 567 890" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Service Required *</label>
                    <select className="form-input" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} required>
                      <option value="">Select service...</option>
                      <option>Petroleum Products</option>
                      <option>Solar Energy</option>
                      <option>Domestic Gas</option>
                      <option>Electric Power</option>
                      <option>Aero Power Plant</option>
                      <option>Energy Consulting</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Location / Country</label>
                    <input type="text" className="form-input" placeholder="Your location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem', color: '#050f23' }}>Project Details *</label>
                  <textarea className="form-input" rows={5} placeholder="Describe your energy requirements, volume, timeline and any specific needs..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" disabled={status === 'sending'} style={{ background: '#0ea5e9', color: 'white', padding: '1.1rem 2.5rem', fontFamily: 'Montserrat, sans-serif', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', cursor: 'pointer', borderRadius: '8px', transition: 'background 0.2s', fontSize: '0.9rem' }}>
                  {status === 'sending' ? 'Submitting...' : 'Submit Quote Request'}
                </button>
                {status === 'error' && <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>Something went wrong. Please email us directly at info@barombienergies.com</p>}
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
