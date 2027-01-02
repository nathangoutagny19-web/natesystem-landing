/* eslint-disable @next/next/no-head-element --
   Ce fichier est le <html> des layouts racines de l'App Router, pas un
   _document du Pages Router : ces deux règles ne s'y appliquent pas. */
import { Inter, Public_Sans } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import StyledJsxRegistry from '@/components/providers/StyledJsxRegistry'
import { LangProvider } from '@/components/providers/LangProvider'
import WhatsAppFloat from '@/components/layout/WhatsAppFloat'
import CookieConsent from '@/components/site/CookieConsent'
import DoorMemory from '@/components/providers/DoorMemory'
import { Analytics } from '@vercel/analytics/next'
import type { Lang } from '@/lib/i18n'
import { COMPANY, FOUNDER_PROFILES, GOOGLE_BUSINESS_MAPS, GOOGLE_BUSINESS_PROFILES, PHONE } from '@/lib/constants'
import { absoluteUrl } from '@/lib/routes'

/**
 * LE SOCLE COMMUN DES TROIS LAYOUTS RACINES (19/11/2026).
 *
 * Le site a trois layouts racines, un par langue : `app/fr/layout.tsx`,
 * `app/en/layout.tsx`, `app/hu/layout.tsx`. C'est la seule façon, en
 * Next 14, de servir `<html lang="en">` dès le HTML sous /en : le layout
 * racine est statique et ne connaît pas l'URL. Avant, toutes les pages
 * partaient en `lang="fr"` et un script corrigeait après coup, ce que Bing
 * (donc ChatGPT) ne voit pas forcément.
 *
 * Tout ce qui était dans l'ancien layout racine vit ici, une seule fois.
 * Changer une ligne ici la change dans les trois langues.
 */

/* Les polices de la charte (13/12/2026) : Public Sans pour les titres, Inter
   pour le texte, toutes deux en Light (300) dans la charte. Ce sont des
   polices variables : un seul fichier par alphabet couvre toutes les graisses
   utilisées (300 à 600). Hébergées sur le site par next/font, préchargées, et
   la police de secours calée sur leurs dimensions (pas de saut de page à leur
   arrivée, CLS mesuré à 0,35 avant next/font le 19/11/2026). Plus d'italique :
   la charte n'en a pas.

   `subsets` ne règle que le préchargement : le latin seul. Le latin étendu
   (les ő et ű du hongrois) reste déclaré et ne se charge que sur les pages qui
   en ont besoin. Précharger les deux pesait 178 Ko au lieu de 75 et retardait
   d'une demi-seconde l'image du haut de /work/ sur mobile (13/12/2026). */
const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-public',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const ORG_TEXT = {
  fr: {
    /* Studio de développement sur mesure à Tivat (décision de Nathan, 01/12/2026). */
    description:
      'NateSystem est un studio de développement sur mesure basé à Tivat, au Monténégro : applications, plateformes, logiciels métier et sites web. Spécialisé dans les maisons qui offrent une expérience unique à leurs clients, notamment le yachting, la conciergerie de luxe, la gestion de propriétés et l’hôtellerie. Le client possède 100 % du code et des données.',
    jobTitle: 'Fondateur · Ingénieur logiciel',
    slogan: 'Votre façon de servir vos clients est unique. Votre logiciel devrait l’être aussi.',
  },
  en: {
    description:
      'NateSystem is a custom software development studio based in Tivat, Montenegro: apps, platforms, business software and websites. It specialises in businesses that give their clients a unique experience, including yachting, luxury concierge services, property management and hospitality. The client owns 100% of the code and data.',
    jobTitle: 'Founder · Software engineer',
    slogan: 'The way you serve your clients is unique. Your software should be too.',
  },
  hu: {
    description:
      'A NateSystem egyedi fejlesztőstúdió Tivatban, Montenegróban: alkalmazások, platformok, üzleti szoftverek és weboldalak. Azokra a vállalkozásokra szakosodott, amelyek egyedi élményt nyújtanak az ügyfeleiknek, különösen a jachtozásban, a luxus concierge-szolgáltatásokban, az ingatlankezelésben és a vendéglátásban. A kód és az adatok 100%-ban az ügyfélé.',
    jobTitle: 'Alapító · Szoftvermérnök',
    slogan: 'Az Ön vendégfogadása egyedi. A szoftvere is legyen az.',
  },
} as const

/* Ce que l'organisation sait faire, dans la langue de la page : le JSON-LD
   suit la langue, comme le reste (16/12/2026, « tout en hongrois quand on est
   en hongrois, pareil en anglais et en français »). */
