import type { Metadata } from 'next'
import GuidePage from '@/components/sector/GuidePage'
import { GUIDES } from '@/lib/guides'
import { guideMetadata } from '@/lib/guide-metadata'

/* The trade glossary at its short address (07/12/2026). French twin: /fr/lexique/. Content: lib/guides.ts. */
const guide = GUIDES.find((g) => g.path === '/glossary')!

export const metadata: Metadata = guideMetadata(guide)

export default function GlossaryPage() {
  return <GuidePage guide={guide} />
}
