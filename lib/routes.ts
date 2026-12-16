import type { Lang } from './i18n'
import { SITE_URL } from './constants'

/**
 * LES ADRESSES DU SITE (migration du 7 décembre 2026, plan validé par Nathan :
 * ~/Business/Commercial/seo/site-plan-2026-12-07.md).
 *
 *   · l'anglais est à la racine        /about/, /work/, /yacht-management-software/…
 *   · le français est sous /fr/        /fr/a-propos/, /fr/realisations/…
 *   · le hongrois reste sous /hu/      /hu/a-propos/… (adresses inchangées)
 *
 * Dans le code, une page se désigne toujours par son CHEMIN LOGIQUE : le slug
 * français, sans préfixe (`/a-propos`, `/case-studies/x`). C'est ce qu'on passe à
 * `localizedHref()` et aux fonctions de métadonnées ; elles le traduisent en
 * adresse publique selon la langue. Les pages qui n'existent qu'en anglais
 * (Monténégro, pages piliers anglaises, guides anglais) s'écrivent directement
 * avec leur adresse anglaise.
 *
 * Source unique, lue par le sitemap, le drapeau de langue (LangProvider), les
 * liens internes et les balises canonical / hreflang (lib/en-metadata.ts).
 */

/** Les pages qui existent en anglais, en chemin logique (slug français). */
export const EN_TRANSLATED = [
  '/',
  '/methode',
  '/services',
  '/services/audit',
  '/services/logiciel-sur-mesure',
  '/a-propos',
  '/case-studies',
  '/book',
  '/rdv-confirme',
  '/audit-gratuit',
  '/mentions-legales',
  '/politique-anti-spam',
] as const

/** Les pages qui existent en hongrois, en chemin logique. Adresses inchangées le 07/12/2026. */
export const HU_TRANSLATED = [
  '/',
  '/methode',
  '/services',
  '/services/audit',
  '/services/logiciel-sur-mesure',
  '/a-propos',
  '/case-studies',
  '/resources',
  '/book',
  '/rdv-confirme',
  '/audit-gratuit',
  '/glossaire',
  '/mentions-legales',
  '/politique-anti-spam',
] as const

/**
 * Les chemins logiques qui n'ont plus de page française (07/12/2026) : hors
 * métier, ou remplacés. Leur adresse française est redirigée (next.config.js).
 * Deux d'entre eux vivent encore en hongrois (/hu/glossaire, /hu/resources) :
 * leur drapeau français mène donc à l'accueil français.
 */
export const FR_GONE = [
  '/glossaire', '/resources', '/atelier', '/bibliotheque', '/outils', '/outils/pret-pour-lia',
  '/tools', '/tools/diagnostic-ia', '/reviews', '/services/ia', '/services/formation', '/v2',
  '/prix-logiciel-sur-mesure', '/logiciel-hotel-de-luxe-sur-mesure', '/agence-logiciel-ia-lyon',
  '/logiciel-sur-mesure-club-sportif', '/logiciel-sur-mesure-conseil', '/logiciel-sur-mesure-enseignement-superieur',
  '/logiciel-sur-mesure-restauration', '/logiciel-interne-annecy', '/logiciel-interne-chambery',
  '/logiciel-interne-clermont-ferrand', '/logiciel-interne-grenoble', '/logiciel-interne-lyon',
  '/logiciel-interne-saint-etienne', '/logiciel-interne-villeurbanne',
] as const

/** Rétrocompatibilité : les routes traduites en anglais. */
export const TRANSLATED_ROUTES = EN_TRANSLATED

/** Les cas clients publiés dans chaque langue (07/12/2026 : les trois cas hors métier sont redirigés). */
export const CASE_STUDY_SLUGS = ['institut-des-chartreux', 'yacht-management-company-tivat', 'concierge-company-switzerland', 'conseil-b2b-budapest', 'chromosome'] as const

/** Slugs anglais différents du slug français (le plus long préfixe gagne). */
const EN_SLUGS: [string, string][] = [
  ['/case-studies', '/work'],
  ['/a-propos', '/about'],
  ['/methode', '/method'],
  ['/audit-gratuit', '/free-audit'],
  ['/mentions-legales', '/legal-notice'],
  ['/politique-anti-spam', '/anti-spam-policy'],
]

/** Slugs français qui changent en passant sous /fr/ (07/12/2026, décision E). */
const FR_SLUGS: [string, string][] = [['/case-studies', '/realisations']]

/**
 * LES PAGES QUI N'EXISTENT QU'EN ANGLAIS, à leur adresse publique.
 * Le drapeau de langue les relie à leur jumelle française quand elle existe
 * (PILLAR_ROUTE_PAIRS), sinon à l'accueil de la langue visée.
 */
