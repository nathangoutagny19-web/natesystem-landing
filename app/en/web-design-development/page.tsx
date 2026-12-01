import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { WEBSITES } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « What we build »: Web design and development, English version (studio, 1 December 2026).
   The French version: /creation-site-internet-sur-mesure. Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(WEBSITES, 'en')

export default function WebsitesEnPage() {
  return <SectorPillar pillar={WEBSITES} />
}
