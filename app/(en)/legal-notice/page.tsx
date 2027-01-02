import type { Metadata } from 'next'
import LegalNotice from '@/components/site/LegalNotice'
import { localeAlternates } from '@/lib/en-metadata'

/**
 * `/legal-notice` : la traduction de courtoisie (slug anglais depuis le
 * 07/12/2026). La page dit elle-même que la version française fait foi.
 */

export const metadata: Metadata = {
  title: 'Legal notice, NateSystem',
  description:
    'Legal notice and privacy policy of NateSystem D.O.O., a company registered in Montenegro and run by Nathan Goutagny. Courtesy translation; the French version applies.',
  robots: { index: false, follow: true },
  alternates: localeAlternates('en', '/mentions-legales'),
}

export default function EnMentionsLegales() {
  return <LegalNotice lang="en" />
}
