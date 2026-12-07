import type { Metadata } from 'next'
import GuidesIndex from '@/components/sector/GuidesIndex'
import { GUIDES } from '@/lib/guides'
import { guidesIndexJsonLd, guidesIndexMetadata } from '@/lib/guide-metadata'

/* L'index des guides, version fr (07/12/2026). Il remplace l'ancienne page Ressources. */
export const metadata: Metadata = guidesIndexMetadata('fr')

export default function GuidesIndexRoute() {
  const jsonLd = guidesIndexJsonLd('fr', GUIDES.filter((g) => g.lang === 'fr'))
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuidesIndex lang="fr" />
    </>
  )
}
