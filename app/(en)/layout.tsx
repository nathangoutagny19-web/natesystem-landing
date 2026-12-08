import type { Metadata } from 'next'
import '../globals.css'
import RootShell from '@/components/layout/RootShell'
import { BASE_METADATA } from '@/lib/root-metadata'

/**
 * LE LAYOUT RACINE ANGLAIS (19/11/2026).
 *
 * C'est un layout racine à part entière, au même niveau que `app/fr` :
 * le serveur sert donc `<html lang="en">` dès le premier octet, sans
 * script de rattrapage. Tout ce qui est rendu sous /en reçoit `lang="en"`
 * par le LangProvider de RootShell, et les pages de /en ré-exportent leur
 * équivalent français au lieu d'en dupliquer le contenu.
 *
 * La canonique et les hreflang de l'accueil /en sont dans `page.tsx` :
 * posés ici, ils étaient hérités par toutes les pages de l'arbre.
 */

export const metadata: Metadata = {
  ...BASE_METADATA,
  title: 'Software & App Development Studio in Tivat | NateSystem',
  description:
    'Apps, platforms, software and websites coded to measure in Tivat, Montenegro, for businesses that give their clients a unique experience. You own the code.',
  /* L'openGraph d'un layout enfant REMPLACE celui du parent, il ne le complète
     pas : sans titre ni url ici, /en partageait le titre français sur X. */
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'NateSystem',
    title: 'Software & App Development Studio in Tivat | NateSystem',
    description: 'The way you serve your clients is unique. Your software should be too. A custom development studio in Tivat, Montenegro.',
    images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
  /* Seulement le type de carte : sans titre ni description ici, X reprend
     l'og:title, l'og:description et l'og:image de chaque page. Avec, chaque
     page partagée sur X montrait le titre de l'accueil (vu le 08/12/2026). */
  twitter: { card: 'summary_large_image' },
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>
}
