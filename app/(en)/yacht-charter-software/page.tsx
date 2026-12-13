import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { CHARTER } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Yacht charter pillar page, English version (13/12/2026).
   The French version: /fr/logiciel-yacht-charter. */
export const metadata: Metadata = pillarMetadata(CHARTER, 'en')

export default function CharterPillarEn() {
  return <SectorPillar pillar={CHARTER} />
}
