import type { Metadata } from 'next'
import SectorPillar from '@/components/sector/SectorPillar'
import { BRANDING } from '@/lib/capabilities'
import { pillarMetadata } from '@/lib/pillar-metadata'

/* Branding, Hungarian version (16 December 2026). Before this page existed the
   Hungarian menu sent visitors to the English page /branding.
   Content: lib/capabilities.ts. */
export const metadata: Metadata = pillarMetadata(BRANDING, 'hu')

export default function BrandingHuPage() {
  return <SectorPillar pillar={BRANDING} />
}