const KNOWS_ABOUT: Record<Lang, string[]> = {
  fr: [
    'Studio de développement sur mesure',
    'Logiciel sur mesure',
    'Développement d’applications',
    'Création de sites internet',
    'Logiciel de gestion de yachts et de charter',
    'Logiciel pour conciergerie de luxe',
    'Logiciel pour travel designers',
    'Gestion de propriétés de luxe : villas, chalets, domaines',
    'Logiciel pour hôtels de luxe',
    'Hospitalité de luxe',
  ],
  en: [
    'Custom software development',
    'Bespoke software',
    'App development',
    'Web design and development',
    'Yacht management software',
    'Yacht charter software',
    'Luxury concierge software',
    'Software for travel designers',
    'Luxury villa management software',
    'Luxury hotel software',
    'Luxury hospitality',
  ],
  hu: [
    'Egyedi szoftverfejlesztés',
    'Alkalmazásfejlesztés',
    'Weboldal-készítés',
    'Jachtkezelő és jachtcharter-szoftver',
    'Luxus concierge-szoftver',
    'Szoftver utazástervezőknek',
    'Luxusvilla- és ingatlankezelő szoftver',
    'Luxusszálloda-szoftver',
    'Luxus vendéglátás',
  ],
}

const REGION: Record<Lang, string> = { fr: 'Baie de Kotor', en: 'Bay of Kotor', hu: 'Kotori-öböl' }

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const text = ORG_TEXT[lang]

  return (
    <html lang={lang} className={`${publicSans.variable} ${inter.variable} light`} suppressHydrationWarning>
      <head>
        {/* Organization + LocalBusiness schema (JSON-LD), invisible to users,
            powers Google rich results and AI citability (ChatGPT / Perplexity /
            AI Overviews). Knowledge-graph anchor for the whole site. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              '@id': 'https://www.natesystem.com/#organization',
              name: 'NateSystem',
              alternateName: 'Nate System',
              url: 'https://www.natesystem.com',
              email: 'nathan@natesystem.com',
              telephone: PHONE,
              /* La fiche Google : même nom, même numéro, même site. */
              sameAs: GOOGLE_BUSINESS_PROFILES,
              hasMap: GOOGLE_BUSINESS_MAPS,
              logo: 'https://www.natesystem.com/logo.png',
              image: 'https://www.natesystem.com/logo.png',
              description: text.description,
              /* Même @id que la Person de la page À propos et que l'auteur des
                 articles et des guides : une seule personne pour Google. */
              founder: {
                '@type': 'Person',
                '@id': 'https://www.natesystem.com/a-propos#nathan',
                name: 'Nathan Goutagny',
                jobTitle: text.jobTitle,
                url: absoluteUrl('/a-propos', lang),
                sameAs: FOUNDER_PROFILES,
              },
              /* Les pays de la carte de la page À propos (Nathan, 14/11/2026). */
              /* La société (registre CRPS du Monténégro, 02/01/2027). */
              legalName: COMPANY.legalName,
              taxID: COMPANY.pib,
              areaServed: ['FR', 'CH', 'HU', 'ME', 'ES', 'US', 'AE'],
              /* La base : Tivat (19/11/2026, « je vais settle down à Tivat »).
                 Ville seulement, aucune adresse de rue inventée. */
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Tivat',
                addressRegion: REGION[lang],
                addressCountry: 'ME',
              },
              knowsAbout: KNOWS_ABOUT[lang],
              slogan: text.slogan,
            }),
          }}
        />
        {/* Le site ouvre TOUJOURS en clair. Decision de Nathan, 8 septembre 2026.
            Le theme n'est plus persiste : ce script efface la preference laissee
            par l'ancienne version, sinon un visiteur qui avait bascule en sombre
            une fois rouvrait en sombre pour toujours. Depuis la charte du
            13/12/2026, il n'y a plus de bouton clair/sombre : la charte fixe
            elle-même ses sections sombres et ses sections claires. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;d.classList.add('light');d.classList.remove('dark');localStorage.removeItem('ns-theme')}catch(e){}})()`,
          }}
        />
        {/* Cookie consent & all analytics/tracking (GA4, Clarity, Leadsy/Instantly)
            are handled by the self-hosted <CookieConsent /> component, which
            only injects those scripts AFTER the visitor clicks "Accepter". */}
      </head>
      <body>
        <StyledJsxRegistry>
        <ThemeProvider>
          <LangProvider initialLang={lang}>
            {/* La grille de fond et la lueur qui suivait la souris sont retirées
                le 9 novembre 2026 (Nathan : « ça fait site tech »). */}
            <div className="noise" aria-hidden="true" />
            <div className="content">{children}</div>
            <WhatsAppFloat />
            <CookieConsent />
            <DoorMemory />
          </LangProvider>
        </ThemeProvider>
        </StyledJsxRegistry>
        <Analytics />
      </body>
    </html>
  )
}
