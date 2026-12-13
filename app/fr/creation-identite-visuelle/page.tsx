import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { BRANDING } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « Ce qu'on construit » : Branding, version française (13 décembre 2026).
   La version anglaise : /branding. Contenu : lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(BRANDING, 'fr')

export default function BrandingFrPage() {
  return <SectorPillar pillar={BRANDING} />
}
