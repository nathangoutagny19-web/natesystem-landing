import type { Metadata } from 'next'
import LegalNotice from '@/components/site/LegalNotice'
import { localeAlternates } from '@/lib/en-metadata'

/**
 * `/hu/mentions-legales` : la traduction de courtoisie. Le slug reste français
 * pour que les deux versions partagent une adresse reconnaissable, et la page
 * dit elle-même que la version française fait foi.
 */

export const metadata: Metadata = {
  title: 'Jogi nyilatkozat, NateSystem',
  description:
    'A NateSystem jogi nyilatkozata és adatvédelmi tájékoztatója. NateSystem D.O.O., montenegrói társaság, ügyvezető: Nathan Goutagny. Udvariassági fordítás; a francia változat az irányadó.',
  robots: { index: false, follow: true },
  alternates: localeAlternates('hu', '/mentions-legales'),
}

export default function EnMentionsLegales() {
  return <LegalNotice lang="hu" />
}
