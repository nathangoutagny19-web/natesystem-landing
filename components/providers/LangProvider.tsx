'use client'

import { createContext, useContext, useCallback } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { translations, type TranslationKey, type Lang } from '@/lib/i18n'
import { hasTranslation, isEnglishOnly, LOCAL_ROUTE_PAIRS, NICHE_ROUTE_PAIRS, parseUrl, PILLAR_ROUTE_PAIRS, urlFor } from '@/lib/routes'

export type { Lang }

export const DEFAULT_LANG: Lang = 'fr'

/**
 * LA LANGUE EST DANS L'URL, ET NULLE PART AILLEURS.
 *
 * ═══ CE QUI EXISTAIT AVANT, ET POURQUOI ÇA A ÉTÉ REMPLACÉ ═══
 *
 * La langue vivait dans `localStorage` sous `ns_lang`, choisie par le drapeau
 * de la nav. Un seul et même URL servait les deux langues. Le commentaire de
 * l'ancienne version disait déjà où ça menait :
 *
 *   « Effet accepté : la version EN est invisible en recherche. NE PAS
 *     "réparer" la détection ici : le correctif propre est des routes
 *     localisées avec hreflang valide. »
 *
 * C'était juste. 1 548 lignes de traduction anglaise étaient écrites, et
 * aucune n'était indexable : sans URL distincte, Google n'a rien à référencer,
 * personne ne peut partager la version anglaise, et le site déclarait un
 * `og:locale:alternate` en_US pour une page qui n'avait pas d'adresse.
 *
 * ═══ CE QUI LE REMPLACE ═══
 *
 * Le français reste sur `/`, sans préfixe : c'est là que vivent l'ancienneté
 * du domaine, les huit pages de villes et les articles. Aucune URL existante
 * ne bouge. L'anglais arrive sur `/en/`.
 *
 * Le provider ne devine plus rien. Il reçoit sa langue de la route, via
 * `initialLang`, et le drapeau de la nav ne bascule plus un état : il navigue
 * vers l'URL miroir. La langue affichée et la langue de l'adresse ne peuvent
 * donc plus diverger, ce qui était le vrai défaut de l'ancienne version.
 */

interface LangContextValue {
  lang: Lang
  /** Navigue vers l'URL miroir. Ne change pas d'état : change de page. */
  setLang: (l: Lang) => void
  t: (key: TranslationKey) => string
  /** Le chemin équivalent dans l'autre langue, pour les liens et le hreflang. */
  otherLangHref: string
}

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (key) => key,
  otherLangHref: '/',
})

export function useLang() {
  return useContext(LangContext)
}

/**
 * Le chemin équivalent dans l'autre langue.
 * `/services/` ↔ `/en/services/`, `/` ↔ `/en`.
 */
export function mirrorPath(pathname: string, target: Lang): string {
  /* Migration du 07/12/2026 : anglais à la racine, français sous /fr/, hongrois
     sous /hu/. Les paires à slugs différents (pages piliers, guides, lexique)
     passent de l'une à l'autre ; une page absente dans la langue visée ramène
     à l'accueil de cette langue, qui existe toujours. */
  const here = (pathname.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/')
  /* Les pages de niche (08/12/2026) et la page Tivat (13/12/2026) se relient
     de la même façon ; elles n'existent pas en hongrois, le drapeau HU ramène
     à l'accueil hongrois. Les pages piliers ont leur version hongroise depuis
     le 16/12/2026. */
  const pairs: { fr: string; en: string; hu?: string }[] = [...PILLAR_ROUTE_PAIRS, ...NICHE_ROUTE_PAIRS, ...LOCAL_ROUTE_PAIRS]
  const pair = pairs.find((p) => p.fr === here || p.en === here || p.hu === here)
  if (pair) return target === 'fr' ? `${pair.fr}/` : target === 'en' ? `${pair.en}/` : pair.hu ? `${pair.hu}/` : '/hu/'
  if (isEnglishOnly(here)) return target === 'en' ? `${here}/` : target === 'fr' ? '/fr/' : '/hu/'
  const { path } = parseUrl(here)
  if (!hasTranslation(path, target)) return target === 'en' ? '/' : `/${target}/`
  const url = urlFor(path, target)
  return url === '/' ? '/' : `${url}/`
}

export function LangProvider({
  children,
  initialLang = DEFAULT_LANG,
}: {
  children: React.ReactNode
  initialLang?: Lang
}) {
  const pathname = usePathname()
  const router = useRouter()

  const lang = initialLang

  const setLang = useCallback(
    (l: Lang) => {
      if (l === lang) return
      router.push(mirrorPath(pathname || '/', l))
    },
    [lang, pathname, router]
  )

  const t = useCallback(
    (key: TranslationKey): string =>
      translations[key]?.[lang] ?? translations[key]?.[DEFAULT_LANG] ?? key,
    [lang]
  )

  /* Avec trois langues, « l'autre langue » n'a plus de sens : on garde le lien
     vers l'anglais quand on est en français, et vers le français sinon. Le
     drapeau de la nav, lui, propose les trois. */
  const otherLangHref = mirrorPath(pathname || '/', lang === 'fr' ? 'en' : 'fr')

  return (
    <LangContext.Provider value={{ lang, setLang, t, otherLangHref }}>
      {children}
    </LangContext.Provider>
  )
}
