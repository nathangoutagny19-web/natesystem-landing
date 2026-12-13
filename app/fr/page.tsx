import type { Metadata } from 'next'
import Nav from '@/components/layout/Nav'
import MobileCta from '@/components/layout/MobileCta'
import HeroNight from '@/components/home/HeroNight'
import PainsAnswers from '@/components/home/PainsAnswers'
import Destination from '@/components/home/Destination'
import ServiceCards from '@/components/home/ServiceCards'
import { SectorsSplit } from '@/components/home/HomeSplits'
import WorkTiles from '@/components/home/WorkTiles'
import WorkShowcase from '@/components/home/WorkShowcase'
import ClientReviews from '@/components/home/ClientReviews'
import Fondateur from '@/components/home/Fondateur'
import FaqNight from '@/components/home/FaqNight'
import { AuditBand } from '@/components/home/AuditFinal'
import CtaFinal from '@/components/home/CtaFinal'
import Footer from '@/components/layout/Footer'
import { SITE_URL } from '@/lib/constants'
import { localeAlternates } from '@/lib/en-metadata'

/* La canonique et les hreflang de l'accueil vivent ici, et plus dans le
   layout racine qui les faisait hériter à toutes les pages (19/11/2026).
   Titre et description restent ceux du layout racine. */
export const metadata: Metadata = {
  alternates: localeAlternates('fr', '/'),
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/fr/`,
    siteName: 'NateSystem',
    locale: 'fr_FR',
    title: 'Studio de développement sur mesure à Tivat | NateSystem',
    description:
      'Votre façon de servir vos clients est unique. Votre logiciel devrait l’être aussi. Studio de développement sur mesure à Tivat, Monténégro.',
    images: [{ url: '/og-image-2026-12.png', width: 1200, height: 630, alt: 'NateSystem' }],
  },
}

/**
 * ACCUEIL, REFONTE DU 14 NOVEMBRE 2026. Nathan : « refais tout, inspire-toi
 * de Gourmet (structure, cohérence, design), avec la charte NateSystem, et
 * uniques, pas un plagiat ».
 *
 * Le rythme : sections nuit et claires en alternance, grande serif droite
 * avec un passage en italique rouge, deux colonnes séparées par des filets.
 * Ce qui est à nous : la carte depuis Tivat et la vidéo dans le hero, les
 * dessins au trait des secteurs, les vraies photos, les citations qui
 * défilent, la bande rouge de l'audit et l'agenda.
 *
 * 13/12/2026 : après le hero, la page répond à ce qu'on entend en appel.
 * Les douleurs et ce que l'outil fait en face (PainsAnswers), puis où l'on
 * en est après (Destination), les preuves, le fondateur, et une FAQ faite
 * des vraies objections. Quittent l'accueil : le constat, la bande noire de
 * positionnement et les quatre services en deux colonnes, remplacés par
 * la grille « Ce que nous construisons » (ServiceCards). Les composants
 * restent dans le dépôt.
 */
export default function Home() {
  return (
    <main>
      <Nav tone="dark" />

      {/* 1, nuit : le titre, la vidéo, la carte depuis Tivat */}
      <HeroNight />

      {/* Les logos des clients sont dans le hero depuis le 13/12/2026. */}

      {/* 2, nuit : ce que nous construisons, en cartes, juste sous la vidéo
          (Nathan, 13/12/2026 au soir : « services remonte-le ici »). */}
      <ServiceCards />

      {/* 2 ter, travaux récents en grandes cartes façon kargul.studio, entre
          les services et les réalisations (Nathan, 13/12/2026 au soir) : une
          facette par carte, vrais sites clients nommés et démos signalées */}
      <WorkShowcase />

      {/* 2 bis, les réalisations juste après les services (Nathan, 13/12/2026
          au soir : « remonte-le après services »), puis les avis */}
      <WorkTiles variant="home" />
      {/* Les avis un par un avec des flèches, petite photo encadrée, façon
          kargul.studio sans tout copier (Nathan, 13/12/2026) */}
      <ClientReviews />

      {/* 3, ce qu'on entend au premier appel, et ce que l'outil fait en face */}
      <PainsAnswers />

      {/* 3 bis, nuit : où vous en êtes après */}
      <Destination />

      {/* 4, les quatre secteurs, photo des Chartreux */}
      <SectorsSplit />

      {/* 6, le fondateur */}
      <div style={{ paddingTop: 'clamp(112px, 14vw, 176px)', paddingBottom: 'clamp(96px, 12vw, 150px)' }}>
        <Fondateur />
      </div>

      {/* 7, nuit : les questions qu'on nous pose en appel */}
      <FaqNight />

      {/* 8, l'audit, puis l'agenda (c'est là que mènent tous les
          boutons « Recevoir votre audit gratuit » du site) */}
      <AuditBand />
      <CtaFinal />

      <Footer />
      <MobileCta />
    </main>
  )
}
