import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import { nichePath, type Niche } from '@/lib/niches'

/**
 * Les pages de niche (08/12/2026) sont envoyées en prospection, pas faites pour
 * Google : noindex (les pages piliers gardent le référencement), hors du
 * sitemap, sans hreflang. La canonique reste la page elle-même.
 */
export function nicheMetadata(niche: Niche, lang: 'fr' | 'en'): Metadata {
  const url = `${SITE_URL}${nichePath(niche, lang)}/`
  return {
    title: { absolute: niche.meta.title[lang] },
    description: niche.meta.description[lang],
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      url,
      siteName: 'NateSystem',
      title: niche.meta.title[lang],
      description: niche.meta.description[lang],
      images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
    },
  }
}
