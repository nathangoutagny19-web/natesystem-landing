import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { DEVELOPERS } from '@/lib/pillars'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Page secteur promoteurs immobiliers, version française (4 décembre 2026).
   La version anglaise : /en/real-estate-developer-software. Contenu : lib/pillars.ts. */
export const metadata: Metadata = pillarMetadata(DEVELOPERS, 'fr')

export default function DevelopersFrPage() {
  return <SectorPillar pillar={DEVELOPERS} />
}
