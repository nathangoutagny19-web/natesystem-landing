import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCaseStudy } from '@/lib/case-studies'
import { absoluteUrl, CASE_STUDY_SLUGS } from '@/lib/routes'
import { localeAlternates } from '@/lib/en-metadata'
import type { Lang } from '@/lib/i18n'
import CaseStudyDetail from './CaseStudyDetail'

/**
 * La fiche d'un cas client, servie dans les deux langues.
 *
 * C'est un composant serveur : il ne peut pas lire le LangProvider. La langue
 * est donc passée en argument, et `app/(en)/work/[slug]/page.tsx`
 * réutilise ces fonctions en lui passant 'en' plutôt que de dupliquer la page.
 */

const BASE = 'https://www.natesystem.com'

export function generateStaticParams() {
  /* Seuls les cas du métier sont publiés (07/12/2026) ; les trois autres sont redirigés. */
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }))
}

export function caseStudyMetadata(slug: string, lang: Lang): Metadata {
  const study = getCaseStudy(slug, lang)
  if (!study) return {}
  const alternates = localeAlternates(lang, `/case-studies/${study.slug}`)
  const url = alternates.canonical as string

  /* Le premier titre qui tient dans les 60 caractères que Google affiche (19/11/2026). */
  const label = lang === 'en' ? 'case study' : lang === 'hu' ? 'esettanulmány' : 'étude de cas'
  const title =
    study.metaTitle ??
    [
      `${study.title}, ${study.sector}, ${study.location} | NateSystem`,
      `${study.title}, ${study.location}, ${label} | NateSystem`,
      `${study.title}, ${study.location} | NateSystem`,
      `${study.title}, ${study.location}`,
    ].find((t) => t.length <= 60) ?? study.title

  return {
    title,
    description: study.metaDescription,
    alternates,
    openGraph: {
      title,
      description: study.metaDescription,
      url,
      type: 'article',
      locale: lang === 'en' ? 'en_US' : lang === 'hu' ? 'hu_HU' : 'fr_FR',
    images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
  }
}

export function CaseStudyRoute({ slug, lang }: { slug: string; lang: Lang }) {
  const study = getCaseStudy(slug, lang)
  if (!study) notFound()

  const root = absoluteUrl('/', lang)
  const index = absoluteUrl('/case-studies', lang)
  const page = absoluteUrl(`/case-studies/${study.slug}`, lang)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `${study.title}, ${study.sector}`,
        description: study.metaDescription,
        about: study.title,
        inLanguage: lang,
        isPartOf: { '@id': `${BASE}/#organization` },
        mainEntityOfPage: page,
        // Review seulement si un vrai témoignage nominatif existe (règle d'or)
        ...(study.quote && !study.quoteUnnamed
          ? {
              review: {
                '@type': 'Review',
                reviewBody: study.quote,
                author: { '@type': 'Person', name: study.quoteAuthor },
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : lang === 'hu' ? 'Főoldal' : 'Accueil', item: root },
          { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Case studies' : lang === 'hu' ? 'Esettanulmányok' : 'Réalisations', item: index },
          { '@type': 'ListItem', position: 3, name: study.title, item: page },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CaseStudyDetail study={study} />
    </>
  )
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  return caseStudyMetadata(params.slug, 'fr')
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  return <CaseStudyRoute slug={params.slug} lang="fr" />
}
