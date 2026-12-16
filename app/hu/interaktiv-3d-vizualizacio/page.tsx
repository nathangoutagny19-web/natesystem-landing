import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { VIZ3D } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Interactive 3D visualization, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /interactive-3d-visualization.
   Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(VIZ3D, 'hu')

export default function Viz3dHuPage() {
  return <SectorPillar pillar={VIZ3D} />
}
