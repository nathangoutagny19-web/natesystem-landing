import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import type { Guide } from '@/lib/guides'

/** Métadonnées d'un guide : titre, description, canonique, hreflang si l'autre langue existe. */
export function guideMetadata(guide: Guide): Metadata {
  const url = `${SITE_URL}${guide.path}/`
  const languages: Record<string, string> = {}
  if (guide.alternate) {
    const alt = `${SITE_URL}${guide.alternate}/`
    if (guide.lang === 'fr') { languages['fr-FR'] = url; languages.en = alt; languages['x-default'] = alt }
    else { languages['fr-FR'] = alt; languages.en = url; languages['x-default'] = url }
  }
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url, ...(guide.alternate ? { languages } : {}) },
    openGraph: {
      title: guide.title, description: guide.description, url, siteName: 'NateSystem', type: 'article',
      locale: guide.lang === 'fr' ? 'fr_FR' : 'en_GB', publishedTime: guide.date,
      images: [{ url: '/og-image-2026-11.png' }],
    },
  }
}

/** L'index des guides (07/12/2026) : /guides/ et /fr/guides/, reliés par hreflang. */
const INDEX = {
  en: {
    title: 'Software guides for yachting and concierge | NateSystem',
    description:
      'Straight answers to the software questions yacht charter, yacht management, concierge and villa companies ask: APA, owner statements, custom or off-the-shelf.',
  },
  fr: {
    title: 'Guides logiciel yachting, conciergerie, villas | NateSystem',
    description:
      'Les questions logiciel du charter, des yachts, de la conciergerie et des villas, avec une réponse directe : relevé propriétaire, sur mesure ou du marché.',
  },
}

export function guidesIndexMetadata(lang: 'fr' | 'en'): Metadata {
  const fr = `${SITE_URL}/fr/guides/`
  const en = `${SITE_URL}/guides/`
  const url = lang === 'fr' ? fr : en
  return {
    title: INDEX[lang].title,
    description: INDEX[lang].description,
    alternates: { canonical: url, languages: { 'fr-FR': fr, en, 'x-default': en } },
    openGraph: {
      title: INDEX[lang].title, description: INDEX[lang].description, url, siteName: 'NateSystem', type: 'website',
      locale: lang === 'fr' ? 'fr_FR' : 'en_GB', images: [{ url: '/og-image-2026-11.png' }],
    },
  }
}

/** CollectionPage + ItemList des guides d'une langue. */
export function guidesIndexJsonLd(lang: 'fr' | 'en', guides: Guide[]) {
  const url = `${SITE_URL}${lang === 'fr' ? '/fr/guides/' : '/guides/'}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: INDEX[lang].title.replace(' | NateSystem', ''),
        inLanguage: lang,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'ItemList',
        itemListElement: guides.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.h1.join(''), url: `${SITE_URL}${g.path}/` })),
      },
    ],
  }
}
