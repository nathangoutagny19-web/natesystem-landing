'use client'

import type { Lang } from '@/lib/i18n'
import { iso, pts, floorM, Box, Node, Guide, Mono, Defs, useSvgId, LINE, LINE_SOFT, LINE_FAINT, WHITE, MINT, STEEL, SLATE, type P, type V3 } from './kit'

/* 2. Applications : le planning sur ordinateur, la journée au téléphone.
 *
 * L'histoire : l'équipier coche « Livraison » sur son téléphone et joint une
 * photo ; la même ligne s'allume sur le planning du mois, à l'ordinateur.
 * Décembre 2027 est un vrai mois (le 1er tombe un mercredi). Données de démo. */

const W: Record<Lang, { month: string; sync: string; today: string; date: string; task: string; desk: string; mobile: string; photo: string; days: string[] }> = {
  fr: { month: 'Décembre', sync: 'SYNCHRO', today: 'Aujourd’hui', date: 'VEN. 17 DÉC.', task: 'Livraison', desk: 'ORDINATEUR', mobile: 'MOBILE', photo: 'PHOTO', days: ['L', 'M', 'M', 'J', 'V', 'S', 'D'] },
  en: { month: 'December', sync: 'SYNC', today: 'Today', date: 'FRI 17 DEC', task: 'Delivery', desk: 'DESKTOP', mobile: 'MOBILE', photo: 'PHOTO', days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] },
  hu: { month: 'December', sync: 'SZINKRON', today: 'Ma', date: 'DEC. 17.', task: 'Szállítás', desk: 'ASZTALI GÉP', mobile: 'MOBIL', photo: 'FOTÓ', days: ['H', 'K', 'SZE', 'CS', 'P', 'SZO', 'V'] },
}

const INK = '#010101'
const DEEP = '#162329'
const PAPER_LINE = '#DBEAE5'

