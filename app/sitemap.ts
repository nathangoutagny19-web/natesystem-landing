import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import { allCaseSlugs } from '@/lib/case-studies'
import { TRANSLATED_ROUTES } from '@/lib/routes'
import { isPruned } from '@/lib/seo-pruned'
import { PILLARS } from '@/lib/pillars'
import { CAPABILITIES } from '@/lib/capabilities'
import { GUIDES } from '@/lib/guides'

const BASE_URL = 'https://www.natesystem.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()

  // Static top-level routes (every page that should be indexed)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/outils`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/outils/pret-pour-lia`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/tools`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/tools/diagnostic-ia`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/reviews`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/resources`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/book`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/audit-gratuit`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    // Landing de l'atelier : indexable, mais ce n'est pas une page SEO.
    { url: `${BASE_URL}/atelier`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/bibliotheque`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/en/bibliotheque`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE_URL}/en/atelier`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    // Pages Monténégro, anglais seulement (08/11/2026) : la cible n°1 de Nathan.
    { url: `${BASE_URL}/en/montenegro`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/en/montenegro/tivat`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/en/montenegro/kotor`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    // La page en monténégrin (01/12/2026), reliée à la page Tivat anglaise.
    { url: `${BASE_URL}/me`, changeFrequency: 'monthly', priority: 0.9, alternates: { languages: { 'sr-ME': `${BASE_URL}/me`, en: `${BASE_URL}/en/montenegro/tivat` } } },
    // Adriatique, Monténégro et Croatie (19/11/2026).
    { url: `${BASE_URL}/en/adriatic`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    // Guides « problèmes » (19/11/2026), avec l'autre langue quand elle existe.
    ...GUIDES.map((g) => ({
      url: `${BASE_URL}${g.path}`,
      lastModified: g.date,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      ...(g.alternate
        ? { alternates: { languages: g.lang === 'fr'
            ? { 'fr-FR': `${BASE_URL}${g.path}`, en: `${BASE_URL}${g.alternate}` }
            : { 'fr-FR': `${BASE_URL}${g.alternate}`, en: `${BASE_URL}${g.path}` } } }
        : {}),
    })),
    // Pages piliers par métier (19/11/2026), françaises et anglaises reliées.
    /* « Ce qu'on construit » + secteurs : mêmes paires FR/EN reliées. */
    ...[...CAPABILITIES, ...PILLARS].flatMap((p) => {
      const languages = { 'fr-FR': `${BASE_URL}${p.path.fr}`, en: `${BASE_URL}${p.path.en}` }
      return [
        { url: `${BASE_URL}${p.path.fr}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.95, alternates: { languages } },
        { url: `${BASE_URL}${p.path.en}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.95, alternates: { languages } },
      ]
    }),
    { url: `${BASE_URL}/hu/atelier`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/glossaire`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/a-propos`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/case-studies`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/agence-logiciel-ia-lyon`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/logiciel-interne-lyon`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/logiciel-interne-saint-etienne`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/logiciel-interne-villeurbanne`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/logiciel-interne-grenoble`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/logiciel-interne-clermont-ferrand`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/logiciel-interne-annecy`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/logiciel-interne-chambery`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/crm-sur-mesure`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/agence-logiciel-sur-mesure`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/services/logiciel-sur-mesure`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/services/audit`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/services/ia`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/services/formation`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/logiciel-sur-mesure-vs-saas`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/prix-logiciel-sur-mesure`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/logiciel-sur-mesure-restauration`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/logiciel-sur-mesure-enseignement-superieur`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/logiciel-sur-mesure-conseil`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/logiciel-sur-mesure-club-sportif`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ]

  // Blog posts
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date).toISOString() : now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  // Written case studies
  const caseStudyRoutes: MetadataRoute.Sitemap = allCaseSlugs().map((slug) => ({
    url: `${BASE_URL}/case-studies/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  /* ─────────────────────────────────────────────────────────────────────
     LES ROUTES ANGLAISES.

     Seules les pages qui ont un lecteur anglophone sont ici. Les pages de
     référencement français (les sept villes, prix-logiciel-sur-mesure,
     crm-sur-mesure, les pages sectorielles) restent françaises : une version
     anglaise sous un slug français ne vise aucune requête et Google la traite
     comme du remplissage.

     Chaque entrée déclare son équivalent français en `alternates`, ce qui pose
     le hreflang directement dans le sitemap en plus des balises de page.
     ───────────────────────────────────────────────────────────────────── */

  /* Les priorités, par route. Une route absente de TRANSLATED_ROUTES n'est pas
     traduite et n'a rien à faire ici : la table est indexée par la liste. */
  const PRIORITY: Record<string, number> = {
    '/': 1.0, '/methode': 0.9, '/services': 0.9, '/services/audit': 0.9,
    '/services/formation': 0.9, '/services/ia': 0.9,
    '/services/logiciel-sur-mesure': 0.9, '/a-propos': 0.6,
    '/case-studies': 0.8, '/outils': 0.9, '/outils/pret-pour-lia': 0.9,
    '/tools': 0.8, '/tools/diagnostic-ia': 0.9, '/resources': 0.7,
    '/reviews': 0.7, '/book': 0.7, '/audit-gratuit': 0.8, '/glossaire': 0.6,
    '/mentions-legales': 0.3, '/politique-anti-spam': 0.3,
  }

  /* Chaque entrée déclare ses trois adresses : hreflang posé dans le sitemap
     en plus des balises de page. */
  const alternatesFor = (path: string) => ({
    languages: {
      'fr-FR': `${BASE_URL}${path}`,
      en: `${BASE_URL}/en${path === '/' ? '' : path}`,
      hu: `${BASE_URL}/hu${path === '/' ? '' : path}`,
    },
  })

  const translatedRoutes: MetadataRoute.Sitemap = (['en', 'hu'] as const).flatMap((lang) =>
    TRANSLATED_ROUTES.map((path) => ({
      url: `${BASE_URL}/${lang}${path === '/' ? '' : path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: PRIORITY[path] ?? 0.6,
      alternates: alternatesFor(path),
    }))
  )

  const translatedCaseRoutes: MetadataRoute.Sitemap = (['en', 'hu'] as const).flatMap((lang) =>
    allCaseSlugs().map((slug) => ({
      url: `${BASE_URL}/${lang}/case-studies/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: alternatesFor(`/case-studies/${slug}`),
    }))
  )

  /* ⚠︎ LES PAGES FRANÇAISES TRADUITES MANQUAIENT : /methode, entre autres,
     n'était déclarée qu'en /en et /hu. Toute route traduite absente de la
     liste statique y est ajoutée, avec ses alternates. */
  const declared = new Set(staticRoutes.map((r) => r.url))
  const missingFrRoutes: MetadataRoute.Sitemap = TRANSLATED_ROUTES
    .filter((path) => !declared.has(`${BASE_URL}${path === '/' ? '/' : path}`))
    .map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: PRIORITY[path] ?? 0.6,
      alternates: alternatesFor(path),
    }))

  /* ⚠︎ LE SITE TOURNE EN `trailingSlash: true` (next.config.mjs) : /methode
     répond par une 308 vers /methode/, et c'est /methode/ que la canonique
     déclare. Un sitemap qui liste /methode envoie donc Google sur une
     redirection pour chaque page (constaté le 08/11/2026). Toutes les
     adresses, alternates compris, sont ramenées à leur forme canonique. */
  const canonical = (u: string) => (u.endsWith('/') ? u : `${u}/`)
  /* LA DATE DE MODIFICATION N'EST GARDÉE QUE QUAND ELLE EST VRAIE (19/11/2026) :
     articles et guides portent leur date. Les autres pages recevaient la date
     du build, donc « modifiée aujourd'hui » sur 104 pages à chaque mise en
     ligne : Google repère ce motif et cesse de lire les dates du site. */
  const normalize = (r: MetadataRoute.Sitemap[number]): MetadataRoute.Sitemap[number] => ({
    ...r,
    lastModified: r.lastModified === now ? undefined : r.lastModified,
    url: canonical(r.url),
    ...(r.alternates?.languages
      ? {
          alternates: {
            languages: Object.fromEntries(
              Object.entries(r.alternates.languages).map(([k, v]) => [k, typeof v === 'string' ? canonical(v) : v])
            ),
          },
        }
      : {}),
  })

  return [
    ...staticRoutes,
    ...missingFrRoutes,
    ...blogRoutes,
    ...caseStudyRoutes,
    ...translatedRoutes,
    ...translatedCaseRoutes,
  ]
    /* Les pages hors niche retirées de Google le 19/11/2026 (lib/seo-pruned.ts). */
    .filter((r) => !isPruned(r.url))
    /* Les mentions légales sont en noindex : un sitemap ne liste que des
       pages à indexer, sinon les deux signaux se contredisent. */
    .filter((r) => !/\/mentions-legales\/?$/.test(r.url))
    .map(normalize)
}
