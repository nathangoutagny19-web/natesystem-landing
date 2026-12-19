import type { Lang } from '@/lib/i18n'
import { localizedHref } from '@/lib/routes'

/**
 * LA CIBLE DE NATESYSTEM : QUATRE SECTEURS (Nathan, 14 novembre 2026 :
 * « voilà ma cible, que ce soit clair, affiche ça sur mon site »).
 *
 * Source unique pour le menu (« Secteurs »), les tuiles de l'accueil et le
 * détail de la page Services (#secteurs). Remplace les six secteurs du
 * 8 novembre : la sécurité privée et l'événementiel sortent, la conciergerie
 * et le voyage sur mesure ne font plus qu'un, les hôtels de luxe reviennent.
 * La restauration n'y est jamais : règle permanente.
 *
 * `glyph` : le petit dessin du métier (components/home/SectorGlyph.tsx).
 */
export type SectorSlug = 'hotels' | 'conciergerie' | 'proprietes' | 'yachting' | 'promoteurs'

export type SectorInfo = {
  slug: SectorSlug
  glyph: number
  name: Record<Lang, string>
  /** Une ligne, pour la tuile de l'accueil. */
  line: Record<Lang, string>
}

export const SECTOR_LIST: SectorInfo[] = [
  {
    slug: 'hotels',
    glyph: 6,
    name: { fr: 'Hôtels de luxe', en: 'Luxury hotels', hu: 'Luxusszállodák' },
    line: {
      fr: 'Chambres, salles, ménage et équipes sur un seul planning, qui suit chaque changement.',
      en: 'Rooms, function rooms, housekeeping and staff on one planner that follows every change.',
      hu: 'Szobák, termek, takarítás és csapatok egyetlen tervezőn, amely követ minden változást.',
    },
  },
  {
    slug: 'conciergerie',
    glyph: 2,
    name: { fr: 'Conciergerie et travel designers', en: 'Concierge and travel designers', hu: 'Concierge és utazástervezők' },
    line: {
      fr: 'Demandes, devis, itinéraires et partenaires au même endroit, suivis jusqu’à la facture.',
      en: 'Requests, quotes, itineraries and partners in one place, followed through to the invoice.',
      hu: 'Kérések, árajánlatok, útitervek és partnerek egy helyen, a számláig követve.',
    },
  },
  {
    slug: 'proprietes',
    glyph: 1,
    name: { fr: 'Gestion de propriétés', en: 'Property management', hu: 'Ingatlankezelés' },
    line: {
      fr: 'Chaque maison, ses interventions et son propriétaire, suivis.',
      en: 'Every house, its jobs and its owner, kept on track.',
      hu: 'Minden ház, a munkái és a tulajdonosa, nyomon követve.',
    },
  },
  {
    slug: 'yachting',
    glyph: 0,
    name: { fr: 'Yachting et charter', en: 'Yachting and charter', hu: 'Jachtozás és charter' },
    line: {
      fr: 'Devis, dépenses et relevés des propriétaires, bateau par bateau.',
      en: 'Quotes, expenses and owner statements, boat by boat.',
      hu: 'Árajánlatok, kiadások és tulajdonosi kimutatások, hajóról hajóra.',
    },
  },
  /* Cinquième secteur, 4 décembre 2026 (Nathan : apps 3D pour les promoteurs,
     Monténégro d'abord). Contredit « quatre secteurs » du 14/11 : signalé dans
     natesystem-os/brain/decisions/2026-12-04-3d-apps-real-estate-developers.md. */
  {
    slug: 'promoteurs',
    glyph: 12,
    name: { fr: 'Promoteurs immobiliers', en: 'Real estate developers', hu: 'Ingatlanfejlesztők' },
    line: {
      fr: 'Le programme en 3D interactive : on choisit son lot, on voit la vue et ce qui reste.',
      en: 'The development in interactive 3D: pick a unit, see the view and what is left.',
      hu: 'A projekt interaktív 3D-ben: lakásválasztás, kilátás, és ami még szabad.',
    },
  },
]

/** Le lien vers le détail d'un secteur, sur la page Services. */
export const sectorHash = (slug: SectorSlug) => `#secteur-${slug}`

/**
 * LES PAGES PILIERS (stratégie SEO du 19/11/2026) : quand un métier a la
 * sienne, tous les liens « secteur » du site y mènent (menu, pied de page,
 * accueil). Sinon, le détail sur la page Services.
 */
const PILLAR_HREF: Partial<Record<SectorSlug, { fr: string; en: string; hu: string }>> = {
  yachting: { fr: '/fr/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software', hu: '/hu/jachtkezelo-szoftver' },
  conciergerie: { fr: '/fr/logiciel-conciergerie-de-luxe', en: '/luxury-concierge-software', hu: '/hu/luxus-concierge-szoftver' },
  proprietes: { fr: '/fr/logiciel-gestion-villas-de-luxe', en: '/luxury-villa-management-software', hu: '/hu/luxusvilla-kezelo-szoftver' },
  /* hotels : plus de page pilier depuis le 07/12/2026 (hors métier, redirigée). */
  promoteurs: { fr: '/fr/logiciel-promoteur-immobilier', en: '/real-estate-developer-software', hu: '/hu/ingatlanfejlesztoi-szoftver' },
}

/** La page yacht charter (13/12/2026) n'est pas un secteur du menu : le
 *  yachting mène à la gestion de yachts. Le pied de page la montre à part,
 *  sinon seules six pages du site y menaient (lecture Search Console du
 *  19/12/2026 : « yacht charter software », la requête qui monte le plus). */
export const CHARTER_HREF: Record<Lang, string> = { fr: '/fr/logiciel-yacht-charter', en: '/yacht-charter-software', hu: '/hu/jachtcharter-szoftver' }

export function sectorHref(slug: SectorSlug, lang: Lang): string {
  const p = PILLAR_HREF[slug]
  if (p) return p[lang]
  return localizedHref('/services', lang) + sectorHash(slug)
}

/** Événement envoyé par le menu quand on clique un secteur alors qu'on est déjà sur Services. */
export const SECTOR_EVENT = 'ns:sector'
