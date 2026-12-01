import type { Metadata } from 'next'
import MePage from '@/components/montenegro/MePage'
import { SITE_URL } from '@/lib/constants'

/* La page en monténégrin (01/12/2026). Son équivalent anglais : la page Tivat,
   reliée par hreflang dans les deux sens (lib/montenegro.ts). */
const url = `${SITE_URL}/me/`
const en = `${SITE_URL}/en/montenegro/tivat/`
const title = 'Razvoj softvera i aplikacija u Tivtu | NateSystem'
const description =
  'Studio za razvoj po mjeri u Tivtu: aplikacije, platforme, poslovni softver i web sajtovi za firme u Crnoj Gori. Kod i podaci pripadaju vama.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, languages: { 'sr-ME': url, en, 'x-default': en } },
  openGraph: {
    title,
    description,
    url,
    siteName: 'NateSystem',
    locale: 'sr_ME',
    type: 'website',
    images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
}

export default function Page() {
  return <MePage />
}
