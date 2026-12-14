import type { Metadata } from 'next'
import type { Lang } from './i18n'
import { SITE_URL } from './constants'
import { hasTranslation, urlFor } from './routes'

/**
 * LES MÉTADONNÉES DES ROUTES TRADUITES.
 *
 * Sans layout propre, une route sous `/en` ou `/hu` hérite du layout de sa
 * langue : le titre de l'accueil et une canonique vers `/en`. Vingt pages
 * déclarées au sitemap se canonicalisaient donc vers la même adresse, ce qui
 * revient à demander à Google de n'en indexer qu'une.
 *
 * Ce helper pose la canonique, les trois hreflang et l'Open Graph de la même
 * façon partout, pour que chaque `app/<lang>/<route>/layout.tsx` tienne en dix
 * lignes et ne puisse pas diverger des autres.
 */

const OG_LOCALE: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US', hu: 'hu_HU' }

/** Une image de partage (og:image). */
export type ShareImage = { url: string; width: number; height: number; alt: string }

/** L'image de partage par défaut, celle du layout racine. */
export const DEFAULT_SHARE_IMAGE: ShareImage = { url: '/og-image-2026-12.png', width: 1200, height: 630, alt: 'NateSystem' }

/** L'adresse absolue, avec la barre finale du site (trailingSlash). */
const abs = (p: string) => `${SITE_URL}${p === '/' ? '/' : `${p}/`}`

/**
 * La canonique et les hreflang d'une page, à partir de son chemin logique
 * (slug français). Seules les langues où la page existe sont déclarées : un
 * hreflang vers une page absente, ou redirigée, est ignoré par Google
 * (migration du 07/12/2026 : anglais à la racine, français sous /fr/).
 */
export function localeAlternates(lang: Lang, path: string): NonNullable<Metadata['alternates']> {
  const canonical = abs(urlFor(path, lang))
  /* Seulement les langues où la page existe : depuis le 07/12/2026, certaines
     pages hongroises (glossaire, ressources) n'ont plus de sœur française, et
     un hreflang vers une redirection est ignoré par Google. */
  const languages: Record<string, string> = {}
  /* « fr » sans région : tous les francophones, pas seulement la France (13/12/2026). */
  if (hasTranslation(path, 'fr')) languages.fr = abs(urlFor(path, 'fr'))
  if (hasTranslation(path, 'en')) languages.en = abs(urlFor(path, 'en'))
  if (hasTranslation(path, 'hu')) languages.hu = abs(urlFor(path, 'hu'))
  if (Object.keys(languages).length < 2) return { canonical }
  /* x-default : l'anglais quand il existe (Nathan, 01/12/2026 : anglophone d'abord). */
  languages['x-default'] = languages.en ?? languages.fr ?? canonical
  return { canonical, languages }
}

export function localeMetadata({
  lang,
  path,
  title,
  description,
  keywords,
  robots,
  image = DEFAULT_SHARE_IMAGE,
}: {
  lang: Lang
  path: string
  title: string
  description: string
  keywords?: string[]
  robots?: Metadata['robots']
  /** Une image de partage propre à la page, sinon celle du site. */
  image?: ShareImage
}): Metadata {
  const alternates = localeAlternates(lang, path)
  const url = alternates.canonical as string
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates,
    /* L'image de partage : un openGraph de page remplace celui du layout
       racine au lieu de le fusionner, donc sans cette ligne la page perd
       l'image de partage et LinkedIn affiche une carte nue. */
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: OG_LOCALE[lang],
      images: [image],
    },
  }
}

export function enMetadata(args: {
  path: string
  title: string
  description: string
  keywords?: string[]
  robots?: Metadata['robots']
  image?: ShareImage
}): Metadata {
  return localeMetadata({ ...args, lang: 'en' })
}
