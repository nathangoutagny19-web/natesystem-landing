import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { CHARTER } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Page pilier yacht charter, version française (13/12/2026).
   La version anglaise : /yacht-charter-software. */
export const metadata: Metadata = pillarMetadata(CHARTER, 'fr')

export default function CharterPillarFr() {
  return <SectorPillar pillar={CHARTER} />
}
