import type { Metadata } from 'next'
import { localeAlternates } from '@/lib/en-metadata'

export const metadata: Metadata = {
  title: 'Blog NateSystem, Logiciel sur-mesure & IA appliquée aux PME',
  description:
    'Analyses, retours d’expérience et guides pour intégrer l’IA et le logiciel sur-mesure dans une entreprise. Sans jargon, avec des cas réels.',
  alternates: localeAlternates('fr', '/blog'),
  openGraph: {
    title: 'Blog NateSystem, Logiciel sur-mesure & IA appliquée aux PME',
    description:
      'Analyses, retours d\'expérience et guides pour intégrer l\'IA et le logiciel sur-mesure dans une PME française.',
    url: 'https://www.natesystem.com/fr/blog/',
    type: 'website',
    images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
