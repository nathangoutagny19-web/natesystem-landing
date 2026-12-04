/**
 * LA RÉSIDENCE FICTIVE DE LA DÉMO 3D (4 décembre 2026).
 *
 * « Résidence Vela » n'existe pas : trois bâtiments en bord de mer, 44
 * appartements, statuts et prix inventés pour la démonstration, générés de
 * façon déterministe (même résultat à chaque chargement). Aucun programme,
 * promoteur ou lieu réel. Ne jamais y mettre de vraie donnée.
 */

export type DemoLang = 'fr' | 'en'
export type UnitStatus = 'available' | 'reserved' | 'sold'

export type Unit = {
  id: string
  building: 'A' | 'B' | 'C'
  floor: number
  index: number
  beds: 2 | 3 | 4
  area: number
  terrace: number
  price: number
  status: UnitStatus
  panoramic: boolean
}

export type BuildingSpec = {
  key: 'A' | 'B' | 'C'
  x: number
  z: number
  /** Rotation autour de l'axe vertical, pour faire face à la mer. */
  rot: number
  floors: number
  perFloor: number
}

export const BUILDINGS: BuildingSpec[] = [
  { key: 'A', x: -25, z: -3, rot: 0.22, floors: 4, perFloor: 3 },
  { key: 'B', x: 0, z: -7, rot: 0, floors: 5, perFloor: 4 },
  { key: 'C', x: 25, z: -3, rot: -0.22, floors: 4, perFloor: 3 },
]

/* Les mesures de la maquette, en mètres. */
export const UNIT_W = 7
export const UNIT_H = 3.2
export const DEPTH = 13
export const STEP_BACK = 1.4
export const PODIUM_H = 3.6

/** Un petit hasard reproductible, pour que la démo soit la même à chaque fois. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export const UNITS: Unit[] = BUILDINGS.flatMap((b, bi) => {
  const out: Unit[] = []
  for (let f = 1; f <= b.floors; f++) {
    for (let i = 0; i < b.perFloor; i++) {
      const top = f === b.floors
      const corner = i === 0 || i === b.perFloor - 1
      const beds: 2 | 3 | 4 = top ? 4 : corner ? 3 : 2
      const r = rand(bi * 100 + f * 10 + i)
      const area = beds === 4 ? 168 + Math.round(r * 22) : beds === 3 ? 118 + Math.round(r * 16) : 86 + Math.round(r * 12)
      const terrace = beds === 4 ? 60 + Math.round(r * 25) : 18 + Math.round(r * 16)
      const base = beds === 4 ? 1_150_000 : beds === 3 ? 590_000 : 420_000
      const price = Math.round((base + f * (beds === 2 ? 18_000 : 24_000) + r * 30_000) / 5000) * 5000
      const s = rand(bi * 77 + f * 13 + i * 7 + 3)
      const status: UnitStatus = s < 0.36 ? 'sold' : s < 0.53 ? 'reserved' : 'available'
      out.push({ id: `${b.key}-${f}0${i + 1}`, building: b.key, floor: f, index: i, beds, area, terrace, price, status, panoramic: f >= 3 })
    }
  }
  return out
})

export const STATUS_LABEL: Record<UnitStatus, { fr: string; en: string }> = {
  available: { fr: 'Disponible', en: 'Available' },
  reserved: { fr: 'Réservé', en: 'Reserved' },
  sold: { fr: 'Vendu', en: 'Sold' },
}

export const STATUS_COLOR: Record<UnitStatus, string> = {
  available: '#3f9a6c',
  reserved: '#d29a37',
  sold: '#b9b2a8',
}

export function formatPrice(n: number, lang: DemoLang) {
  return lang === 'fr' ? `${n.toLocaleString('fr-FR').replace(/ /g, ' ')} €` : `€${n.toLocaleString('en-GB')}`
}
