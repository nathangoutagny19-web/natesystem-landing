import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { APPS } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « Ce qu'on construit » : Applications sur mesure, version française (studio, 1er décembre 2026).
   La version anglaise : /en/app-development. Contenu : lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(APPS, 'fr')

export default function AppsFrPage() {
  return <SectorPillar pillar={APPS} />
}
