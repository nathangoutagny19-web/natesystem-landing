import type { Metadata } from 'next'
import GuidePage from '@/components/sector/GuidePage'
import { GUIDES } from '@/lib/guides'
import { guideMetadata } from '@/lib/guide-metadata'

/* Le lexique du métier à son adresse courte (07/12/2026). Version anglaise : /glossary/. Contenu : lib/guides.ts. */
const guide = GUIDES.find((g) => g.path === '/fr/lexique')!

export const metadata: Metadata = guideMetadata(guide)

export default function LexiquePage() {
  return <GuidePage guide={guide} />
}
