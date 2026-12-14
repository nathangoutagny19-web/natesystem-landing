import type { Metadata } from 'next'
import { localeAlternates } from '@/lib/en-metadata'

export const metadata: Metadata = {
  title: 'Réserver un appel · offert, NateSystem',
  description:
    'Appel de consulting offert : on évalue ensemble si on peut bosser ensemble. Vous repartez avec une roadmap IA sur-mesure, même si on ne travaille pas ensemble.',
  alternates: localeAlternates('fr', '/book'),
  openGraph: {
    title: 'Réserver un appel · offert, NateSystem',
    description:
      'Appel de consulting offert. Vous repartez avec une roadmap IA, même si on ne travaille pas ensemble.',
    url: 'https://www.natesystem.com/fr/book/',
    type: 'website',
    images: [{ url: '/og/book-louis-2026-12-fr.jpg', width: 2400, height: 1254, alt: 'Échangeons : réserver un appel avec Nathan, fondateur de Nate System' }],
  },
}

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children
}
