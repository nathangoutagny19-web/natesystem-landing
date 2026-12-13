'use client'

import type { Lang } from '@/lib/i18n'
import { useSvgId, iso } from './kit'
import { LineDefs, Slab, Dot, Dash, Axis, Check, INK, EDGE, SOFT } from './line'

/* AI built in: the messages come in, each is filed in its place, and one
   document goes out once a person has checked it (the white tick). */

const MSG = { x: 0, y: 30, w: 40, d: 28, h: 2 }
const TRAY = { x: 60, y: 18, w: 52, d: 52, h: 18 }
const DOC = { x: 132, y: 20, w: 40, d: 54, h: 2 }
const FLOW_Y = 44

export function IsoAI({ viewBox = '-62 -20 204 154' }: { lang?: Lang; viewBox?: string }) {
  const id = useSvgId()
  const third = TRAY.w / 3
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true" overflow="visible">
      <LineDefs id={id} />
      <Axis at={[0, FLOW_Y, 0]} dir="x" />
      <Axis at={[TRAY.x, 0, 0]} dir="y" />
      <Axis at={[DOC.x + DOC.w, 0, 0]} dir="y" />

      <Dash a={[MSG.x + MSG.w, FLOW_Y, 0]} b={[TRAY.x, FLOW_Y, 0]} />
      <Dash a={[TRAY.x + TRAY.w, FLOW_Y, 0]} b={[DOC.x, FLOW_Y, 0]} />

      {[0, 10, 20].map((z, i) => (
        <Slab key={z} id={id} {...MSG} z={z} cls={['iso-l1', 'iso-l2', 'iso-l3'][i]}>
          {i === 2 && <circle cx={7} cy={7} r={2.6} fill={INK} />}
          <line x1={i === 2 ? 13 : 6} y1={7} x2={32} y2={7} stroke={SOFT} />
          <line x1={6} y1={14} x2={28} y2={14} stroke={SOFT} />
          <line x1={6} y1={20} x2={22} y2={20} stroke={SOFT} />
        </Slab>
      ))}

      <Dot at={[MSG.x + MSG.w, FLOW_Y, 0]} />
      <Dot at={[TRAY.x, FLOW_Y, 0]} />

      <Slab id={id} {...TRAY} z={0} cls="iso-l1">
        <line x1={third} y1={0} x2={third} y2={TRAY.d} stroke={EDGE} />
        <line x1={2 * third} y1={0} x2={2 * third} y2={TRAY.d} stroke={EDGE} />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={k * third + 4} y={8} width={third - 8} height={36} fill={k === 1 ? INK : k === 0 ? `url(#${id}-dot)` : 'none'} stroke={k === 1 ? 'none' : SOFT} />
        ))}
      </Slab>

      <Dot at={[TRAY.x + TRAY.w, FLOW_Y, 0]} />
      <Dot at={[DOC.x, FLOW_Y, 0]} />

      <Slab id={id} {...DOC} z={0} cls="iso-l2">
        <rect x={5} y={6} width={18} height={5} fill="none" stroke={EDGE} />
        <line x1={5} y1={18} x2={34} y2={18} stroke={SOFT} />
        <line x1={5} y1={24} x2={30} y2={24} stroke={SOFT} />
        <line x1={5} y1={30} x2={34} y2={30} stroke={SOFT} />
        <rect x={5} y={36} width={18} height={10} fill={`url(#${id}-h)`} stroke={SOFT} />
      </Slab>
      {/* The tick is drawn facing the reader, not laid on the sheet, so it reads as a tick. */}
      <g className="iso-l2">
        <Check cx={iso(DOC.x + 31, DOC.y + 45, 2)[0]} cy={iso(DOC.x + 31, DOC.y + 45, 2)[1]} r={5.2} />
      </g>
    </svg>
  )
}
