import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { CHARTER } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Yacht charter, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /yacht-charter-software.
   Content: lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(CHARTER, 'hu')

export default function CharterHuPage() {
  return <SectorPillar pillar={CHARTER} />
}
