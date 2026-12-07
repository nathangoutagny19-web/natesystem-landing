import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { PLATFORMS } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « What we build »: Platform development, English version (studio, 1 December 2026).
   The French version: /plateforme-sur-mesure. Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(PLATFORMS, 'en')

export default function PlatformsEnPage() {
  return <SectorPillar pillar={PLATFORMS} />
}
