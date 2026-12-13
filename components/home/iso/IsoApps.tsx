'use client'

import type { Lang } from '@/lib/i18n'
import { useSvgId } from './kit'
import { LineDefs, Slab, Dot, Dash, Axis, Check, INK, EDGE, SOFT } from './line'

/* Apps: the office screen lying flat, the team's phone standing beside it. */

const DESK = { x: 0, y: 0, w: 128, d: 88, h: 4 }
const PHONE = { x: 142, y: 22, w: 6, d: 42, h: 80 }

export function IsoApps({ viewBox = '-88 -16 210 136' }: { lang?: Lang; viewBox?: string }) {
  const id = useSvgId()
  const rows = [0, 1, 2, 3]
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true" overflow="visible">
      <LineDefs id={id} />
      <Axis at={[0, DESK.d, 0]} dir="x" />
      <Axis at={[DESK.w, 0, 0]} dir="y" />

      <Slab id={id} {...DESK} z={0} cls="iso-l1">
        <rect x={0} y={0} width={24} height={88} fill={`url(#${id}-h)`} stroke={SOFT} />
        <rect x={34} y={8} width={38} height={6} fill={INK} />
        {rows.map((i) => (
          <g key={i}>
            <rect x={34} y={24 + i * 15} width={84} height={10} fill="none" stroke={SOFT} />
            <rect x={38} y={27 + i * 15} width={4} height={4} fill={i < 2 ? INK : 'none'} stroke={EDGE} />
            <line x1={48} y1={29 + i * 15} x2={48 + 40 - i * 6} y2={29 + i * 15} stroke={SOFT} />
          </g>
        ))}
      </Slab>

      <Dash a={[DESK.w, DESK.d - 6, 0]} b={[PHONE.x, PHONE.y + PHONE.d, 0]} />
      <Dot at={[DESK.w, DESK.d - 6, 0]} />

      <Slab
        id={id}
        {...PHONE}
        z={0}
        right={'#162329'}
        cls="iso-l3"
        face={
          <g>
            <rect x={3} y={4} width={36} height={72} rx={3} fill="none" stroke={SOFT} />
            <rect x={8} y={12} width={16} height={4} fill={INK} />
            <line x1={8} y1={24} x2={32} y2={24} stroke={SOFT} />
            <line x1={8} y1={30} x2={26} y2={30} stroke={SOFT} />
            <rect x={8} y={38} width={26} height={7} fill="none" stroke={SOFT} />
            <rect x={8} y={48} width={26} height={7} fill="none" stroke={SOFT} />
            <Check cx={21} cy={66} r={5.5} />
          </g>
        }
      />
    </svg>
  )
}
