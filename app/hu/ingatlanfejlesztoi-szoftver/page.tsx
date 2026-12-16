import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { DEVELOPERS } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Real estate developers, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /real-estate-developer-software.
   Content: lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(DEVELOPERS, 'hu')

export default function DevelopersHuPage() {
  return <SectorPillar pillar={DEVELOPERS} />
}
