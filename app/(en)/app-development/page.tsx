import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { APPS } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* « What we build »: App development, English version (studio, 1 December 2026).
   The French version: /application-web-sur-mesure. Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(APPS, 'en')

export default function AppsEnPage() {
  return <SectorPillar pillar={APPS} />
}
