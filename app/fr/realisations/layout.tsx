import type { Metadata } from 'next'
import { localeAlternates } from '@/lib/en-metadata'

export const metadata: Metadata = {
  title: 'Réalisations, Cas clients NateSystem',
  description:
    'Des résultats réels, mesurés et documentés. Comment nos clients ont remplacé leurs outils épars par du logiciel sur-mesure propulsé par l\'IA.',
  alternates: localeAlternates('fr', '/case-studies'),
  openGraph: {
    title: 'Réalisations NateSystem, Cas clients',
    description: 'Des résultats réels, mesurés et documentés chez de vrais clients.',
    url: 'https://www.natesystem.com/fr/realisations/',
    type: 'website',
    images: [{ url: '/og/work-louis-2026-12-fr.jpg', width: 2400, height: 1254, alt: 'Réalisations : projets clients construits par Nate System' }],
  },
}

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children
}
