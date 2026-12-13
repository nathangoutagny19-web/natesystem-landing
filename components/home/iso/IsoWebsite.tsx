'use client'

import type { Lang } from '@/lib/i18n'
import { useSvgId } from './kit'
import { LineDefs, Slab, Dot, Dash, Axis, INK, EDGE, SOFT } from './line'

/* Full websites: the home page lifted off its grid, and the pages it leads to. */

const HOME = { x: 0, y: 60, w: 70, d: 50 }
const LIFT = 32
const PAGES = [
  { x: 92, y: 6, cls: 'iso-l2' },
  { x: 160, y: -48, cls: 'iso-l1' },
]
const PW = 52, PD = 38

export function IsoWebsite({ viewBox = '-104 -16 338 128' }: { lang?: Lang; viewBox?: string }) {
  const id = useSvgId()
  const corners: [number, number][] = [
    [HOME.x, HOME.y], [HOME.x + HOME.w, HOME.y], [HOME.x + HOME.w, HOME.y + HOME.d], [HOME.x, HOME.y + HOME.d],
  ]
  const cx = (p: { x: number }) => p.x + PW / 2
  const cy = (p: { y: number }) => p.y + PD / 2
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true" overflow="visible">
      <LineDefs id={id} />
      <Axis at={[0, HOME.y + HOME.d, 0]} dir="x" />
      <Axis at={[HOME.x + HOME.w, 0, 0]} dir="y" />
      <Axis at={[PAGES[1].x + PW, 0, 0]} dir="y" />

      <Dash a={[HOME.x + HOME.w / 2, HOME.y + HOME.d / 2, 0]} b={[cx(PAGES[0]), cy(PAGES[0]), 0]} />
      <Dash a={[cx(PAGES[0]), cy(PAGES[0]), 0]} b={[cx(PAGES[1]), cy(PAGES[1]), 0]} />

      {PAGES.slice().reverse().map((p) => (
        <Slab key={p.x} id={id} x={p.x} y={p.y} z={0} w={PW} d={PD} h={3} cls={p.cls}>
          <rect x={5} y={5} width={16} height={4} fill="none" stroke={EDGE} />
          <rect x={5} y={14} width={42} height={10} fill={`url(#${id}-h)`} stroke={SOFT} />
          <line x1={5} y1={29} x2={40} y2={29} stroke={SOFT} />
          <line x1={5} y1={33} x2={30} y2={33} stroke={SOFT} />
        </Slab>
      ))}

      <Slab id={id} {...HOME} z={0} h={3} cls="iso-l1">
        <rect x={5} y={5} width={60} height={40} fill={`url(#${id}-dot)`} stroke={SOFT} />
        <line x1={35} y1={5} x2={35} y2={45} stroke={SOFT} />
        <line x1={5} y1={25} x2={65} y2={25} stroke={SOFT} />
      </Slab>
      {corners.map(([x, y]) => <Dot key={`${x}-${y}`} at={[x, y, 3]} />)}

      <g className="iso-l3">
        {corners.map(([x, y]) => <Dash key={`${x}:${y}`} a={[x, y, 3]} b={[x, y, LIFT]} />)}
        <Slab id={id} {...HOME} z={LIFT} h={2}>
          <rect x={6} y={6} width={34} height={6} fill={INK} />
          <line x1={6} y1={17} x2={30} y2={17} stroke={SOFT} />
          <rect x={6} y={23} width={16} height={6} fill="none" stroke={EDGE} />
          <rect x={44} y={6} width={20} height={23} fill={`url(#${id}-h)`} stroke={SOFT} />
          <line x1={6} y1={36} x2={64} y2={36} stroke={SOFT} />
          <line x1={6} y1={41} x2={50} y2={41} stroke={SOFT} />
        </Slab>
      </g>
    </svg>
  )
}
