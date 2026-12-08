import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NicheLanding from '@/components/niche/NicheLanding'
import { NICHES, nicheBySlug } from '@/lib/niches'
import { nicheMetadata } from '@/lib/niche-metadata'

/* Les pages de niche cachées, en anglais (08/12/2026) : /for/<slug>/.
   Le français : /fr/pour/<slug>/. Contenu et règles : lib/niches.ts. */
export const dynamicParams = false

export function generateStaticParams() {
  return NICHES.map((n) => ({ niche: n.slug.en }))
}

export function generateMetadata({ params }: { params: { niche: string } }): Metadata {
  const niche = nicheBySlug(params.niche, 'en')
  return niche ? nicheMetadata(niche, 'en') : {}
}

export default function NicheEn({ params }: { params: { niche: string } }) {
  const niche = nicheBySlug(params.niche, 'en')
  if (!niche) notFound()
  return <NicheLanding niche={niche} />
}
