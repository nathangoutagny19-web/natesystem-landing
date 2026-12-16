import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { APPS } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* App development, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /app-development.
   Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(APPS, 'hu')

export default function AppsHuPage() {
  return <SectorPillar pillar={APPS} />
}
