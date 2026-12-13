'use client'

import type { Lang } from '@/lib/i18n'
import {
  iso, pts, floorM, wallXM, wallYM, Box, Node, Guide, Path, Mono, Bar, Defs, useSvgId,
  LINE, LINE_SOFT, LINE_FAINT, LEFT, RIGHT, WHITE, MINT, STEEL, SLATE, type P, type V3,
} from './kit'

/* 6. IA intégrée : le message arrive, l'outil le lit et remplit les champs,
 * le devis est préparé, et rien ne part sans le OK d'une personne.
 *
 * Trois terrasses qui reculent en montant : le message reçu (les mots clés
 * encadrés), la lecture (les mêmes mots, levés à la verticale dans des champs
 * typés), puis le brouillon à relire, la personne qui valide, et le bouton
 * d'envoi qui vient après elle. Pas de robot, pas d'étincelle : le geste. */

const W: Record<Lang, Record<string, string>> = {
  fr: { date: 'DATE', guests: 'PERS.', service: 'SERVICE', vGuests: '6 pers.', vService: 'Transfert', quote: 'DEVIS', review: 'À RELIRE', send: 'Envoyer', inbox: 'MESSAGE REÇU', read: 'LECTURE', ok: 'VOTRE OK', who: 'LM' },
  en: { date: 'DATE', guests: 'GUESTS', service: 'SERVICE', vGuests: '6 guests', vService: 'Transfer', quote: 'QUOTE', review: 'TO REVIEW', send: 'Send', inbox: 'MESSAGE IN', read: 'READING', ok: 'YOUR OK', who: 'LM' },
  hu: { date: 'DÁTUM', guests: 'FŐ', service: 'SZOLGÁLTATÁS', vGuests: '6 fő', vService: 'Transzfer', quote: 'AJÁNLAT', review: 'ELLENŐRZENDŐ', send: 'Küldés', inbox: 'BEJÖVŐ ÜZENET', read: 'OLVASÁS', ok: 'JÓVÁHAGYÁS', who: 'LM' },
}

const INK = '#162329'
const DEEP = '#0C1215'
const CARD = '#13232A'
const TINT = 'rgba(219,234,229,0.10)'
const DAY = '18.06'

/* Le monde. */
const PW = 190, PD = 122
const H1 = 8                         // le socle des messages
const BX = 10, BY = 50, BW = 168, BD = 58, BH = 2.5 // la bulle
const ZB = H1 + BH                   // dessus de la bulle
const Z2 = 48, H2 = 3, D2 = 78       // le plan de lecture
const ZR = Z2 + H2
const Z3 = 98, H3 = 2.5              // la terrasse du haut
const ZT = Z3 + H3
const YK = 72                        // le bord arrière des mots clés, à l'aplomb du bord avant des champs
/* Les trois champs, et à leur aplomb les trois mots du message. */
const FIELDS = [
  { x: 10, w: 48 },
  { x: 62, w: 48 },
  { x: 114, w: 66 },
]
const FY = 50, FH = YK - FY
const DR = { x: 0, y: 4, w: 78, d: 48 }      // le brouillon
const AV = { cx: 107, cy: 28, r: 14 }        // la personne
const BT = { x: 136, y: 15, w: 54, d: 26, h: 5 } // le bouton d'envoi
const BUS = 42                       // la ligne qui rassemble les champs
const RISE: [number, number] = [24, 24]

/** Une étiquette à plat, avec son trait de rappel vertical. */
function Tag({ at, to, children, anchor = 'start' }: { at: V3; to: number; children: React.ReactNode; anchor?: 'start' | 'end' }) {
  const [x, y] = iso(...at)
  const up = to < y
  const dx = anchor === 'start' ? -1.5 : 1.5
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={to} stroke={STEEL} opacity={0.75} />
      <rect x={x - 1.5} y={y - 1.5} width={3} height={3} fill={STEEL} />
      <Mono x={x + dx} y={up ? to - 4.5 : to + 9.5} size={7} fill={STEEL} anchor={anchor}>{children}</Mono>
    </g>
  )
}

/** Le numéro d'une étape, à droite du coin de sa couche. */
function Step({ at, n }: { at: V3; n: string }) {
  const [x, y] = iso(...at)
  return (
    <g>
      <line x1={x + 4} y1={y} x2={x + 10} y2={y} stroke={STEEL} opacity={0.75} />
      <Mono x={x + 13} y={y + 2.3} size={6.2} fill={STEEL}>{n}</Mono>
    </g>
  )
}

