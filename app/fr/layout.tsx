import type { Metadata } from 'next'
import '../globals.css'
import RootShell from '@/components/layout/RootShell'
import { BASE_METADATA } from '@/lib/root-metadata'

/**
 * LE LAYOUT RACINE FRANÇAIS (19/11/2026).
 *
 * Le groupe `(fr)` ne change aucune adresse : il existe pour que le français,
 * l'anglais (`app/en`) et le hongrois (`app/hu`) aient chacun leur layout
 * racine, donc leur propre `<html lang>`. Le socle commun (police, schéma
 * Organization, WhatsApp, cookies, analytics) vit dans RootShell.
 */

export const metadata: Metadata = {
  ...BASE_METADATA,
  /* Title ≤ 60 et description ≤ 155 caractères : au-delà, Google coupe (08/11/2026). */
  title: 'Studio de développement sur mesure à Tivat | NateSystem',
  description:
    'Applications, plateformes, logiciels et sites web codés sur mesure, pour les maisons qui offrent une expérience unique à leurs clients. Le code est à vous.',
  /* Studio de développement sur mesure (décision de Nathan, 01/12/2026). */
  keywords: [
    'studio de développement sur mesure',
    'développement d’application sur mesure',
    'logiciel métier sur mesure',
    'création de site internet sur mesure',
    'développeur Tivat Monténégro',
    'logiciel sur mesure conciergerie de luxe',
    'logiciel de gestion de yachts',
    'NateSystem',
    'Nathan Goutagny',
  ],
  /* PAS de canonique ni de hreflang ici (19/11/2026). Posés à la racine, ils
     étaient hérités par toute page qui n'en déclarait pas : /services et
     /politique-anti-spam disaient à Google « l'original, c'est l'accueil ».
     L'accueil déclare les siens dans app/page.tsx, chaque page les siens. */
  openGraph: {
    type: 'website',
    title: 'Studio de développement sur mesure à Tivat | NateSystem',
    description:
      'Votre façon de servir vos clients est unique. Votre logiciel devrait l’être aussi. Studio de développement sur mesure à Tivat, Monténégro.',
    siteName: 'NateSystem',
    images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
    locale: 'fr_FR',
    alternateLocale: ['en_US', 'hu_HU'],
  },
  /* Seulement le type de carte : sans titre ni description ici, X reprend
     l'og:title, l'og:description et l'og:image de chaque page. Avec, chaque
     page partagée sur X montrait le titre de l'accueil (vu le 08/12/2026). */
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>
}
