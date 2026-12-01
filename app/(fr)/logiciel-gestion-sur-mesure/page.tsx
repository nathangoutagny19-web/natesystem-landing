import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { SOFTWARE } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « Ce qu'on construit » : Logiciel métier sur mesure, version française (studio, 1er décembre 2026).
   La version anglaise : /en/custom-software-development. Contenu : lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(SOFTWARE, 'fr')

export default function SoftwareFrPage() {
  return <SectorPillar pillar={SOFTWARE} />
}
