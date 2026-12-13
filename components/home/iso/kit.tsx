import { useId } from 'react'

/**
 * LES ILLUSTRATIONS ISOMÉTRIQUES DES CARTES SERVICES (13/12/2026, sur la
 * référence kargul.studio choisie par Nathan : « détaillé, précis »).
 *
 * Tout est calculé, rien n'est dessiné à l'œil : un point du monde (x, y, z)
 * se projette en isométrie vraie (30°), et chaque écran est dessiné à plat
 * puis posé sur son plan par une matrice. Les traits gardent 1 px quel que
 * soit le plan (vector-effect). Les couches portent une classe iso-l1…l3 :
 * au survol de la carte, elles s'écartent (CSS dans ServiceCards).
 *
 * Données de démonstration uniquement : aucun client réel, aucun chiffre.
 */

export type P = [number, number]
export type V3 = [number, number, number]
export const C = 0.8660254
export const S = 0.5

export const iso = (x: number, y: number, z: number): P => [(x - y) * C, (x + y) * S - z]
export const pts = (list: P[]) => list.map(([a, b]) => `${a.toFixed(2)},${b.toFixed(2)}`).join(' ')
/** Plan horizontal : u suit x, v suit y. */
export const floorM = (x: number, y: number, z: number) => {
  const [e, f] = iso(x, y, z)
  return `matrix(${C} ${S} ${-C} ${S} ${e.toFixed(2)} ${f.toFixed(2)})`
}
/** Face avant gauche (y constant) : u suit x, v descend. */
export const wallXM = (x: number, y: number, zTop: number) => {
  const [e, f] = iso(x, y, zTop)
  return `matrix(${C} ${S} 0 1 ${e.toFixed(2)} ${f.toFixed(2)})`
}
/** Face avant droite (x constant) : u remonte le long de y, v descend. */
export const wallYM = (x: number, y: number, zTop: number) => {
  const [e, f] = iso(x, y, zTop)
  return `matrix(${C} ${-S} 0 1 ${e.toFixed(2)} ${f.toFixed(2)})`
}

/* La palette de la charte, en traits et en aplats. */
export const LINE = 'rgba(219,234,229,0.62)'
export const LINE_SOFT = 'rgba(219,234,229,0.26)'
export const LINE_FAINT = 'rgba(219,234,229,0.12)'
export const TOP = '#111D22'
export const LEFT = '#0A1215'
export const RIGHT = '#0E181C'
export const WHITE = '#F6F7F7'
export const MINT = '#DBEAE5'
export const STEEL = '#8DA9AD'
export const SLATE = '#3D616D'

type BoxProps = {
  x: number; y: number; z: number; w: number; d: number; h: number
  top?: string; left?: string; right?: string; stroke?: string; dash?: boolean
  children?: React.ReactNode
}

/** Une boîte vue de face-gauche, face-droite et dessus ; le contenu se pose sur le dessus. */
export function Box({ x, y, z, w, d, h, top = TOP, left = LEFT, right = RIGHT, stroke = LINE, dash, children }: BoxProps) {
  const zt = z + h
  const sd = dash ? '3 3' : undefined
  return (
    <g>
      {h > 0 && (
        <>
          <polygon points={pts([iso(x, y + d, zt), iso(x + w, y + d, zt), iso(x + w, y + d, z), iso(x, y + d, z)])} fill={left} stroke={stroke} strokeDasharray={sd} />
          <polygon points={pts([iso(x + w, y, zt), iso(x + w, y + d, zt), iso(x + w, y + d, z), iso(x + w, y, z)])} fill={right} stroke={stroke} strokeDasharray={sd} />
        </>
      )}
      <polygon points={pts([iso(x, y, zt), iso(x + w, y, zt), iso(x + w, y + d, zt), iso(x, y + d, zt)])} fill={top} stroke={stroke} strokeDasharray={sd} />
      {children && <g transform={floorM(x, y, zt)}>{children}</g>}
    </g>
  )
}

/** Un nœud en losange, posé sur un point du monde. */
export function Node({ at, r = 3.2, fill = WHITE }: { at: [number, number, number]; r?: number; fill?: string }) {
  const [sx, sy] = iso(...at)
  return <polygon points={pts([[sx, sy - r], [sx + r, sy], [sx, sy + r], [sx - r, sy]])} fill={fill} />
}

/** Une ligne de construction en pointillé entre deux points du monde. */
export function Guide({ a, b, color = LINE_SOFT, dash = '2 3' }: { a: [number, number, number]; b: [number, number, number]; color?: string; dash?: string }) {
  const [x1, y1] = iso(...a)
  const [x2, y2] = iso(...b)
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeDasharray={dash} />
}

/** Une polyligne du monde, avec une pointe de flèche au bout. */
export function Path({ list, color = MINT, dash = '3 3', arrow = true }: { list: [number, number, number][]; color?: string; dash?: string; arrow?: boolean }) {
  const p = list.map((q) => iso(...q))
  const [ax, ay] = p[p.length - 1]
  const [bx, by] = p[p.length - 2]
  const ang = Math.atan2(ay - by, ax - bx)
  const head: P[] = [
    [ax, ay],
    [ax - 7 * Math.cos(ang - 0.42), ay - 7 * Math.sin(ang - 0.42)],
    [ax - 7 * Math.cos(ang + 0.42), ay - 7 * Math.sin(ang + 0.42)],
  ]
  return (
    <g>
      <polyline points={pts(p)} fill="none" stroke={color} strokeDasharray={dash} />
      {arrow && <polygon points={pts(head)} fill={color} />}
    </g>
  )
}

/** Petit texte technique, en capitales espacées. */
export function Mono({ x, y, children, size = 6.2, fill = STEEL, anchor }: { x: number; y: number; children: React.ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} className="iso-mono" fontSize={size} fill={fill} textAnchor={anchor}>
      {children}
    </text>
  )
}

/** Barre de texte simulée. */
export function Bar({ x, y, w, h = 3.2, o = 0.5, fill = MINT }: { x: number; y: number; w: number; h?: number; o?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} fill={fill} opacity={o} />
}

/** Les motifs partagés : hachures et trame de points. */
export function Defs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={LINE_SOFT} strokeWidth="1" />
      </pattern>
      <pattern id={`${id}-hatch-strong`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="4" stroke={STEEL} strokeWidth="1" opacity="0.7" />
      </pattern>
      <pattern id={`${id}-dots`} width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.8" fill={LINE_SOFT} />
      </pattern>
      <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>
  )
}

export function useSvgId() {
  return 'iso' + useId().replace(/[^a-zA-Z0-9]/g, '')
}

