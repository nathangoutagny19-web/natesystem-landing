import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { SOFTWARE } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Custom software development, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /custom-software-development.
   Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(SOFTWARE, 'hu')

export default function SoftwareHuPage() {
  return <SectorPillar pillar={SOFTWARE} />
}