/** La « photo » : un aplat en dégradé, un soleil et deux reliefs pleins. Aucune image. */
function Thumb({ x, y, w, h, grad }: { x: number; y: number; w: number; h: number; grad: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${grad})`} />
      <circle cx={x + w * 0.74} cy={y + h * 0.3} r={Math.min(w, h) * 0.13} fill={MINT} />
      <polygon points={`${x},${y + h} ${x + w * 0.34},${y + h * 0.42} ${x + w * 0.62},${y + h}`} fill={STEEL} />
      <polygon points={`${x + w * 0.4},${y + h} ${x + w * 0.7},${y + h * 0.58} ${x + w},${y + h}`} fill={MINT} opacity="0.75" />
    </g>
  )
}

/** Une coche pleine dans sa case. */
function Check({ x, y, s, box, tick }: { x: number; y: number; s: number; box: string; tick: string }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} fill={box} />
      <path d={`M${x + s * 0.2} ${y + s * 0.52} l${s * 0.22} ${s * 0.22} l${s * 0.38} ${-s * 0.44}`} fill="none" stroke={tick} strokeWidth="1.2" />
    </g>
  )
}

/** `viewBox` : un cadrage plus serré du même dessin (cartes Services, 13/12/2026). */
export function IsoApps({ lang, viewBox = '0 0 400 320' }: { lang: Lang; viewBox?: string }) {
  const id = useSvgId()
  const t = W[lang]

  /* L'ordinateur */
  const pw = 225, pd = 138, th = 4
  const bar = 18 // barre de titre
  const side = 36 // colonne de l'équipe
  const gx = 42, gy = 32, cw = 25, rh = 20
  const today = { r: 2, c: 4 } // vendredi 17
  /* Le téléphone */
  const zp = 106, pt = 7
  const ph = { x: 32, y: 6, w: 70, d: 132 }
  const keyV = 71 // milieu de la ligne cochée, dans le téléphone
  const yk = ph.y + keyV // = gy + today.r * rh + 5
  /* La photo jointe, sortie de la ligne */
  const card = { x: ph.x + ph.w + 8, y: yk - 15, w: 32, d: 30 }
  const dropX = card.x + card.w + 13

  // décembre 2027 : la grille commence le lundi 29 novembre
  const dayNum = (r: number, c: number) => {
    const n = r * 7 + c - 1
    return n < 1 ? { n: 30 + n, out: true } : n > 31 ? { n: n - 31, out: true } : { n, out: false }
  }
  const bookings: [number, number, number, 'slate' | 'steel' | 'hatch'][] = [
    [0, 2, 3, 'slate'], [0, 5, 2, 'hatch'],
    [1, 0, 2, 'steel'], [1, 3, 3, 'slate'],
    [2, 0, 3, 'slate'],
    [3, 1, 2, 'hatch'], [3, 3, 3, 'steel'],
    [4, 0, 4, 'slate'], [4, 5, 1, 'steel'],
  ]
  const team = [30, 48, 66, 84, 102]
  const rows: { top: number; done: boolean; w: number; time: string }[] = [
    { top: 44, done: true, w: 30, time: '08:30' },
    { top: 82, done: false, w: 34, time: '14:00' },
    { top: 98, done: false, w: 26, time: '16:30' },
  ]
  const foot: V3[] = [[ph.x, ph.y, th], [ph.x + ph.w, ph.y, th], [ph.x + ph.w, ph.y + ph.d, th], [ph.x, ph.y + ph.d, th]]
  const drop: P[] = [iso(card.x + card.w, yk, zp), iso(dropX, yk, zp), iso(dropX, yk, th)]
  const [dx, dy] = drop[2]
  const [lx, ly] = iso(ph.x + ph.w, ph.y, zp)
  const [sx, sy] = iso(dropX, yk, th + (zp - th) * 0.86)

  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <defs>
        <linearGradient id={`${id}-photo`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SLATE} />
          <stop offset="1" stopColor={DEEP} />
        </linearGradient>
      </defs>
      <g transform="translate(162 109)">
        {/* L'ordinateur : le planning du mois */}
        <g className="iso-l1">
          <Box x={0} y={0} z={0} w={pw} d={pd} h={th}>
            {/* barre de titre */}
            <rect width={pw} height={bar} fill="#13232A" />
            <line x1="0" x2={pw} y1={bar} y2={bar} stroke={LINE_SOFT} />
            {[7, 12.5, 18].map((u) => <circle key={u} cx={u} cy={bar / 2} r="1.6" fill={STEEL} opacity="0.7" />)}
            <text x="113" y="12.6" className="iso-ui" fontSize="9" fill={WHITE}>{t.month}</text>
            <rect x={gx} y="5" width="28" height="8" fill="none" stroke={LINE_SOFT} />
            <rect x={gx} y="5" width="14" height="8" fill={SLATE} />
            <rect x={pw - 28} y="5" width="20" height="8" fill={STEEL} opacity="0.55" />
            {/* l'équipe */}
            <rect x="0" y={bar} width={side} height={pd - bar} fill={`url(#${id}-hatch)`} />
            <line x1={side} x2={side} y1={bar} y2={pd} stroke={LINE_SOFT} />
            {team.map((v, i) => (
              <g key={v}>
                {i === 1 && <rect x="3" y={v - 7} width={side - 6} height="14" fill="#13232A" stroke={LINE_SOFT} />}
                <circle cx="10" cy={v} r="3.6" fill={i === 1 ? MINT : SLATE} />
                <rect x="17" y={v - 1.5} width={i % 2 ? 13 : 10} height="3" fill={MINT} opacity={i === 1 ? 0.9 : 0.35} />
              </g>
            ))}
            {/* les jours */}
            {t.days.map((d, c) => (
              <Mono key={c} x={gx + c * cw + 3} y={gy - 3.4} size={5.2} fill={c > 4 ? SLATE : STEEL}>{d}</Mono>
            ))}
            <rect x={gx + 5 * cw} y={gy} width={2 * cw} height={5 * rh} fill={`url(#${id}-hatch)`} />
            {Array.from({ length: 6 }).map((_, r) => <line key={`h${r}`} x1={gx} x2={gx + 7 * cw} y1={gy + r * rh} y2={gy + r * rh} stroke={LINE_FAINT} />)}
            {Array.from({ length: 8 }).map((_, c) => <line key={`v${c}`} x1={gx + c * cw} x2={gx + c * cw} y1={gy} y2={gy + 5 * rh} stroke={LINE_FAINT} />)}
            {Array.from({ length: 35 }).map((_, i) => {
              const r = Math.floor(i / 7), c = i % 7
              const { n, out } = dayNum(r, c)
              const isToday = r === today.r && c === today.c
              return (
                <text key={i} x={gx + c * cw + 3} y={gy + r * rh + 7.2} className="iso-ui" fontSize="5.4" fill={isToday ? WHITE : STEEL} opacity={out ? 0.35 : isToday ? 1 : 0.8}>{n}</text>
              )
            })}
            {bookings.map(([r, c, span, kind], i) => {
              const x = gx + c * cw + 2, y = gy + r * rh + 10.5, w = span * cw - 4
              return (
                <g key={i}>
                  <rect x={x} y={y} width={w} height="6" fill={kind === 'hatch' ? `url(#${id}-hatch-strong)` : kind === 'steel' ? STEEL : SLATE} opacity={kind === 'steel' ? 0.8 : 1} stroke={kind === 'hatch' ? LINE_SOFT : undefined} />
                  {kind !== 'hatch' && <rect x={x} y={y} width="2" height="6" fill={MINT} />}
                </g>
              )
            })}
            {/* aujourd'hui : la ligne cochée au téléphone, allumée ici */}
            <rect x={gx + today.c * cw - 4} y={gy + today.r * rh + 4} width={2 * cw + 8} height="20" fill={MINT} opacity="0.3" filter={`url(#${id}-soft)`} />
            <rect x={gx + today.c * cw} y={gy + today.r * rh} width={cw} height={rh} fill="none" stroke={MINT} />
            <rect x={gx + today.c * cw + 2} y={gy + today.r * rh + 9.5} width={2 * cw - 4} height="8.5" fill={WHITE} />
            <Check x={gx + today.c * cw + 3.2} y={gy + today.r * rh + 10.7} s={6} box={INK} tick={WHITE} />
            <text x={gx + today.c * cw + 11.5} y={gy + today.r * rh + 16} className="iso-ui" fontSize="5.6" fill={INK}>{t.task}</text>
            <Thumb x={gx + (today.c + 2) * cw - 10.5} y={gy + today.r * rh + 10.7} w={7.5} h={6} grad={`${id}-photo`} />
          </Box>
          {/* la cote de l'ordinateur */}
          <g transform={floorM(0, 0, 0)}>
            <line x1="0" x2={pw} y1={pd + 11} y2={pd + 11} stroke={LINE_SOFT} />
            <line x1="0" x2="0" y1={pd + 7} y2={pd + 15} stroke={LINE} />
            <line x1={pw} x2={pw} y1={pd + 7} y2={pd + 15} stroke={LINE} />
            <Mono x={8} y={pd + 22} size={7}>{t.desk}</Mono>
            {/* la règle des semaines */}
            <line x1={pw + 7} x2={pw + 7} y1={gy} y2={gy + 5 * rh} stroke={LINE_SOFT} />
            <Mono x={pw + 12} y={gy - 3.4} size={5.2} fill={STEEL}>2027</Mono>
            {[48, 49, 50, 51, 52].map((wk, r) => (
              <g key={wk}>
                <line x1={pw + 4} x2={pw + 10} y1={gy + r * rh} y2={gy + r * rh} stroke={LINE} />
                <Mono x={pw + 12} y={gy + r * rh + 12.5} size={5.2} fill={r === today.r ? MINT : STEEL}>{wk}</Mono>
              </g>
            ))}
            <line x1={pw + 4} x2={pw + 10} y1={gy + 5 * rh} y2={gy + 5 * rh} stroke={LINE} />
          </g>
          <Node at={[0, 0, th]} />
          <Node at={[pw, 0, th]} />
          <Node at={[pw, pd, th]} />
          <Node at={[0, pd, th]} />
        </g>

        {/* L'ombre du téléphone sur le planning, et ses aplombs */}
        <g className="iso-l2">
          <g transform={floorM(ph.x + 6, ph.y + 8, th)}>
            <rect width={ph.w} height={ph.d - 14} rx="10" fill="#000" opacity="0.5" filter={`url(#${id}-soft)`} />
          </g>
          {foot.map(([fx, fy]) => (
            <g key={`${fx}-${fy}`}>
              <Guide a={[fx, fy, th]} b={[fx, fy, zp - pt]} />
              <Node at={[fx, fy, th]} r={2.2} fill={STEEL} />
            </g>
          ))}
        </g>

        {/* Le téléphone : la journée de l'équipier */}
        <g className="iso-l3">
          {Array.from({ length: pt }).map((_, k) => (
            <g key={k} transform={floorM(ph.x, ph.y, zp - pt + k)}>
              <rect width={ph.w} height={ph.d} rx="11" fill={k === 0 ? '#060B0D' : '#0A1215'} stroke={k === 0 ? LINE_SOFT : undefined} />
            </g>
          ))}
          <g transform={floorM(ph.x, ph.y, zp)}>
            <rect width={ph.w} height={ph.d} rx="11" fill="#0E181C" stroke={LINE} />
            <rect x="3.5" y="3.5" width={ph.w - 7} height={ph.d - 7} rx="8" fill={WHITE} />
            <rect x="27" y="7" width="16" height="3.4" rx="1.7" fill="#0A1215" />
            {/* en-tête */}
            <text x="9" y="25" className="iso-ui" fontSize="7.6" fill={INK}>{t.today}</text>
            <Mono x={9} y={33} size={5.2} fill={SLATE}>{t.date}</Mono>
            <circle cx="57" cy="22" r="3.8" fill={SLATE} />
            <rect x="9" y="38" width="52" height="2" fill={PAPER_LINE} />
            <rect x="9" y="38" width="26" height="2" fill={SLATE} />
            {/* les tâches */}
            {rows.map(({ top, done, w, time }) => (
              <g key={top}>
                {done ? <Check x={9} y={top + 3.5} s={8} box={SLATE} tick={WHITE} /> : <rect x="9.5" y={top + 4} width="7" height="7" fill="none" stroke={STEEL} />}
                <rect x="21" y={top + 3.6} width={w} height="2.8" fill={DEEP} opacity={done ? 0.35 : 0.85} />
                <Mono x={21} y={top + 12.4} size={5.2} fill={done ? STEEL : SLATE}>{time}</Mono>
                <line x1="9" x2="61" y1={top + 16} y2={top + 16} stroke={PAPER_LINE} />
              </g>
            ))}
            {/* la tâche cochée, avec sa photo */}
            <rect x="5.5" y="60.5" width="59" height="21" fill={MINT} stroke={SLATE} />
            <Check x={8.5} y={63.5} s={8} box={INK} tick={WHITE} />
            <text x="19.5" y="70" className="iso-ui" fontSize="6.4" fill={INK}>{t.task}</text>
            <Mono x={19.5} y={77.6} size={5.2} fill={SLATE}>11:30</Mono>
            <Thumb x={49} y={63.5} w={13} h={15} grad={`${id}-photo`} />
            <rect x="49" y="63.5" width="13" height="15" fill="none" stroke={INK} />
            {/* barre d'onglets */}
            <line x1="3.5" x2={ph.w - 3.5} y1="115" y2="115" stroke={PAPER_LINE} />
            <rect x="14" y="118.5" width="6" height="6" fill={STEEL} opacity="0.6" />
            <rect x="32" y="118.5" width="6" height="6" fill={INK} />
            <rect x="50" y="118.5" width="6" height="6" fill={STEEL} opacity="0.6" />
          </g>
          {/* la photo jointe, sortie de la ligne */}
          <polyline points={pts([iso(ph.x + ph.w - 8, yk, zp), iso(card.x, yk, zp)])} fill="none" stroke={MINT} />
          <Box x={card.x} y={card.y} z={zp - 2} w={card.w} d={card.d} h={2} top="#13232A" stroke={MINT}>
            <Thumb x={3} y={3} w={card.w - 6} h={16} grad={`${id}-photo`} />
            <Mono x={3} y={26.2} size={5.2} fill={MINT}>{t.photo}</Mono>
          </Box>
          <Node at={[card.x, yk, zp]} r={2.4} fill={MINT} />
          {/* l'étiquette du téléphone */}
          <polyline points={`${lx},${ly} ${lx + 16},${ly - 16} ${lx + 30},${ly - 16}`} fill="none" stroke={LINE_SOFT} />
          <Node at={[ph.x + ph.w, ph.y, zp]} />
          <Mono x={lx + 34} y={ly - 13.6} size={7} fill={MINT}>{t.mobile}</Mono>
        </g>

        {/* La synchro : la coche descend sur le planning */}
        <g className="iso-l2">
          <polyline points={pts(drop)} fill="none" stroke={MINT} strokeDasharray="3 3" />
          <polygon points={pts([[dx, dy], [dx - 3.2, dy - 7], [dx + 3.2, dy - 7]])} fill={MINT} />
          <Node at={[dropX, yk, zp]} r={2.6} fill={MINT} />
          <line x1={sx} y1={sy} x2={sx + 24} y2={sy} stroke={LINE_SOFT} />
          <rect x={sx + 24} y={sy - 6.5} width={t.sync.length * 5.5 + 10} height="13" fill="#0C1215" stroke={LINE_SOFT} />
          <Mono x={sx + 29} y={sy + 2.4} size={7} fill={MINT}>{t.sync}</Mono>
        </g>
      </g>
    </svg>
  )
}
