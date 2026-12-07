import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { SOFTWARE } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « What we build »: Custom software development, English version (studio, 1 December 2026).
   The French version: /logiciel-gestion-sur-mesure. Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(SOFTWARE, 'en')

export default function SoftwareEnPage() {
  return <SectorPillar pillar={SOFTWARE} />
}
