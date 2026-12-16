import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { PLATFORMS } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Platform development, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /platform-development.
   Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(PLATFORMS, 'hu')

export default function PlatformsHuPage() {
  return <SectorPillar pillar={PLATFORMS} />
}
