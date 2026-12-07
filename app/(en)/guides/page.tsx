import type { Metadata } from 'next'
import GuidesIndex from '@/components/sector/GuidesIndex'
import { GUIDES } from '@/lib/guides'
import { guidesIndexJsonLd, guidesIndexMetadata } from '@/lib/guide-metadata'

/* L'index des guides, version en (07/12/2026). Il remplace l'ancienne page Ressources. */
export const metadata: Metadata = guidesIndexMetadata('en')

export default function GuidesIndexRoute() {
  const jsonLd = guidesIndexJsonLd('en', GUIDES.filter((g) => g.lang === 'en'))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuidesIndex lang="en" />
    </>
  )
}
