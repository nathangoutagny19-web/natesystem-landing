import type { Metadata } from 'next'
import { localeMetadata } from '@/lib/en-metadata'

/* Page vue après une réservation : pas d'indexation, pas de sitemap. */
export const metadata: Metadata = localeMetadata({
  lang: 'hu',
  path: '/rdv-confirme',
  title: 'A hívása visszaigazolva | NateSystem',
  description: 'Hogyan zajlik majd a hívásunk, és az egyetlen, amit elő kell készítenie.',
  robots: { index: false, follow: false },
})

export default function HuRdvConfirmeLayout({ children }: { children: React.ReactNode }) {
  return children
}
