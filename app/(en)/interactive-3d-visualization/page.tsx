import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { VIZ3D } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Interactive 3D visualization, English version (4 December 2026).
   The French version: /visualisation-3d-interactive. Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(VIZ3D, 'en')

export default function Viz3dEnPage() {
  return <SectorPillar pillar={VIZ3D} />
}
