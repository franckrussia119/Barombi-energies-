import Link from 'next/link'
import { getContent } from '@/cms/store'
import { WhatsAppIcon, waLink } from './WhatsApp'

export default function CtaBand({ title, text }: { title?: string; text?: string }) {
  const { cta, site } = getContent()
  return (
    <section className="cta-band">
      <div className="container">
        {cta.tag && <span className="tag">{cta.tag}</span>}
        <h2>{title || cta.title}</h2>
        {(text || cta.text) && <p>{text || cta.text}</p>}
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link href="/quote" className="btn btn--white">Get a Free Quote</Link>
          {site.whatsapp && <a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp"><WhatsAppIcon /> WhatsApp Us</a>}
        </div>
      </div>
    </section>
  )
}
