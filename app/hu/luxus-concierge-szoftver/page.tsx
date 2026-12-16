import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { CONCIERGE } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Luxury concierge, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /luxury-concierge-software.
   Content: lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(CONCIERGE, 'hu')

export default function ConciergeHuPage() {
  return <SectorPillar pillar={CONCIERGE} />
}
