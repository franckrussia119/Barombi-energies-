import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import { QuoteForm } from '@/components/Forms'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { quote } = getContent()
  return { title: quote.title, description: quote.text }
}

export default async function Quote({ searchParams }: { searchParams: Promise<{ service?: string }> | { service?: string } }) {
  const sp = await searchParams
  const { quote: q, services, site } = getContent()
  return (
    <>
      <PageHero tag={q.tag} title={q.title} text={q.text} />
      <section className="section section--soft">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="form-card"><QuoteForm services={services.items.map((s) => s.title)} success={q.success} initialService={sp?.service || ''} email={site.email} /></div>
        </div>
      </section>
    </>
  )
}
