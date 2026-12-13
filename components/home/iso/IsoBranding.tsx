'use client'

import type { Lang } from '@/lib/i18n'
import { useSvgId } from './kit'
import { LineDefs, Slab, Axis, Dash, Dot, INK, SOFT, STEEL, SLATE } from './line'

/* Branding: the mark on its sheet, the typeface standing beside it, the colours stacked. */

const SHEET = { x: 0, y: 60, w: 90, d: 90, h: 5 }
const TYPE = { x: 110, y: 10, w: 4, d: 60, h: 70 }
const SW = { x: 176, y: -36, w: 34, d: 34, h: 4 }
const SWATCHES = [
  { z: 0, fill: SLATE, cls: 'iso-l1' },
  { z: 12, fill: STEEL, cls: 'iso-l2' },
  { z: 24, fill: INK, cls: 'iso-l3' },
]

/** The mark: an arch and a disc on a 64 module, centred on the origin. A made-up sign, no client's. */
function Mark() {
  return (
    <g fill={INK}>
      <path d="M-32 32V0A32 32 0 0 1 32 0V32H16V0A16 16 0 0 0 -16 0V32Z" />
      <circle cx="0" cy="24" r="8" />
    </g>
  )
}

export function IsoBranding({ viewBox = '-138 -22 360 152' }: { lang?: Lang; viewBox?: string }) {
  const id = useSvgId()
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true" overflow="visible">
      <LineDefs id={id} />
      <Axis at={[0, SHEET.y + SHEET.d, 0]} dir="x" />
      <Axis at={[SHEET.w, 0, 0]} dir="y" />
      <Axis at={[SW.x + SW.w, 0, 0]} dir="y" />

      <Slab id={id} {...SHEET} z={0} cls="iso-l1">
        <rect x={9} y={9} width={72} height={72} fill="none" stroke={SOFT} strokeDasharray="2 3" />
        <g transform={`translate(${SHEET.w / 2} ${SHEET.d / 2 + 2}) scale(0.82)`}>
          <Mark />
        </g>
      </Slab>

      <Dash a={[SHEET.w, 100, 0]} b={[TYPE.x, 40, 0]} />
      <Dot at={[SHEET.w, 100, 0]} />

      <Slab
        id={id}
        {...TYPE}
        z={0}
        right={'#162329'}
        cls="iso-l2"
        face={
          <g>
            <text x={8} y={40} fontSize={34} fill={INK} style={{ fontFamily: 'var(--font-serif)', fontWeight: 300, letterSpacing: '-0.02em' }}>
              Aa
            </text>
            <line x1={8} y1={50} x2={52} y2={50} stroke={SOFT} />
            <line x1={8} y1={56} x2={40} y2={56} stroke={SOFT} />
            <line x1={8} y1={62} x2={46} y2={62} stroke={SOFT} />
          </g>
        }
      />

      <Dash a={[TYPE.x + TYPE.w, 20, 0]} b={[SW.x, -19, 0]} />
      <Dot at={[SW.x, -19, 0]} />

      {SWATCHES.map((s) => (
        <Slab key={s.z} id={id} {...SW} z={s.z} top={s.fill} cls={s.cls} />
      ))}
    </svg>
  )
}
