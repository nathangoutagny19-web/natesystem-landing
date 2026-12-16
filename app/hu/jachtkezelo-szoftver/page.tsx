import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { YACHTING } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Yacht management, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /yacht-management-software.
   Content: lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(YACHTING, 'hu')

export default function YachtingHuPage() {
  return <SectorPillar pillar={YACHTING} />
}
