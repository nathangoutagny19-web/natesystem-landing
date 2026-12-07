import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { DEVELOPERS } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Real estate developers sector page, English version (4 December 2026).
   The French version: /logiciel-promoteur-immobilier. Content: lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(DEVELOPERS, 'en')

export default function DevelopersEnPage() {
  return <SectorPillar pillar={DEVELOPERS} />
}
