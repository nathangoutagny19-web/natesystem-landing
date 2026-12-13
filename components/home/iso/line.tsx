import { iso, pts, floorM, wallYM, type V3 } from './kit'

/**
 * THE LINE STYLE OF THE SERVICE CARDS (13/12/2026, second pass).
 *
 * Nathan, on the first set: « eux ça fait joli et esthétique, moi ça fait
 * robot ». The first drawings were small, dense, covered in micro-labels.
 * This style keeps three or four large objects per card, drawn in white
 * strokes on the card's own colour: faces filled with the card background so
 * they hide what is behind them, sides hatched, a single solid white accent,
 * long faint construction lines running to the card's edges. No text inside
 * a drawing, except one large specimen on the branding card.
 */

/** The card background: faces are filled with it so the drawing reads as line art. */
export const BG = '#162329'
export const INK = '#F6F7F7'
export const EDGE = 'rgba(246,247,247,0.78)'
export const SOFT = 'rgba(246,247,247,0.34)'
export const FAINT = 'rgba(246,247,247,0.09)'
export const STEEL = '#8DA9AD'
export const SLATE = '#3D616D'

export function LineDefs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}-h`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(60)">
        <rect width="3" height="3" fill={BG} />
        <line x1="0.5" y1="0" x2="0.5" y2="3" stroke="rgba(246,247,247,0.42)" strokeWidth="0.7" />
      </pattern>
      <pattern id={`${id}-hd`} width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-60)">
        <rect width="2.2" height="2.2" fill={BG} />
        <line x1="0.5" y1="0" x2="0.5" y2="2.2" stroke="rgba(246,247,247,0.3)" strokeWidth="0.7" />
      </pattern>
      <pattern id={`${id}-dot`} width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.55" fill="rgba(246,247,247,0.5)" />
      </pattern>
    </defs>
  )
}

const F = (list: V3[]) => pts(list.map((q) => iso(...q)))

type SlabProps = {
  id: string
  x: number; y: number; z: number; w: number; d: number; h: number
  top?: string
  /** Fill of the front-right face (x + w). Hatched by default. */
  right?: string
  cls?: string
  /** Drawn on the top face, in its own plane: u along x, v along y. */
  children?: React.ReactNode
  /** Drawn on the front-right face, standing: u runs from y + d to y, v runs down from the top. */
  face?: React.ReactNode
}

/** A block seen from above: top in the card colour, sides hatched, white edges. */
export function Slab({ id, x, y, z, w, d, h, top = BG, right, cls, children, face }: SlabProps) {
  const zt = z + h
  return (
    <g className={cls}>
      {h > 0 && (
        <>
          <polygon points={F([[x, y + d, zt], [x + w, y + d, zt], [x + w, y + d, z], [x, y + d, z]])} fill={`url(#${id}-h)`} stroke={EDGE} strokeLinejoin="round" />
          <polygon points={F([[x + w, y, zt], [x + w, y + d, zt], [x + w, y + d, z], [x + w, y, z]])} fill={right ?? `url(#${id}-hd)`} stroke={EDGE} strokeLinejoin="round" />
        </>
      )}
      <polygon points={F([[x, y, zt], [x + w, y, zt], [x + w, y + d, zt], [x, y + d, zt]])} fill={top} stroke={EDGE} strokeLinejoin="round" />
      {children && <g transform={floorM(x, y, zt)}>{children}</g>}
      {face && <g transform={wallYM(x + w, y + d, zt)}>{face}</g>}
    </g>
  )
}

/** A small white diamond on a point of the world. */
export function Dot({ at, r = 2.1 }: { at: V3; r?: number }) {
  const [sx, sy] = iso(...at)
  return <polygon points={pts([[sx, sy - r], [sx + r, sy], [sx, sy + r], [sx - r, sy]])} fill={INK} />
}

/** A dashed line between two points of the world. */
export function Dash({ a, b, color = SOFT }: { a: V3; b: V3; color?: string }) {
  const [x1, y1] = iso(...a)
  const [x2, y2] = iso(...b)
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeDasharray="2 3" />
}

/** A long construction line through a point, along one axis, running past the card's edges. */
export function Axis({ at, dir, len = 420 }: { at: V3; dir: 'x' | 'y' | 'z'; len?: number }) {
  const i = dir === 'x' ? 0 : dir === 'y' ? 1 : 2
  const a: V3 = [...at] as V3
  const b: V3 = [...at] as V3
  a[i] -= len
  b[i] += len
  return <Dash a={a} b={b} color={FAINT} />
}

/** A check mark in a solid disc, drawn flat at (cx, cy). */
export function Check({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) {
  const k = r / 6
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={INK} />
      <path d={`M${cx - 2.8 * k} ${cy + 0.2 * k}L${cx - 0.7 * k} ${cy + 2.3 * k}L${cx + 3 * k} ${cy - 2.2 * k}`} fill="none" stroke={BG} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
