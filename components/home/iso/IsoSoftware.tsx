'use client'

import type { Lang } from '@/lib/i18n'
import { useSvgId } from './kit'
import { LineDefs, Slab, Dot, Dash, Axis, INK, EDGE, SOFT } from './line'

/* Custom software: one base (the data), and above it one space per person. */

const BASE = { x: 0, y: 0, w: 156, d: 84, h: 10 }
const PANELS = [
  { x: 8, z: 34, lead: false, cls: 'iso-l2' },
  { x: 60, z: 50, lead: true, cls: 'iso-l3' },
  { x: 112, z: 34, lead: false, cls: 'iso-l2' },
]
const PY = 14, PW = 36, PD = 58, PH = 3

export function IsoSoftware({ viewBox = '-84 -44 230 174' }: { lang?: Lang; viewBox?: string }) {
  const id = useSvgId()
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true" overflow="visible">
      <LineDefs id={id} />
      <Axis at={[0, BASE.d, 0]} dir="x" />
      <Axis at={[BASE.w, 0, 0]} dir="y" />
      <Axis at={[0, 0, BASE.h]} dir="x" />

      <Slab id={id} {...BASE} z={0} cls="iso-l1">
        <rect x={8} y={8} width={140} height={68} fill={`url(#${id}-dot)`} stroke={SOFT} />
      </Slab>

      {PANELS.map((p) => (
        <g key={p.x}>
          <Dash a={[p.x, PY + PD, p.z]} b={[p.x, PY + PD, BASE.h]} />
          <Dash a={[p.x + PW, PY + PD, p.z]} b={[p.x + PW, PY + PD, BASE.h]} />
          <Dot at={[p.x, PY + PD, BASE.h]} />
          <Dot at={[p.x + PW, PY + PD, BASE.h]} />
        </g>
      ))}

      {PANELS.map((p) => (
        <Slab key={p.x} id={id} x={p.x} y={PY} z={p.z} w={PW} d={PD} h={PH} cls={p.cls}>
          <rect x={5} y={6} width={18} height={6} fill={p.lead ? INK : 'none'} stroke={p.lead ? 'none' : EDGE} />
          <line x1={5} y1={20} x2={31} y2={20} stroke={SOFT} />
          <line x1={5} y1={26} x2={24} y2={26} stroke={SOFT} />
          <line x1={5} y1={32} x2={28} y2={32} stroke={SOFT} />
          <rect x={5} y={40} width={26} height={12} fill={`url(#${id}-h)`} stroke={SOFT} />
        </Slab>
      ))}
    </svg>
  )
}
