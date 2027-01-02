import type { Metadata } from 'next'
import LegalNotice from '@/components/site/LegalNotice'
import { localeAlternates } from '@/lib/en-metadata'

export const metadata: Metadata = {
  title: 'Mentions légales, NateSystem',
  description:
    'Mentions légales et politique de confidentialité de NateSystem D.O.O., société immatriculée au Monténégro et dirigée par Nathan Goutagny.',
  robots: { index: false, follow: true },
  alternates: localeAlternates('fr', '/mentions-legales'),
}

export default function MentionsLegales() {
  return <LegalNotice lang="fr" />
}
