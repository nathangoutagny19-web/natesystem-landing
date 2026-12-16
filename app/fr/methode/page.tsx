import { makeD } from '@/lib/lang'
import type { Lang } from '@/lib/i18n'
import type { Metadata } from 'next'
import { localeAlternates } from '@/lib/en-metadata'
import { absoluteUrl } from '@/lib/routes'
import MethodeContent from '@/components/methode/MethodeContent'

export const metadata: Metadata = {
  title: 'La méthode : cartographier avant de construire | NateSystem',
  description:
    'Cartographier, réunir, automatiser, former, faire évoluer. On trouve d’abord où se perdent le temps et les clients, puis on construit. Le code est à vous.',
  alternates: localeAlternates('fr', '/methode'),
  openGraph: {
    title: 'La méthode : cartographier avant de construire | NateSystem',
    description: 'Cartographier, réunir, automatiser, former, faire évoluer. On trouve d’abord où se perdent le temps et les clients, puis on construit. Le code est à vous.',
    url: 'https://www.natesystem.com/fr/methode/',
    type: 'website',
    locale: 'fr_FR',
    images: [{ url: '/og-image-2026-12.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
}

/**
 * Le JSON-LD suit la langue : servi depuis /en, il déclarait une WebPage
 * française dont l'@id et le fil d'ariane pointaient vers l'arbre français.
 */
function methodeJsonLd(lang: Lang) {
  const base = 'https://www.natesystem.com'
  const root = absoluteUrl('/', lang)
  const page = absoluteUrl('/methode', lang)
  const d = makeD(lang)
  const name = d('Notre approche', 'Our method', 'A módszerünk')

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${page}#page`,
        name,
        description: d(
          'La méthode NateSystem : on cartographie votre organisation (cartographier, réunir, automatiser, former) avant de construire quoi que ce soit, puis on la fait évoluer avec vous.',
          'The NateSystem method: we map your organisation (map, unify, automate, train) before building anything, then keep it evolving with you.',
          'A NateSystem módszere: mielőtt bármit megépítenénk, feltérképezzük a szervezetét (feltérképezés, egyesítés, automatizálás, betanítás), majd Önnel együtt fejlesztjük tovább.',
        ),
        inLanguage: lang,
        isPartOf: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: d('Accueil', 'Home', 'Főoldal'), item: root },
          { '@type': 'ListItem', position: 2, name, item: page },
        ],
      },
    ],
  }
}

export function MethodeRoute({ lang }: { lang: Lang }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(methodeJsonLd(lang)) }} />
      <MethodeContent />
    </>
  )
}

export default function MethodePage() {
  return <MethodeRoute lang="fr" />
}