export const EN_ONLY_ROUTES = [
  '/montenegro', '/montenegro/tivat', '/montenegro/kotor', '/adriatic',
  '/yacht-management-software', '/yacht-charter-software', '/luxury-concierge-software', '/luxury-villa-management-software',
  '/app-development', '/platform-development', '/custom-software-development', '/web-design-development',
  '/interactive-3d-visualization', '/real-estate-developer-software', '/branding',
  '/guides', '/glossary',
  '/guides/yacht-charter-apa-tracking', '/guides/owner-statement',
  '/guides/yacht-management-software-custom-or-off-the-shelf', '/guides/luxury-concierge-software-custom-or-off-the-shelf',
  '/guides/yacht-charter-website-audit', '/guides/yacht-owner-statement-apa-kit',
] as const

/**
 * LES PAIRES FRANÇAIS / ANGLAIS À SLUGS DIFFÉRENTS, en adresses publiques :
 * pages piliers, pages « Ce qu'on construit », guides, lexique. Les pages
 * piliers et « Ce qu'on construit » ont aussi leur version hongroise depuis le
 * 16/12/2026 (Nathan : « tout en hongrois quand on est en hongrois ») : avant,
 * le menu hongrois menait aux pages anglaises.
 */
export const PILLAR_ROUTE_PAIRS: { fr: string; en: string; hu?: string }[] = [
  { fr: '/fr/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software', hu: '/hu/jachtkezelo-szoftver' },
  { fr: '/fr/logiciel-yacht-charter', en: '/yacht-charter-software', hu: '/hu/jachtcharter-szoftver' },
  { fr: '/fr/logiciel-conciergerie-de-luxe', en: '/luxury-concierge-software', hu: '/hu/luxus-concierge-szoftver' },
  { fr: '/fr/logiciel-gestion-villas-de-luxe', en: '/luxury-villa-management-software', hu: '/hu/luxusvilla-kezelo-szoftver' },
  { fr: '/fr/application-web-sur-mesure', en: '/app-development', hu: '/hu/alkalmazasfejlesztes' },
  { fr: '/fr/plateforme-sur-mesure', en: '/platform-development', hu: '/hu/platformfejlesztes' },
  { fr: '/fr/logiciel-gestion-sur-mesure', en: '/custom-software-development', hu: '/hu/egyedi-szoftverfejlesztes' },
  { fr: '/fr/creation-site-internet-sur-mesure', en: '/web-design-development', hu: '/hu/weboldal-keszites' },
  { fr: '/fr/visualisation-3d-interactive', en: '/interactive-3d-visualization', hu: '/hu/interaktiv-3d-vizualizacio' },
  { fr: '/fr/logiciel-promoteur-immobilier', en: '/real-estate-developer-software', hu: '/hu/ingatlanfejlesztoi-szoftver' },
  { fr: '/fr/creation-identite-visuelle', en: '/branding', hu: '/hu/arculattervezes' },
  { fr: '/fr/guides', en: '/guides' },
  { fr: '/fr/lexique', en: '/glossary' },
  { fr: '/fr/guides/releve-proprietaire', en: '/guides/owner-statement' },
  { fr: '/fr/guides/logiciel-gestion-yacht-sur-mesure-ou-du-marche', en: '/guides/yacht-management-software-custom-or-off-the-shelf' },
  { fr: '/fr/guides/logiciel-conciergerie-sur-mesure-ou-du-marche', en: '/guides/luxury-concierge-software-custom-or-off-the-shelf' },
]

/**
 * LES PAGES DE NICHE (08/12/2026, lib/niches.ts) : noindex, hors menu, hors
 * sitemap. Anglais /for/<en>/, français /fr/pour/<fr>/. Les slugs vivent ici
 * pour que le drapeau de langue relie les deux versions sans charger les textes.
 */
export const NICHE_SLUGS = {
  yachting: { en: 'yachting', fr: 'yachting' },
  lifestyle: { en: 'lifestyle-concierge', fr: 'conciergerie-privee' },
  propertyCare: { en: 'property-care', fr: 'intendance' },
  villas: { en: 'villa-management', fr: 'gestion-de-villas' },
} as const

export const NICHE_ROUTE_PAIRS: { fr: string; en: string }[] = Object.values(NICHE_SLUGS).map((s) => ({
  fr: `/fr/pour/${s.fr}`,
  en: `/for/${s.en}`,
}))

/**
 * LES PAGES LOCALES QUI ONT UNE JUMELLE FRANÇAISE (13/12/2026), en adresses
 * publiques. Le slug français suit la recherche française, pas la traduction
 * du slug anglais. Lues par le drapeau de langue, le sitemap et les balises
 * hreflang (lib/montenegro.ts).
 */
export const LOCAL_ROUTE_PAIRS: { fr: string; en: string }[] = [
  { fr: '/fr/agence-site-web-tivat', en: '/montenegro/tivat' },
]

