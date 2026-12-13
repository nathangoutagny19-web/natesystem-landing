import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { BRANDING } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « What we build »: Branding, English version (13 December 2026).
   The French version: /fr/creation-identite-visuelle. Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(BRANDING, 'en')

export default function BrandingEnPage() {
  return <SectorPillar pillar={BRANDING} />
}
