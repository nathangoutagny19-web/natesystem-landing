import type { Metadata } from 'next'
import MontenegroPage from '@/components/montenegro/MontenegroPage'
import { MONTENEGRO_PAGES, montenegroMetadata } from '@/lib/montenegro'

/* La page Tivat en français (13/12/2026), jumelle de /montenegro/tivat.
   Texte : lib/montenegro.ts. */
export const metadata: Metadata = montenegroMetadata('/fr/agence-site-web-tivat')

export default function AgenceSiteWebTivatPage() {
  return <MontenegroPage data={MONTENEGRO_PAGES['/fr/agence-site-web-tivat']} lang="fr" />
}
