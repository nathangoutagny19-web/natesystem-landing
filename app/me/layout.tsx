import type { Metadata } from 'next'
import '../globals.css'
import RootShell from '@/components/layout/RootShell'
import { BASE_METADATA } from '@/lib/root-metadata'

/**
 * LA PAGE EN MONTÉNÉGRIN (1er décembre 2026).
 *
 * Nathan : « pour le monténégrin, tente un truc et je m'occupe du reste ».
 * Texte rédigé par Claude, À FAIRE RELIRE par une personne dont c'est la
 * langue avant d'y renvoyer des prospects. Le HTML annonce sr-Latn-ME ; le
 * menu et le pied de page restent en anglais (lang="en" pour l'interface),
 * le site n'ayant pas de quatrième langue complète.
 */
export const metadata: Metadata = { ...BASE_METADATA }

export default function MeLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="en" htmlLang="sr-Latn-ME">
      {children}
    </RootShell>
  )
}
