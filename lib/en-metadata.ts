import type { Metadata } from 'next'
import type { Lang } from './i18n'
import { SITE_URL } from './constants'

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

/**
 * La canonique et les trois hreflang d'une route traduite, seuls.
 * Pour les layouts français qui gardent leurs propres titre, mots-clés et
 * Open Graph : un hreflang n'est pris en compte par Google que s'il est
 * réciproque, donc la page française doit déclarer /en et /hu comme celles-ci
 * la déclarent (19/11/2026, 16 pages françaises ne le faisaient pas).
 */
export function localeAlternates(lang: Lang, path: string): NonNullable<Metadata['alternates']> {
  const fr = `${SITE_URL}${path}`
  return {
    canonical: lang === 'fr' ? fr : `${SITE_URL}/${lang}${path}`,
    languages: {
      'fr-FR': fr,
      en: `${SITE_URL}/en${path}`,
      hu: `${SITE_URL}/hu${path}`,
      /* Anglophone d'abord (Nathan, 01/12/2026) : hors français et hongrois,
         Google montre la version anglaise. */
      'x-default': `${SITE_URL}/en${path}`,
    },
  }
}

export function localeMetadata({
  lang,
  path,
  title,
  description,
  keywords,
  robots,
}: {
  lang: Lang
  /** Le chemin français, sans préfixe de langue. Par exemple '/services/audit'. */
  path: string
  title: string
  description: string
  keywords?: string[]
  robots?: Metadata['robots']
}): Metadata {
  const fr = `${SITE_URL}${path}`
  const url = lang === 'fr' ? fr : `${SITE_URL}/${lang}${path}`

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: url,
      languages: {
        'fr-FR': fr,
        en: `${SITE_URL}/en${path}`,
        hu: `${SITE_URL}/hu${path}`,
        /* Anglophone d'abord (01/12/2026). */
        'x-default': `${SITE_URL}/en${path}`,
      },
    },
    /* L'image est reprise explicitement : Next remplace l'objet `openGraph`
       du parent au lieu de le fusionner, donc sans cette ligne la page perd
       l'image de partage du layout racine et LinkedIn affiche une carte nue. */
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: OG_LOCALE[lang],
      images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
    },
  }
}

/** Ancien nom, conservé le temps que les layouts anglais soient migrés. */
export function enMetadata(args: { path: string; title: string; description: string; keywords?: string[]; robots?: Metadata['robots'] }): Metadata {
  return localeMetadata({ ...args, lang: 'en' })
}
