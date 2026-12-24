import type { Metadata } from 'next'
import { Mail, Phone, Clock, Globe, MapPin } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { ContactForm } from '@/components/Forms'
import { WhatsAppIcon, waLink } from '@/components/WhatsApp'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { site } = getContent()
  return { title: 'Contact Us', description: `Contact ${site.name}: ${site.email} · ${site.phone}` }
}

export default function Contact() {
  const { contact: c, site, services } = getContent()
  const info = [
    site.email && { icon: <Mail size={22} />, t: 'Email', v: site.email, href: `mailto:${site.email}` },
    site.phone && { icon: <Phone size={22} />, t: 'Phone', v: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, '')}` },
    site.whatsapp && { icon: <WhatsAppIcon size={22} />, t: 'WhatsApp', v: site.whatsapp, href: waLink(site.whatsapp) },
    site.address && { icon: <MapPin size={22} />, t: 'Address', v: site.address },
    site.hours && { icon: <Clock size={22} />, t: 'Business hours', v: site.hours },
    site.coverage && { icon: <Globe size={22} />, t: 'Coverage', v: site.coverage },
  ].filter(Boolean) as { icon: React.ReactNode; t: string; v: string; href?: string }[]
  return (
    <>
      <PageHero tag={c.tag} title="Contact Us" image={c.headerImage} />
      <section className="section section--soft">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <span className="tag">{c.formTag}</span>
            <h2 className="h2">{c.formTitle}</h2>
            <div className="rule" />
            <div className="form-card"><ContactForm services={services.items.map((s) => s.title)} success={c.success} email={site.email} /></div>
          </div>
          <div>
            <span className="tag">Our Details</span>
            <h2 className="h2">Contact Information</h2>
            <div className="rule" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {info.map((x) => (
                <div key={x.t} className="info-card">
                  <div className="icon-box">{x.icon}</div>
                  <div><small>{x.t}</small>{x.href ? <a href={x.href} target={x.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{x.v}</a> : <p style={{ whiteSpace: 'pre-line' }}>{x.v}</p>}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
