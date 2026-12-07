import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { VIZ3D } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Visualisation 3D interactive, version française (4 décembre 2026).
   La version anglaise : /en/interactive-3d-visualization. Contenu : lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(VIZ3D, 'fr')

export default function Viz3dFrPage() {
  return <SectorPillar pillar={VIZ3D} />
}