/** Un disque épais posé à plat : la pastille de la personne. */
function Disc({ cx, cy, z, r, h, children }: { cx: number; cy: number; z: number; r: number; h: number; children?: React.ReactNode }) {
  const k = r * Math.SQRT1_2
  const a0 = iso(cx - k, cy + k, z), a1 = iso(cx + k, cy - k, z)
  const b0 = iso(cx - k, cy + k, z + h), b1 = iso(cx + k, cy - k, z + h)
  return (
    <g>
      <g transform={floorM(cx, cy, z)}><circle r={r} fill={LEFT} stroke={MINT} /></g>
      <polygon points={pts([a0, a1, b1, b0])} fill={RIGHT} />
      <line x1={a0[0]} y1={a0[1]} x2={b0[0]} y2={b0[1]} stroke={MINT} />
      <line x1={a1[0]} y1={a1[1]} x2={b1[0]} y2={b1[1]} stroke={MINT} />
      <g transform={floorM(cx, cy, z + h)}>
        <circle r={r} fill={INK} stroke={MINT} />
        {children}
      </g>
    </g>
  )
}

/** `viewBox` : un cadrage plus serré du même dessin (cartes Services, 13/12/2026). */
export function IsoAI({ lang, viewBox = '0 0 400 320' }: { lang: Lang; viewBox?: string }) {
  const id = useSvgId()
  const t = W[lang]
  const words = [DAY, t.vGuests, t.vService]
  const labels = [t.date, t.guests, t.service]
  const values = [DAY, '6', t.vService]
  const chipW = words.map((w) => 9 + w.length * 3.7)
  const mids = FIELDS.map((f) => f.x + f.w / 2)
  const reviewW = 9 + t.review.length * 4.75
  const l2: P[] = [[0, 0], [PW, 0], [PW, D2], [0, D2]]
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <g transform="translate(172 129)">
        {/* ombre portée au sol */}
        <polygon points={pts([iso(10, 10, 0), iso(PW + 10, 10, 0), iso(PW + 10, PD + 10, 0), iso(10, PD + 10, 0)])} fill="#010101" opacity={0.55} filter={`url(#${id}-soft)`} />

        {/* Couche 1 : la boîte de réception, et le message qui vient d'arriver */}
        <g className="iso-l1">
          <Box x={0} y={0} z={0} w={PW} d={PD} h={H1} top={DEEP}>
            <rect width={PW} height={PD} fill={`url(#${id}-dots)`} />
            {/* le rail des canaux, à droite */}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={181} y={54 + i * 12} width={6} height={6} fill={i === 0 ? MINT : 'none'} stroke={i === 0 ? MINT : LINE_SOFT} opacity={i === 0 ? 0.9 : 1} />
            ))}
            {/* la zone de saisie, vide : personne n'a encore répondu */}
            <rect x={BX} y={111} width={128} height={8} fill="#0A1215" stroke={LINE_SOFT} />
            <Bar x={14} y={113.8} w={26} h={2.4} o={0.22} />
            <rect x={142} y={111} width={36} height={8} fill={`url(#${id}-hatch)`} stroke={LINE_SOFT} />
          </Box>
          {/* face avant gauche */}
          <g transform={wallXM(0, PD, H1)}>
            <rect x={10} y={2} width={52} height={4} fill={`url(#${id}-hatch)`} stroke={LINE_FAINT} />
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={74 + i * 9} y={2.7} width={5} height={2.6} fill={SLATE} opacity={0.55} />)}
            <rect x={PW - 20} y={2.7} width={3} height={2.6} fill={MINT} />
            <rect x={PW - 13} y={2.7} width={3} height={2.6} fill={STEEL} opacity={0.7} />
          </g>
          {/* face avant droite */}
          <g transform={wallYM(PW, PD, H1)}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={10 + i * 9} y={2.7} width={5} height={2.6} fill={SLATE} opacity={0.45} />)}
            <rect x={PD - 34} y={2} width={26} height={4} fill={`url(#${id}-hatch)`} stroke={LINE_FAINT} />
          </g>

          {/* la bulle du message */}
          <g transform={floorM(BX, BY + BD, ZB)}><polygon points="0,0 12,0 0,7" fill={CARD} stroke={LINE} /></g>
          <Box x={BX} y={BY} z={H1} w={BW} d={BD} h={BH} top={CARD}>
            {/* en-tête : l'expéditeur, l'heure */}
            <circle cx={24} cy={7.5} r={4} fill={`url(#${id}-hatch-strong)`} stroke={STEEL} />
            <Bar x={32} y={4.4} w={22} h={3} o={0.85} />
            <Bar x={32} y={9} w={13} h={2} o={0.3} />
            <Mono x={BW - 7} y={9.6} size={5.2} fill={STEEL} anchor="end">09:12</Mono>
            <line x1={0} x2={BW} y1={14} y2={14} stroke={LINE_FAINT} />
            {/* la ligne des mots clés */}
            {FIELDS.map((f, i) => {
              const cx = mids[i] - BX
              const w = chipW[i]
              return (
                <g key={i}>
                  <rect x={cx - w / 2} y={YK - BY} width={w} height={12} fill={TINT} stroke={MINT} />
                  <text x={cx} y={YK - BY + 8.6} className="iso-ui" fontSize={7} fill={WHITE} textAnchor="middle">{words[i]}</text>
                </g>
              )
            })}
            <Bar x={mids[0] - BX + chipW[0] / 2 + 4} y={YK - BY + 4.4} w={mids[1] - mids[0] - (chipW[0] + chipW[1]) / 2 - 8} h={3.2} o={0.45} />
            <Bar x={mids[1] - BX + chipW[1] / 2 + 4} y={YK - BY + 4.4} w={mids[2] - mids[1] - (chipW[1] + chipW[2]) / 2 - 8} h={3.2} o={0.45} />
            {/* le reste du message */}
            <Bar x={10} y={40} w={52} h={3.2} o={0.5} />
            <Bar x={66} y={40} w={30} h={3.2} o={0.5} />
            <Bar x={100} y={40} w={40} h={3.2} o={0.5} />
            <Bar x={10} y={49} w={38} h={3.2} o={0.5} />
            <Bar x={52} y={49} w={22} h={3.2} o={0.5} />
            {/* reçu, pas encore répondu */}
            <rect x={BW - 13} y={47.5} width={5} height={5} fill="none" stroke={STEEL} />
          </Box>
          {FIELDS.map((_, i) => <Node key={i} at={[mids[i], YK, ZB]} r={2.2} fill={MINT} />)}

          {/* cote le long du bord avant droit */}
          <Guide a={[PW + 12, 0, 0]} b={[PW + 12, PD, 0]} color={LINE_SOFT} dash="0" />
          <Guide a={[PW + 8, 0, 0]} b={[PW + 16, 0, 0]} color={LINE_SOFT} dash="0" />
          <Guide a={[PW + 8, PD, 0]} b={[PW + 16, PD, 0]} color={LINE_SOFT} dash="0" />
          <Node at={[PW + 12, PD / 2, 0]} r={2.2} fill={STEEL} />
          {/* guides d'éclaté entre le socle et la lecture */}
          {l2.map(([gx, gy]) => <Guide key={`${gx}-${gy}`} a={[gx, gy, H1]} b={[gx, gy, Z2 + 2]} />)}
          <Node at={[PW, PD, H1]} r={2.4} fill={STEEL} />
          <Node at={[0, PD, H1]} r={2.4} fill={STEEL} />
          <Tag at={[22, PD, H1 / 2]} to={122}>{t.inbox}</Tag>
          <Step at={[PW, 0, H1]} n="01" />
        </g>

        {/* Couche 2 : la lecture. Les mots clés montent dans des champs typés. */}
        <g className="iso-l2">
          <Box x={0} y={0} z={Z2} w={PW} d={D2} h={H2}>
            {/* le texte parcouru : trois passages retenus, le reste laissé */}
            <rect x={36} y={9} width={90} height={24} fill={DEEP} stroke={LINE_SOFT} />
            <rect x={40} y={13} width={12} height={3.4} fill={MINT} />
            <Bar x={55} y={13} w={14} h={3.4} o={0.3} />
            <rect x={72} y={13} width={15} height={3.4} fill={MINT} />
            <Bar x={90} y={13} w={7} h={3.4} o={0.3} />
            <rect x={100} y={13} width={19} height={3.4} fill={MINT} />
            <Bar x={40} y={19.5} w={46} h={3} o={0.3} />
            <Bar x={89} y={19.5} w={20} h={3} o={0.3} />
            <Bar x={40} y={25.5} w={28} h={3} o={0.3} />
            <rect x={72} y={24.5} width={50} height={5} fill={`url(#${id}-hatch)`} />
            {/* le classement : le message rangé dans son dossier */}
            {[0, 1, 2].map((i) => {
              const on = i === 1
              return (
                <g key={i}>
                  <rect x={134} y={9 + i * 8.5} width={48} height={7} fill={on ? TINT : 'none'} stroke={on ? MINT : LINE_FAINT} />
                  <rect x={137} y={11 + i * 8.5} width={3} height={3} fill={on ? WHITE : STEEL} opacity={on ? 1 : 0.5} />
                  <Bar x={143} y={11.2 + i * 8.5} w={[18, 22, 14][i]} h={2.6} o={on ? 0.95 : 0.3} fill={on ? WHITE : MINT} />
                </g>
              )
            })}
            <line x1={126} x2={134} y1={21} y2={21} stroke={LINE_SOFT} />
            {/* les champs typés */}
            {FIELDS.map((f, i) => (
              <g key={i}>
                <rect x={f.x} y={FY} width={f.w} height={FH} fill={DEEP} stroke={MINT} />
                <rect x={f.x} y={FY} width={2} height={FH} fill={WHITE} />
                <Mono x={f.x + 6} y={FY + 7.6} size={5.2} fill={STEEL}>{labels[i]}</Mono>
                <text x={f.x + 6} y={FY + 18} className="iso-ui" fontSize={8.6} fill={WHITE}>{values[i]}</text>
              </g>
            ))}
          </Box>
          {l2.map(([gx, gy]) => <Node key={`n${gx}-${gy}`} at={[gx, gy, ZR]} />)}
          <Tag at={[0, 62, ZR]} to={-62} anchor="end">{t.read}</Tag>
          <Step at={[PW, 0, ZR]} n="02" />

          {/* les mots clés levés à la verticale, du message aux champs */}
          {FIELDS.map((_, i) => (
            <g key={i}>
              <Guide a={[mids[i], YK, ZB + 2.5]} b={[mids[i], YK, ZR]} color={MINT} dash="2 2.5" />
              <Node at={[mids[i], YK, ZR]} r={2.8} fill={MINT} />
            </g>
          ))}

          {/* les champs se rassemblent, puis montent vers le brouillon */}
          {FIELDS.map((_, i) => <Guide key={i} a={[mids[i], FY, ZR]} b={[mids[i], BUS, ZR]} color={MINT} dash="0" />)}
          <Path list={[[mids[2], BUS, ZR], [RISE[0], BUS, ZR], [RISE[0], RISE[1], ZR], [RISE[0], RISE[1], Z3 + 7]]} arrow={false} />
          <Node at={[RISE[0], RISE[1], ZR]} r={2.6} fill={MINT} />
          {/* aplombs de la terrasse du haut */}
          <Guide a={[BT.x + BT.w, BT.y + BT.d, ZR]} b={[BT.x + BT.w, BT.y + BT.d, Z3 + 2]} />
          <Guide a={[DR.x, DR.y + DR.d, ZR]} b={[DR.x, DR.y + DR.d, Z3 + 2]} />
        </g>

        {/* Couche 3 : le brouillon à relire, la personne, puis seulement l'envoi */}
        <g className="iso-l3">
          <Box x={DR.x} y={DR.y} z={Z3} w={DR.w} d={DR.d} h={H3} top={CARD} stroke={MINT}>
            <Mono x={6} y={11.5} size={7} fill={WHITE}>{t.quote}</Mono>
            <Bar x={58} y={6.5} w={14} h={2.6} o={0.35} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={6} y={16.4 + i * 6} width={2.8} height={2.8} fill={MINT} />
                <Bar x={12} y={16.6 + i * 6} w={[34, 22, 40][i]} h={2.4} o={0.55} />
                <Bar x={60} y={16.6 + i * 6} w={12} h={2.4} o={0.75} />
              </g>
            ))}
            <line x1={6} x2={72} y1={34.5} y2={34.5} stroke={MINT} opacity={0.4} />
            <rect x={6} y={36.5} width={reviewW} height={8.5} fill="none" stroke={MINT} strokeDasharray="2 1.5" />
            <Mono x={6 + reviewW / 2} y={42.7} size={5.4} fill={MINT} anchor="middle">{t.review}</Mono>
          </Box>

          {/* du brouillon à la personne : en pointillé, rien n'est encore parti */}
          <Path list={[[DR.x + DR.w, AV.cy, ZT], [AV.cx - AV.r - 1, AV.cy, ZT]]} />

          {/* la personne qui relit et valide */}
          <Disc cx={AV.cx} cy={AV.cy} z={Z3} r={AV.r} h={H3}>
            <text x={-3} y={0.5} className="iso-ui" fontSize={9} fill={WHITE} textAnchor="middle">{t.who}</text>
            <circle cx={9} cy={9} r={7} fill={MINT} stroke={INK} />
            <polyline points="5.6,9.2 8.1,11.9 12.6,6.4" fill="none" stroke={INK} strokeWidth={1.6} />
          </Disc>

          {/* après le OK seulement : le trait devient plein, le bouton s'allume */}
          <Path list={[[AV.cx + AV.r, AV.cy, ZT], [BT.x - 1, AV.cy, ZT]]} dash="0" />
          <Box x={BT.x} y={BT.y} z={Z3} w={BT.w} d={BT.d} h={BT.h} top={WHITE} left={STEEL} right={MINT} stroke={WHITE}>
            <polygon points="7,8.5 15,13 7,17.5 9,13" fill={INK} />
            <text x={(BT.w + 14) / 2} y={16} className="iso-ui" fontSize={8.4} fill={INK} textAnchor="middle">{t.send}</text>
          </Box>
          <Tag at={[AV.cx, AV.cy - AV.r, ZT]} to={-82}>{t.ok}</Tag>
          <Step at={[BT.x + BT.w, BT.y, Z3 + BT.h]} n="03" />
        </g>
      </g>
    </svg>
  )
}
