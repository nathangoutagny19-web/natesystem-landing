import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import type { Lang } from '@/lib/i18n'
import type { Pillar } from '@/lib/pillars'

const OG_LOCALE: Record<Lang, string> = { fr: 'fr_FR', en: 'en_GB', hu: 'hu_HU' }

/**
 * Les métadonnées d'une page pilier, dans sa langue : titre, description,
 * canonique, et les trois versions reliées par hreflang (19/11/2026 ; le
 * hongrois depuis le 16/12/2026).
 */
export function pillarMetadata(pillar: Pillar, lang: Lang): Metadata {
  const fr = `${SITE_URL}${pillar.path.fr}/`
  const en = `${SITE_URL}${pillar.path.en}/`
  const hu = `${SITE_URL}${pillar.path.hu}/`
  const url = lang === 'fr' ? fr : lang === 'hu' ? hu : en
  return {
    title: pillar.meta.title[lang],
    description: pillar.meta.description[lang],
    alternates: { canonical: url, languages: { fr, en, hu, 'x-default': en } },
    openGraph: {
      title: pillar.meta.title[lang],
      description: pillar.meta.description[lang],
      url,
      siteName: 'NateSystem',
      locale: OG_LOCALE[lang],
      type: 'website',
      images: [{ url: '/og-image-2026-12.png' }],
    },
  }
}
