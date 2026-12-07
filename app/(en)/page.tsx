/**
 * La home anglaise. Elle ne duplique rien : elle rend exactement le même
 * composant que `/fr/`, et c'est `app/(en)/layout.tsx` qui fournit `lang="en"` à
 * tout l'arbre. Une seule page à maintenir, deux URL indexables.
 */
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import { localeAlternates } from '@/lib/en-metadata'

export { default } from '../fr/page'

export const metadata: Metadata = {
  alternates: localeAlternates('en', '/'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    siteName: 'NateSystem',
    title: 'Software & App Development Studio in Tivat | NateSystem',
    description: 'The way you serve your clients is unique. Your software should be too. A custom development studio in Tivat, Montenegro.',
    images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
}
