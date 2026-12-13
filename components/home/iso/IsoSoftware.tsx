'use client'

import type { Lang } from '@/lib/i18n'
import {
  iso, pts, wallXM, wallYM, Box, Node, Guide, Path, Mono, Bar, Defs, useSvgId,
  LINE, LINE_SOFT, LINE_FAINT, WHITE, MINT, STEEL, SLATE, type P, type V3,
} from './kit'

/* 1. Logiciels métier : une base, une application, et la demande qui devient devis puis facture */

const W: Record<Lang, Record<string, string>> = {
  fr: { app: 'APPLICATION', data: 'DONNÉES · UE', rates: 'VOS TARIFS', invoice: 'FACTURE', paid: 'PAYÉE', quote: 'DEVIS', requests: 'Demandes', fresh: 'NOUVELLE' },
  en: { app: 'APPLICATION', data: 'DATA · EU', rates: 'YOUR RATES', invoice: 'INVOICE', paid: 'PAID', quote: 'QUOTE', requests: 'Requests', fresh: 'NEW' },
  hu: { app: 'ALKALMAZÁS', data: 'ADATOK · EU', rates: 'ÁRAK', invoice: 'SZÁMLA', paid: 'FIZETVE', quote: 'AJÁNLAT', requests: 'Kérések', fresh: 'ÚJ' },
}

const INK = '#162329'
const TINT = 'rgba(219,234,229,0.10)'

/* Le monde : un socle de données, le plan de l'application, deux documents en marches. */
const PW = 196, PD = 128
const DH = 12                 // épaisseur du socle de données
const Z1 = 44, AH = 4         // l'application
const ZA = Z1 + AH            // dessus de l'application
const ZQ = 96, ZF = 112, CH = 2.5
const QX = 10, FX = 122, CY = 4, CW = 66, CD = 42
const GUT = 38                // la gouttière du fil des demandes
const ROW0 = 33, ROWH = 22

/** Un tableau de la base, dessiné à plat. */
function Table({ x, y, w, h, rows, cols, k }: { x: number; y: number; w: number; h: number; rows: number; cols: number[]; k?: boolean }) {
  const rh = (h - 6) / rows
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill="#111D22" stroke={LINE_SOFT} />
      <rect width={w} height={6} fill={k ? MINT : SLATE} opacity={k ? 0.9 : 0.7} />
      {Array.from({ length: rows - 1 }, (_, r) => (
        <line key={r} x1={0} x2={w} y1={6 + (r + 1) * rh} y2={6 + (r + 1) * rh} stroke={LINE_FAINT} />
      ))}
      {cols.map((c) => <line key={c} x1={c} x2={c} y1={6} y2={h} stroke={LINE_FAINT} />)}
      {Array.from({ length: rows }, (_, r) => (
        <rect key={r} x={3} y={6 + r * rh + rh / 2 - 1} width={Math.min(cols[0] - 6, 10 - (r % 2) * 3)} height={2} fill={MINT} opacity={0.4} />
      ))}
    </g>
  )
}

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

/** Lignes d'un document : libellé à gauche, montant à droite, puis le total. */
function DocLines({ ink, strong, rows, rule }: { ink: string; strong: string; rows: number[]; rule: number }) {
  return (
    <>
      <Bar x={48} y={6.5} w={12} h={2.6} o={0.35} fill={ink} />
      {rows.map((w, i) => (
        <g key={i}>
          <Bar x={6} y={16.5 + i * 5.5} w={w} h={2.4} o={0.5} fill={ink} />
          <Bar x={50} y={16.5 + i * 5.5} w={10} h={2.4} o={0.75} fill={ink} />
        </g>
      ))}
      <line x1={6} x2={60} y1={rule} y2={rule} stroke={ink} opacity={0.45} />
      <rect x={42} y={rule + 3} width={18} height={4} fill={strong} />
    </>
  )
}

