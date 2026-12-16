import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { PROPERTIES } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Luxury villa management, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /luxury-villa-management-software.
   Content: lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(PROPERTIES, 'hu')

export default function PropertiesHuPage() {
  return <SectorPillar pillar={PROPERTIES} />
}
