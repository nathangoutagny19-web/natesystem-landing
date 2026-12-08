import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NicheLanding from '@/components/niche/NicheLanding'
import { NICHES, nicheBySlug } from '@/lib/niches'
import { nicheMetadata } from '@/lib/niche-metadata'

/* Les pages de niche cachées, en français (08/12/2026) : /fr/pour/<slug>/.
   L'anglais : /for/<slug>/. Contenu et règles : lib/niches.ts. */
export const dynamicParams = false

export function generateStaticParams() {
  return NICHES.map((n) => ({ niche: n.slug.fr }))
}

export function generateMetadata({ params }: { params: { niche: string } }): Metadata {
  const niche = nicheBySlug(params.niche, 'fr')
  return niche ? nicheMetadata(niche, 'fr') : {}
}

export default function NicheFr({ params }: { params: { niche: string } }) {
  const niche = nicheBySlug(params.niche, 'fr')
  if (!niche) notFound()
  return <NicheLanding niche={niche} />
}
