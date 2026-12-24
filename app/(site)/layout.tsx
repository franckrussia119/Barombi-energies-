import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { WhatsAppIcon, waLink } from '@/components/WhatsApp'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site, services, market } = getContent()
  return (
    <>
      <Header logoMark={site.logoMark} logoSub={site.logoSub} email={site.email} phone={site.phone} hours={site.hours} cta={site.ctaLabel}
        services={services.items.map((s) => s.title)} market={market.items.map((m) => m.title)} />
      <main>{children}</main>
      <Footer />
      {site.whatsapp && <a className="wa-float" href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon size={28} /></a>}
    </>
  )
}
