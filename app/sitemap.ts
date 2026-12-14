import type { MetadataRoute } from 'next'
import { publishedPosts } from '@/lib/blog'
import { absoluteUrl, CASE_STUDY_SLUGS, EN_ONLY_ROUTES, EN_TRANSLATED, hasTranslation, HU_TRANSLATED, LOCAL_ROUTE_PAIRS } from '@/lib/routes'
import { PILLARS } from '@/lib/pillars'
import { CAPABILITIES } from '@/lib/capabilities'
import { GUIDES } from '@/lib/guides'
import type { Lang } from '@/lib/i18n'

/**
 * LE SITEMAP (migration du 07/12/2026 : anglais à la racine, français sous
 * /fr/, hongrois sous /hu/).
 *
 * Toutes les adresses viennent de lib/routes.ts (urlFor / absoluteUrl) : le
 * sitemap ne peut pas déclarer une adresse que le site ne sert pas. Chaque
 * entrée porte ses langues sœurs (hreflang dans le sitemap, en plus des
 * balises de page), et seulement celles qui existent.
 *
 * Toutes les adresses ont leur barre finale (trailingSlash) : une adresse sans
 * barre répond par une 308, et Google suivrait une redirection par page.
 *
 * La date de modification n'est posée que quand elle est vraie (articles,
 * guides, pages piliers) : une date de build sur toutes les pages apprend à
 * Google à ignorer les dates du site.
 */

const SITE = 'https://www.natesystem.com'
const LANGS: Lang[] = ['en', 'fr', 'hu']
/* Codes de langue sans région (13/12/2026) : « fr » vise tous les francophones
   (France, Suisse, Belgique, Monaco, Monténégro), « fr-FR » ne visait que la France. */
const HREFLANG: Record<Lang, string> = { en: 'en', fr: 'fr', hu: 'hu' }
const slash = (p: string) => `${SITE}${p === '/' ? '/' : `${p}/`}`

/** Pages en noindex : jamais dans un sitemap. */
const NOINDEX = new Set(['/rdv-confirme', '/mentions-legales'])

/** Les pages qui n'existent qu'en français, en chemin logique. */
const FR_ONLY = ['/blog', '/crm-sur-mesure', '/agence-logiciel-sur-mesure', '/logiciel-sur-mesure-vs-saas']

const PRIORITY: Record<string, number> = {
  '/': 1.0, '/methode': 0.9, '/services': 0.9, '/services/audit': 0.9, '/services/logiciel-sur-mesure': 0.9,
  '/case-studies': 0.8, '/audit-gratuit': 0.8, '/blog': 0.8, '/crm-sur-mesure': 0.8,
  '/agence-logiciel-sur-mesure': 0.8, '/logiciel-sur-mesure-vs-saas': 0.8, '/book': 0.7,
  '/a-propos': 0.6, '/resources': 0.6, '/glossaire': 0.6, '/politique-anti-spam': 0.3,
}

export default function sitemap(): MetadataRoute.Sitemap {
  /* 1. Les pages désignées par chemin logique : une entrée par langue où elles existent. */
  const logical = Array.from(new Set<string>([
    ...EN_TRANSLATED, ...HU_TRANSLATED, ...FR_ONLY,
    ...CASE_STUDY_SLUGS.map((s) => `/case-studies/${s}`),
  ])).filter((p) => !NOINDEX.has(p))

  const logicalRoutes: MetadataRoute.Sitemap = logical.flatMap((path) => {
    const langs = LANGS.filter((l) => hasTranslation(path, l))
    const languages = Object.fromEntries(langs.map((l) => [HREFLANG[l], absoluteUrl(path, l)]))
    return langs.map((l) => ({
      url: absoluteUrl(path, l),
      changeFrequency: 'monthly' as const,
      priority: PRIORITY[path] ?? (path.startsWith('/case-studies/') ? 0.7 : 0.6),
      ...(langs.length > 1 ? { alternates: { languages } } : {}),
    }))
  })

  /* 2. Pages piliers et « Ce qu'on construit » : paires français / anglais. */
  const pairRoutes: MetadataRoute.Sitemap = [...CAPABILITIES, ...PILLARS].flatMap((p) => {
    const languages = { fr: slash(p.path.fr), en: slash(p.path.en) }
    return [
      { url: slash(p.path.en), lastModified: p.updated, changeFrequency: 'monthly' as const, priority: 0.95, alternates: { languages } },
      { url: slash(p.path.fr), lastModified: p.updated, changeFrequency: 'monthly' as const, priority: 0.95, alternates: { languages } },
    ]
  })

  /* 3. Guides, lexique compris, avec l'autre langue quand elle existe, et l'index des guides. */
  const guideRoutes: MetadataRoute.Sitemap = [
    ...GUIDES.map((g) => ({
      url: slash(g.path),
      lastModified: g.updated ?? g.date,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      ...(g.alternate
        ? { alternates: { languages: g.lang === 'fr'
            ? { fr: slash(g.path), en: slash(g.alternate) }
            : { fr: slash(g.alternate), en: slash(g.path) } } }
        : {}),
    })),
    /* The lead magnet AUDIT (14/12/2026): English only, its own page (app/(en)/guides/yacht-charter-website-audit). */
    { url: slash('/guides/yacht-charter-website-audit'), lastModified: '2026-12-16', changeFrequency: 'monthly' as const, priority: 0.8 },
    /* The lead magnet OWNER (guide of 06/01/2027, page live from 14/12/2026): English only, its own page (app/(en)/guides/yacht-owner-statement-apa-kit). */
    { url: slash('/guides/yacht-owner-statement-apa-kit'), lastModified: '2026-12-14', changeFrequency: 'monthly' as const, priority: 0.8 },
    ...(['/guides', '/fr/guides'] as const).map((u) => ({
      url: slash(u),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: { languages: { fr: slash('/fr/guides'), en: slash('/guides') } },
    })),
  ]

  /* 4. Pages locales : Monténégro, Tivat, Kotor, Adriatique, en anglais. Tivat
        a une jumelle française depuis le 13/12/2026 (LOCAL_ROUTE_PAIRS) : les
        deux entrées portent alors leurs langues sœurs. */
  const localRoutes: MetadataRoute.Sitemap = EN_ONLY_ROUTES
    .filter((p) => p.startsWith('/montenegro') || p === '/adriatic')
    .flatMap((p) => {
      const pair = LOCAL_ROUTE_PAIRS.find((x) => x.en === p)
      if (!pair) return [{ url: slash(p), changeFrequency: 'monthly' as const, priority: 0.9 }]
      const languages = { fr: slash(pair.fr), en: slash(pair.en) }
      return [pair.en, pair.fr].map((u) => ({
        url: slash(u), changeFrequency: 'monthly' as const, priority: 0.9, alternates: { languages },
      }))
    })

  /* 5. Les articles du blog encore servis. */
  const blogRoutes: MetadataRoute.Sitemap = publishedPosts.map((post) => ({
    url: slash(`/fr/blog/${post.slug}`),
    ...(post.date ? { lastModified: new Date(post.date).toISOString() } : {}),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...logicalRoutes, ...pairRoutes, ...guideRoutes, ...localRoutes, ...blogRoutes]
}
