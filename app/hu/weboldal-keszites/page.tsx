import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { WEBSITES } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Web design and development, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /web-design-development.
   Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(WEBSITES, 'hu')

export default function WebsitesHuPage() {
  return <SectorPillar pillar={WEBSITES} />
}
