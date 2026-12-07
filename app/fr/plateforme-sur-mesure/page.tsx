import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { PLATFORMS } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « Ce qu'on construit » : Plateformes sur mesure, version française (studio, 1er décembre 2026).
   La version anglaise : /en/platform-development. Contenu : lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(PLATFORMS, 'fr')

export default function PlatformsFrPage() {
  return <SectorPillar pillar={PLATFORMS} />
}
