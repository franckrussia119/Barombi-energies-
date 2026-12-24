import type { Metadata, Viewport } from 'next'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/800.css'
import '@fontsource/montserrat/900.css'
import './globals.css'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const { site, home } = getContent()
  let base: URL
  try { base = new URL(site.url) } catch { base = new URL('https://barombienergies.com') }
  return {
    metadataBase: base,
    title: { default: site.seoTitle, template: `%s | ${site.name}` },
    description: site.seoDescription,
    openGraph: { title: site.seoTitle, description: site.seoDescription, type: 'website', images: home.hero.image.src ? [home.hero.image.src] : [] },
  }
}

export const viewport: Viewport = { themeColor: '#050f23', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
