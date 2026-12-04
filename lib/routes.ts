import type { Lang } from './i18n'

/**
 * LES ROUTES QUI EXISTENT DANS UNE AUTRE LANGUE QUE LE FRANÇAIS.
 *
 * Le même arbre sert l'anglais (`/en`) et le hongrois (`/hu`) : une route
 * traduite l'est dans les deux, c'est la règle posée le 17 septembre 2026.
 *
 * Source unique de vérité, lue par trois endroits qui divergeaient :
 *   · `app/sitemap.ts`, pour déclarer les URL anglaises ;
 *   · `mirrorPath()` dans le LangProvider, pour le drapeau de la nav ;
 *   · `localizedHref()` ci-dessous, pour tous les liens internes.
 *
 * Ce qui n'est PAS là est volontairement resté français : les sept pages de
 * villes, `prix-logiciel-sur-mesure`, `crm-sur-mesure`, les pages sectorielles
 * et les playbooks existent pour se placer sur des requêtes françaises. Une
 * version anglaise sous un slug français ne vise aucune recherche.
 *
 * Le blog est dans le même cas et il a été retiré de l'arbre anglais : trente
 * articles de fond écrits pour des requêtes françaises, sous des slugs
 * français. `/en/blog/*` redirige vers `/blog/*` (voir `next.config.mjs`).
 */
export const TRANSLATED_ROUTES = [
  '/',
  '/methode',
  '/services',
  '/services/audit',
  '/services/formation',
  '/services/ia',
  '/services/logiciel-sur-mesure',
  '/a-propos',
  '/case-studies',
  '/outils',
  '/outils/pret-pour-lia',
  '/tools',
  '/tools/diagnostic-ia',
  '/resources',
  '/reviews',
  '/book',
  '/audit-gratuit',
  '/glossaire',
  '/mentions-legales',
  '/politique-anti-spam',
] as const

/**
 * LES PAGES QUI N'EXISTENT QU'EN ANGLAIS (sans préfixe de langue).
 *
 * Les pages Monténégro (8 novembre 2026) visent des recherches anglaises :
 * Tivat, Kotor, Porto Montenegro. Elles vivent sous /en et n'ont ni version
 * française ni version hongroise. Le drapeau de la nav ramène donc à
 * l'accueil de la langue visée au lieu d'ouvrir une 404.
 */
export const EN_ONLY_ROUTES = [
  '/montenegro', '/montenegro/tivat', '/montenegro/kotor', '/adriatic',
  '/yacht-management-software', '/luxury-concierge-software', '/luxury-villa-management-software', '/luxury-hotel-software',
  '/guides/yacht-charter-apa-tracking', '/guides/owner-statement',
  /* « Ce qu'on construit » (studio, 01/12/2026) : version anglaise. */
  '/app-development', '/platform-development', '/custom-software-development', '/web-design-development',
  /* La 3D (04/12/2026). */
  '/interactive-3d-visualization', '/real-estate-developer-software',
] as const

/**
 * LES PAGES PILIERS (19/11/2026) : une adresse française et une adresse
 * anglaise par métier, chacune écrite pour les recherches de sa langue.
 * Le drapeau de langue passe de l'une à l'autre.
 */
export const PILLAR_ROUTE_PAIRS: { fr: string; en: string }[] = [
  { fr: '/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software' },
  { fr: '/logiciel-conciergerie-de-luxe', en: '/luxury-concierge-software' },
  { fr: '/logiciel-gestion-villas-de-luxe', en: '/luxury-villa-management-software' },
  { fr: '/logiciel-hotel-de-luxe-sur-mesure', en: '/luxury-hotel-software' },
  { fr: '/guides/releve-proprietaire', en: '/guides/owner-statement' },
  /* « Ce qu'on construit » (studio, 01/12/2026). */
  { fr: '/application-web-sur-mesure', en: '/app-development' },
  { fr: '/plateforme-sur-mesure', en: '/platform-development' },
  { fr: '/logiciel-gestion-sur-mesure', en: '/custom-software-development' },
  { fr: '/creation-site-internet-sur-mesure', en: '/web-design-development' },
  /* La 3D (04/12/2026) : le service et le secteur promoteurs. */
  { fr: '/visualisation-3d-interactive', en: '/interactive-3d-visualization' },
  { fr: '/logiciel-promoteur-immobilier', en: '/real-estate-developer-software' },
]

const EN_ONLY_SET = new Set<string>(EN_ONLY_ROUTES)

/** Une page n'existe-t-elle qu'en anglais ? Chemin sans préfixe de langue. */
export function isEnglishOnly(path: string): boolean {
  const clean = path.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/'
  return EN_ONLY_SET.has(clean)
}

/** Les routes dynamiques traduites, testées par préfixe. */
const EN_DYNAMIC_PREFIXES = ['/case-studies/'] as const

/** Rétrocompat : l'ancien nom, le temps que plus rien ne l'utilise. */
export const EN_ROUTES = TRANSLATED_ROUTES

const TRANSLATED_SET = new Set<string>(TRANSLATED_ROUTES)

/** Un chemin français a-t-il un équivalent traduit ? */
export function hasTranslation(path: string): boolean {
  const clean = path.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/'
  if (TRANSLATED_SET.has(clean)) return true
  return EN_DYNAMIC_PREFIXES.some((p) => clean.startsWith(p) && clean.length > p.length)
}

/** Alias historique. */
export const hasEnglishVersion = hasTranslation

/**
 * Le href à poser dans un lien interne, selon la langue affichée.
 *
 * En français, rien ne bouge. Sinon le chemin est préfixé par la langue s'il
 * existe traduit, et laissé tel quel autrement : mieux vaut envoyer un
 * visiteur sur une page française qui existe que sur un /hu/… en 404.
 *
 * Les ancres sont conservées : `/#rendez-vous` devient `/hu#rendez-vous`.
 */
export function localizedHref(path: string, lang: Lang): string {
  if (lang === 'fr') return path
  if (!path.startsWith('/')) return path // externe, mailto, tel

  const hashAt = path.indexOf('#')
  const base = hashAt === -1 ? path : path.slice(0, hashAt)
  const hash = hashAt === -1 ? '' : path.slice(hashAt)

  if (!hasTranslation(base || '/')) return path

  const trimmed = base.replace(/\/+$/, '')
  return (trimmed === '' ? `/${lang}` : `/${lang}${trimmed}`) + hash
}



/**
 * La langue d'un chemin, déduite de l'URL seule.
 *
 * Pour les composants montés dans le layout racine, donc au-dessus de tous les
 * `LangProvider` : le bandeau cookies, par exemple, restait en français sur
 * `/en` et `/hu` parce qu'il n'avait aucun moyen de lire le contexte.
 */
export function langFromPathname(pathname: string): Lang {
  const clean = pathname.split('#')[0].split('?')[0]
  if (/^\/en(?=\/|$)/.test(clean)) return 'en'
  if (/^\/hu(?=\/|$)/.test(clean)) return 'hu'
  return 'fr'
}
