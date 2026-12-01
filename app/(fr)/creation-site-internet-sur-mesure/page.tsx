import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { WEBSITES } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « Ce qu'on construit » : Sites internet sur mesure, version française (studio, 1er décembre 2026).
   La version anglaise : /en/web-design-development. Contenu : lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(WEBSITES, 'fr')

export default function WebsitesFrPage() {
  return <SectorPillar pillar={WEBSITES} />
}