/** `viewBox` : un cadrage plus serré du même dessin (cartes Services, 13/12/2026). */
export function IsoSoftware({ lang, viewBox = '0 0 400 320' }: { lang: Lang; viewBox?: string }) {
  const id = useSvgId()
  const t = W[lang]
  const paidW = 9 + t.paid.length * 4.35
  const sel = ROW0 + ROWH            // la ligne choisie : la deuxième
  const selMid = sel + ROWH / 2
  const corners: P[] = [[0, 0], [PW, 0], [PW, PD], [0, PD]]
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <g transform="translate(167 127)">
        {/* ombre portée au sol */}
        <polygon points={pts([iso(10, 10, 0), iso(PW + 10, 10, 0), iso(PW + 10, PD + 10, 0), iso(10, PD + 10, 0)])} fill="#010101" opacity={0.55} filter={`url(#${id}-soft)`} />

        {/* Couche 1 : la base de données, un socle épais */}
        <g className="iso-l1">
          <Box x={0} y={0} z={0} w={PW} d={PD} h={DH} top="#0C1215">
            <rect width={PW} height={PD} fill={`url(#${id}-dots)`} />
            {/* les tables, dans la bande que l'application laisse voir */}
            <Table x={8} y={101} w={46} h={21} rows={3} cols={[16, 32]} />
            <Table x={64} y={101} w={46} h={21} rows={3} cols={[18, 34]} />
            <Table x={120} y={101} w={36} h={21} rows={3} cols={[14]} />
            <Table x={168} y={12} w={22} h={70} rows={8} cols={[12]} k />
            {/* les liens entre les tables */}
            <polyline points="54,111 64,111" fill="none" stroke={LINE} />
            <polyline points="110,111 120,111" fill="none" stroke={LINE} />
            <polyline points="156,111 179,111 179,82" fill="none" stroke={LINE} strokeDasharray="2 2" />
            <rect x={177.5} y={109.5} width={3} height={3} fill={MINT} />
          </Box>
          {/* face avant gauche : joint, grille d'aération, voyants */}
          <g transform={wallXM(0, PD, DH)}>
            <line x1={0} x2={PW} y1={6} y2={6} stroke={LINE_FAINT} />
            <rect x={10} y={2.5} width={64} height={7} fill={`url(#${id}-hatch)`} stroke={LINE_FAINT} />
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={86 + i * 9} y={4.5} width={5} height={3} fill={SLATE} opacity={0.55} />)}
            <rect x={PW - 22} y={4.5} width={3} height={3} fill={MINT} />
            <rect x={PW - 15} y={4.5} width={3} height={3} fill={STEEL} opacity={0.7} />
            <rect x={PW - 8} y={4.5} width={3} height={3} fill={SLATE} />
          </g>
          {/* face avant droite */}
          <g transform={wallYM(PW, PD, DH)}>
            <line x1={0} x2={PD} y1={6} y2={6} stroke={LINE_FAINT} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={10 + i * 9} y={4.5} width={5} height={3} fill={SLATE} opacity={0.45} />)}
            <rect x={PD - 34} y={2.5} width={26} height={7} fill={`url(#${id}-hatch)`} stroke={LINE_FAINT} />
          </g>
          {/* cote le long du bord avant droit */}
          <Guide a={[PW + 12, 0, 0]} b={[PW + 12, PD, 0]} color={LINE_SOFT} dash="0" />
          <Guide a={[PW + 8, 0, 0]} b={[PW + 16, 0, 0]} color={LINE_SOFT} dash="0" />
          <Guide a={[PW + 8, PD, 0]} b={[PW + 16, PD, 0]} color={LINE_SOFT} dash="0" />
          <Node at={[PW + 12, PD / 2, 0]} r={2.2} fill={STEEL} />
          {/* guides d'éclaté entre la base et l'application */}
          {corners.map(([gx, gy]) => <Guide key={`${gx}-${gy}`} a={[gx, gy, DH]} b={[gx, gy, Z1 + 3]} />)}
          {corners.slice(1).map(([gx, gy]) => <Node key={`n${gx}-${gy}`} at={[gx, gy, DH]} r={2.4} fill={STEEL} />)}
          <Tag at={[22, PD, DH / 2]} to={116}>{t.data}</Tag>
          <Tag at={[179, 62, DH]} to={147}>{t.rates}</Tag>
        </g>

        {/* Couche 2 : l'application */}
        <g className="iso-l2">
          <Box x={0} y={0} z={Z1} w={PW} d={PD} h={AH}>
            {/* barre latérale */}
            <rect x={0} y={0} width={30} height={PD} fill="#0C1215" opacity={0.7} />
            <line x1={30} x2={30} y1={0} y2={PD} stroke={LINE_FAINT} />
            <rect x={7} y={7} width={10} height={10} fill={MINT} />
            <rect x={9.5} y={9.5} width={5} height={5} fill={INK} />
            <rect x={3} y={30} width={24} height={12} fill={TINT} />
            <rect x={3} y={30} width={1.6} height={12} fill={WHITE} />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect x={7} y={33.5 + i * 15} width={5} height={5} fill={i === 0 ? WHITE : STEEL} opacity={i === 0 ? 1 : 0.45} />
                <Bar x={15} y={34.7 + i * 15} w={i % 2 ? 8 : 10} h={2.6} o={i === 0 ? 0.95 : 0.3} fill={i === 0 ? WHITE : MINT} />
              </g>
            ))}
            <rect x={7} y={112} width={8} height={8} fill="none" stroke={LINE_SOFT} />

            {/* en-tête : titre, recherche, bouton principal */}
            <text x={46} y={17} className="iso-ui" fontSize={11} fill={WHITE}>{t.requests}</text>
            <rect x={112} y={7} width={36} height={11} fill="#0C1215" stroke={LINE_SOFT} />
            <rect x={116} y={10.5} width={4} height={4} fill="none" stroke={STEEL} />
            <Bar x={124} y={11.2} w={14} h={2.6} o={0.25} />
            <rect x={154} y={7} width={36} height={11} fill={WHITE} />
            <rect x={159} y={11.7} width={5} height={1.6} fill={INK} />
            <rect x={160.7} y={10} width={1.6} height={5} fill={INK} />
            <Bar x={168} y={11.2} w={16} h={2.6} o={0.85} fill={INK} />
            <line x1={30} x2={PW} y1={24} y2={24} stroke={LINE_SOFT} />
            {/* intitulés de colonnes */}
            <Bar x={52} y={27.2} w={18} h={2.2} o={0.28} />
            <Bar x={110} y={27.2} w={12} h={2.2} o={0.28} />
            <Bar x={146} y={27.2} w={14} h={2.2} o={0.28} />

            {/* le fil des demandes */}
            <line x1={GUT} x2={GUT} y1={ROW0 + ROWH / 2} y2={ROW0 + ROWH * 3.5} stroke={LINE_SOFT} />
            <rect x={44} y={sel + 1.5} width={148} height={ROWH - 3} fill={TINT} stroke={MINT} />
            <rect x={44} y={sel + 1.5} width={2} height={ROWH - 3} fill={WHITE} />
            {[0, 1, 2, 3].map((i) => {
              const y = ROW0 + i * ROWH
              const on = i === 1
              return (
                <g key={i}>
                  <line x1={44} x2={192} y1={y} y2={y} stroke={LINE_FAINT} />
                  {!on && <rect x={GUT - 2} y={y + ROWH / 2 - 2} width={4} height={4} fill={STEEL} />}
                  <Bar x={52} y={y + 6.5} w={[44, 50, 36, 46][i]} h={3.4} o={on ? 1 : 0.7} fill={on ? WHITE : MINT} />
                  <Bar x={52} y={y + 13} w={[28, 34, 30, 22][i]} h={2.4} o={0.32} />
                  <Bar x={110} y={y + 9.5} w={[20, 24, 18, 22][i]} h={2.8} o={on ? 0.7 : 0.38} />
                  {i === 0 && <><rect x={146} y={y + 5.5} width={42} height={11} fill="none" stroke={LINE_SOFT} /><Bar x={156} y={y + 9.7} w={22} h={2.6} o={0.45} /></>}
                  {on && <><rect x={146} y={y + 5.5} width={42} height={11} fill={WHITE} /><Mono x={167} y={y + 13.1} size={5.4} fill={INK} anchor="middle">{t.fresh}</Mono></>}
                  {i === 2 && <><rect x={146} y={y + 5.5} width={42} height={11} fill={SLATE} /><Bar x={155} y={y + 9.7} w={24} h={2.6} o={0.85} /></>}
                  {i === 3 && <><rect x={146} y={y + 5.5} width={42} height={11} fill={`url(#${id}-hatch-strong)`} stroke={LINE_SOFT} /></>}
                </g>
              )
            })}
            <line x1={44} x2={192} y1={ROW0 + 4 * ROWH} y2={ROW0 + 4 * ROWH} stroke={LINE_FAINT} />
          </Box>
          {corners.map(([gx, gy]) => <Node key={`a${gx}-${gy}`} at={[gx, gy, ZA]} />)}
          <Tag at={[0, 96, ZA]} to={-38}>{t.app}</Tag>

          {/* le parcours : la demande choisie remonte la gouttière, puis monte vers le devis */}
          <Path list={[[44, selMid, ZA], [GUT, selMid, ZA], [GUT, 20, ZA], [GUT, 20, ZQ + 8]]} arrow={false} />
          <Node at={[GUT, selMid, ZA]} r={3.4} fill={MINT} />
          <Node at={[GUT, 20, ZA]} r={2.6} fill={MINT} />
          {/* aplomb de la facture */}
          <Guide a={[FX + CW, CY, ZA]} b={[FX + CW, CY, ZF + 6]} />
        </g>

        {/* Couche 3 : le devis, puis la facture, une marche plus haut */}
        <g className="iso-l3">
          <Box x={QX} y={CY} z={ZQ} w={CW} d={CD} h={CH} top="#13232A" stroke={MINT}>
            <Mono x={6} y={11.5} size={7} fill={WHITE}>{t.quote}</Mono>
            <DocLines ink={MINT} strong={WHITE} rows={[30, 22, 26]} rule={33} />
            <Bar x={6} y={36.7} w={14} h={2.6} o={0.5} />
          </Box>
          {/* du devis à la facture */}
          <Path list={[[QX + CW, 25, ZQ + CH], [94, 25, ZQ + CH], [94, 25, ZF + CH], [FX - 1, 25, ZF + CH]]} />
          <Node at={[QX + CW, 25, ZQ + CH]} r={2.8} fill={MINT} />
          <Box x={FX} y={CY} z={ZF} w={CW} d={CD} h={CH} top={WHITE} left={STEEL} right={MINT} stroke={WHITE}>
            <Mono x={6} y={11.5} size={7} fill={INK}>{t.invoice}</Mono>
            <DocLines ink={INK} strong={INK} rows={[28, 22]} rule={28} />
            <rect x={6} y={31} width={paidW} height={8} fill={INK} />
            <Mono x={6 + paidW / 2} y={36.9} size={5.4} fill={WHITE} anchor="middle">{t.paid}</Mono>
          </Box>
        </g>
      </g>
    </svg>
  )
}