const clean = (p: string) => p.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/'
const swapPrefix = (path: string, table: [string, string][], dir: 0 | 1): string => {
  const hit = table
    .filter(([a, b]) => { const from = dir === 0 ? a : b; return path === from || path.startsWith(from + '/') })
    .sort((x, y) => (dir === 0 ? y[0].length - x[0].length : y[1].length - x[1].length))[0]
  if (!hit) return path
  return (dir === 0 ? hit[1] : hit[0]) + path.slice((dir === 0 ? hit[0] : hit[1]).length)
}

const EN_ONLY_SET = new Set<string>(EN_ONLY_ROUTES)
const EN_SET = new Set<string>(EN_TRANSLATED)
const HU_SET = new Set<string>(HU_TRANSLATED)
const CASE_SET = new Set<string>(CASE_STUDY_SLUGS)
const FR_GONE_SET = new Set<string>(FR_GONE)

/** Une adresse anglaise sans jumelle traduite par chemin logique ? */
export function isEnglishOnly(path: string): boolean {
  return EN_ONLY_SET.has(clean(path))
}

function existsIn(path: string, set: Set<string>): boolean {
  const c = clean(path)
  if (set.has(c)) return true
  if (c.startsWith('/case-studies/')) return set.has('/case-studies') && CASE_SET.has(c.slice('/case-studies/'.length))
  return false
}

/** Le chemin logique existe-t-il dans cette langue (anglais par défaut) ? */
export function hasTranslation(path: string, lang: Lang = 'en'): boolean {
  if (lang === 'fr') {
    const c = clean(path)
    if (c.startsWith('/case-studies/')) return CASE_SET.has(c.slice('/case-studies/'.length))
    return !FR_GONE_SET.has(c)
  }
  return existsIn(path, lang === 'hu' ? HU_SET : EN_SET)
}
/** Alias historique. */
export const hasEnglishVersion = (path: string) => hasTranslation(path, 'en')

/**
 * L'adresse publique d'un chemin logique, dans une langue donnée, sans barre
 * finale (`/fr/a-propos`, `/about`, `/hu/a-propos`, `/` pour l'accueil anglais).
 */
export function urlFor(path: string, lang: Lang): string {
  const c = clean(path)
  if (lang === 'en') return swapPrefix(c, EN_SLUGS, 0)
  if (lang === 'hu') return c === '/' ? '/hu' : `/hu${c}`
  const fr = swapPrefix(c, FR_SLUGS, 0)
  return fr === '/' ? '/fr' : `/fr${fr}`
}

/** L'adresse absolue d'un chemin logique, avec la barre finale du site (trailingSlash). */
export function absoluteUrl(path: string, lang: Lang): string {
  const u = urlFor(path, lang)
  return `${SITE_URL}${u === '/' ? '/' : `${u}/`}`
}

/** L'inverse de urlFor : le chemin logique d'une adresse publique, et sa langue. */
export function parseUrl(pathname: string): { lang: Lang; path: string } {
  const c = clean(pathname)
  if (/^\/fr(?=\/|$)/.test(c)) return { lang: 'fr', path: swapPrefix(c.slice(3) || '/', FR_SLUGS, 1) }
  if (/^\/hu(?=\/|$)/.test(c)) return { lang: 'hu', path: c.slice(3) || '/' }
  return { lang: 'en', path: EN_ONLY_SET.has(c) ? c : swapPrefix(c, EN_SLUGS, 1) }
}

/**
 * Le href à poser dans un lien interne, selon la langue affichée.
 *
 * Entrée : un chemin logique (slug français), ou une adresse déjà publique
 * (`/fr/…`, `/hu/…`, une page anglaise seulement). Une page absente dans la
 * langue affichée renvoie vers sa version française, qui existe toujours.
 * Les ancres sont conservées : `/#rendez-vous` devient `/fr#rendez-vous`.
 */
export function localizedHref(path: string, lang: Lang): string {
  if (!path.startsWith('/')) return path // externe, mailto, tel
  const hashAt = path.search(/[#?]/)
  const base = hashAt === -1 ? path : path.slice(0, hashAt)
  const tail = hashAt === -1 ? '' : path.slice(hashAt)
  const c = clean(base)
  /* Une page anglaise qui a sa jumelle dans la langue affichée y mène
     (pages piliers : /yacht-management-software → /hu/jachtkezelo-szoftver). */
  if (isEnglishOnly(c) && lang !== 'en') {
    const pair = PILLAR_ROUTE_PAIRS.find((p) => p.en === c)
    const twin = pair ? (lang === 'fr' ? pair.fr : pair.hu) : undefined
    if (twin) return twin + tail
  }
  if (/^\/(fr|hu)(?=\/|$)/.test(c) || isEnglishOnly(c)) return c + tail
  const target: Lang = lang !== 'fr' && hasTranslation(c, lang) ? lang : 'fr'
  return urlFor(c, target) + tail
}

/**
 * La langue d'un chemin, déduite de l'URL seule (bandeau cookies et autres
 * composants montés au-dessus des LangProvider).
 */
export function langFromPathname(pathname: string): Lang {
  return parseUrl(pathname).lang
}
