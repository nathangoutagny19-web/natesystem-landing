'use client'

import type { Lang } from '@/lib/i18n'
import { iso, pts, floorM, Box, Node, Guide, Path, Mono, Bar, Defs, useSvgId, LINE, LINE_SOFT, LINE_FAINT, WHITE, MINT, STEEL, SLATE, type P, type V3 } from './kit'

/* 4. Sites internet : la demande du site arrive dans l'outil, chez la personne qui la traite */

const W: Record<Lang, Record<string, string>> = {
  fr: { new: 'NOUVEAU', req1: 'NOUVELLE', req2: 'DEMANDE', requests: 'Demandes', sea: 'Une journée en mer', send: 'Envoyer', site: 'SITE WEB', tool: 'VOTRE OUTIL', owner: 'RESPONSABLE' },
  en: { new: 'NEW', req1: 'NEW', req2: 'REQUEST', requests: 'Requests', sea: 'A day at sea', send: 'Send', site: 'WEBSITE', tool: 'YOUR TOOL', owner: 'OWNER' },
  hu: { new: 'ÚJ', req1: 'ÚJ', req2: 'KÉRÉS', requests: 'Kérések', sea: 'Egy nap a tengeren', send: 'Küldés', site: 'WEBOLDAL', tool: 'AZ ÖN ESZKÖZE', owner: 'FELELŐS' },
}

/* La langue posée sur le dessus de la pile suit celle de la page. */
const STACK: Record<Lang, string[]> = {
  fr: ['FR', 'EN', 'ME'],
  en: ['EN', 'FR', 'ME'],
  hu: ['EN', 'FR', 'ME'],
}

const INK = '#010101'
const DEEP = '#0C1215'
const PANEL = '#13232A'

/* Le site : une pile de trois plaques, une par langue. */
const SW = 200, SD = 130, SZ = 84, SH = 3, GAP = 9
const TAB = { w: 26, d: 18, y0: 10, step: 30 }
/* L'outil, au sol. */
const TW = 190, TD = 126, TH = 4
const ROW = { v0: 33, h: 19, step: 22 }
/* Le bouton Envoyer part d'ici ; la première ligne de l'outil est posée sur la même droite. */
const SEND_X = 40
const EXIT_Y = SD + 12
const TX = SEND_X + 20
const TY = EXIT_Y - (ROW.v0 + ROW.h / 2)
/* La fiche de la personne qui traite, à droite de l'outil. */
const OWN = { u: TW + 16, v: ROW.v0 - 2, w: 78, d: 23 }

/** Une cote : un trait entre deux points du monde, fermé par deux butées. */
function Cote({ a, b, n }: { a: V3; b: V3; n: V3 }) {
  const tick = (q: V3): [P, P] => [iso(q[0] - n[0], q[1] - n[1], q[2]), iso(q[0] + n[0], q[1] + n[1], q[2])]
  const [a1, a2] = tick(a)
  const [b1, b2] = tick(b)
  const [ax, ay] = iso(...a)
  const [bx, by] = iso(...b)
  return (
    <g stroke={LINE_SOFT}>
      <line x1={ax} y1={ay} x2={bx} y2={by} />
      <line x1={a1[0]} y1={a1[1]} x2={a2[0]} y2={a2[1]} />
      <line x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} />
    </g>
  )
}

/** `viewBox` : un cadrage plus serré du même dessin (cartes Services, 13/12/2026). */
export function IsoWebsite({ lang, viewBox = '0 0 400 420' }: { lang: Lang; viewBox?: string }) {
  const id = useSvgId()
  const t = W[lang]
  const stack = STACK[lang]
  const zTop = SZ + SH
  const zTool = TH
  const rowY = EXIT_Y
  const [lx, ly] = iso(SEND_X, EXIT_Y, (zTop + zTool) / 2)
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <g transform="translate(178 135)">
        {/* L'outil, au sol */}
        <g className="iso-l1">
          {/* l'emprise du site, reportée au sol */}
          <polygon points={pts([iso(0, 0, 0), iso(SW, 0, 0), iso(SW, SD, 0), iso(0, SD, 0)])} fill={`url(#${id}-dots)`} stroke={LINE_FAINT} strokeDasharray="2 3" />

          <Box x={TX} y={TY} z={0} w={TW} d={TD} h={TH} top={DEEP}>
            {/* en-tête */}
            <rect x="0" y="0" width={TW} height="21" fill="#111D22" />
            <line x1="0" y1="21" x2={TW} y2="21" stroke={LINE_SOFT} />
            <rect x="9" y="7" width="7" height="7" fill={MINT} />
            <text x="21" y="14.2" className="iso-ui" fontSize="9" fill={WHITE}>{t.requests}</text>
            <rect x="112" y="6" width="50" height="9" fill="none" stroke={LINE_SOFT} />
            <Bar x={116} y={9.2} w={18} h={2.4} o={0.3} />
            <rect x="167" y="6" width="14" height="9" fill={SLATE} />
            {/* têtes de colonnes */}
            <Bar x={22} y={25.5} w={22} h={2} o={0.28} />
            <Bar x={98} y={25.5} w={16} h={2} o={0.28} />
            <Bar x={158} y={25.5} w={14} h={2} o={0.28} />
            {/* la lueur sous la demande qui vient d'arriver */}
            <rect x="14" y={ROW.v0 + 1} width={TW - 28} height={ROW.h - 2} fill={MINT} opacity="0.22" filter={`url(#${id}-soft)`} />
            {[0, 1, 2, 3].map((i) => {
              const y = ROW.v0 + i * ROW.step
              const fresh = i === 0
              const chipW = [0, 30, 24, 30][i]
              return (
                <g key={i}>
                  <rect x="8" y={y} width={TW - 16} height={ROW.h} fill={fresh ? PANEL : '#0E181C'} stroke={fresh ? MINT : LINE_FAINT} />
                  {fresh && <rect x="8" y={y} width="2.5" height={ROW.h} fill={MINT} />}
                  <rect x="15" y={y + 7} width="5" height="5" fill={fresh ? WHITE : 'none'} stroke={fresh ? WHITE : LINE_SOFT} />
                  <Bar x={26} y={y + 5} w={[50, 58, 42, 54][i]} o={fresh ? 0.9 : 0.5} />
                  <Bar x={26} y={y + 11.5} w={[34, 28, 36, 24][i]} h={2.4} o={fresh ? 0.45 : 0.24} />
                  {fresh ? (
                    <>
                      <rect x="98" y={y + 4.5} width={lang === 'fr' ? 39 : 22} height="10" fill={WHITE} />
                      <Mono x={101.5} y={y + 11.6} size={5.4} fill={INK}>{t.new}</Mono>
                    </>
                  ) : (
                    <rect x="98" y={y + 5.5} width={chipW} height="8" fill={i === 2 ? `url(#${id}-hatch-strong)` : 'none'} stroke={LINE_SOFT} />
                  )}
                  <circle cx="166" cy={y + ROW.h / 2} r="6.5" fill={fresh ? WHITE : '#13232A'} stroke={fresh ? WHITE : LINE_SOFT} />
                  {fresh ? (
                    <text x="166" y={y + ROW.h / 2 + 2.1} textAnchor="middle" className="iso-ui" fontSize="5.8" fontWeight="500" fill={INK}>AM</text>
                  ) : (
                    <Bar x={163} y={y + ROW.h / 2 - 1.2} w={6} h={2.4} o={0.35} />
                  )}
                </g>
              )
            })}
            {/* de la demande à la personne qui la traite */}
            <line x1="172.5" y1={ROW.v0 + ROW.h / 2} x2={OWN.u} y2={ROW.v0 + ROW.h / 2} stroke={MINT} />
          </Box>

          {/* la personne qui traite */}
          <Box x={TX + OWN.u} y={TY + OWN.v} z={0} w={OWN.w} d={OWN.d} h={TH} top={PANEL} stroke={MINT}>
            <circle cx="12.5" cy={OWN.d / 2} r="7.5" fill={WHITE} />
            <text x="12.5" y={OWN.d / 2 + 2.4} textAnchor="middle" className="iso-ui" fontSize="6.6" fontWeight="500" fill={INK}>AM</text>
            <Mono x={24.5} y={10} size={5.4} fill={MINT}>{t.owner}</Mono>
            <Bar x={24.5} y={13.6} w={34} h={2.6} o={0.5} />
            <Bar x={24.5} y={18} w={22} h={2.2} o={0.25} />
          </Box>

          {/* cote de l'outil, le long de son bord avant */}
          <Cote a={[TX, TY + TD + 9, 0]} b={[TX + TW, TY + TD + 9, 0]} n={[0, 4, 0]} />
          <g transform={floorM(TX, TY + TD, 0)}>
            <Mono x={TW / 2} y={20.5} size={7} anchor="middle" fill={STEEL}>{t.tool}</Mono>
          </g>

          <Node at={[TX, TY, zTool]} />
          <Node at={[TX + TW, TY, zTool]} />
          <Node at={[TX + TW, TY + TD, zTool]} />
          <Node at={[TX, TY + TD, zTool]} />
          <Node at={[0, SD, 0]} r={2.4} fill={STEEL} />
          <Node at={[SW, 0, 0]} r={2.4} fill={STEEL} />
        </g>

        {/* Le site, en l'air : trois plaques, une par langue */}
        <g className="iso-l3">
          <Guide a={[0, SD, 0]} b={[0, SD, SZ]} />
          <Guide a={[SW, 0, 0]} b={[SW, 0, SZ]} />

          {[2, 1].map((i) => (
            <g key={i}>
              <Box x={0} y={0} z={SZ - i * GAP} w={SW} d={SD} h={2} top="#0E181C" stroke={LINE_SOFT} />
              <Box x={SW} y={TAB.y0 + i * TAB.step} z={SZ - i * GAP} w={TAB.w} d={TAB.d} h={2} top={DEEP} stroke={LINE_SOFT}>
                <Mono x={TAB.w / 2} y={11.6} size={7} anchor="middle" fill={STEEL}>{stack[i]}</Mono>
              </Box>
            </g>
          ))}

          <Box x={SW} y={TAB.y0} z={SZ} w={TAB.w} d={TAB.d} h={SH} top={PANEL} stroke={MINT}>
            <Mono x={TAB.w / 2} y={11.6} size={7} anchor="middle" fill={WHITE}>{stack[0]}</Mono>
          </Box>
          <Box x={0} y={0} z={SZ} w={SW} d={SD} h={SH}>
            {/* barre du navigateur */}
            <rect x="0" y="0" width={SW} height="10" fill="#13232A" />
            <line x1="0" y1="10" x2={SW} y2="10" stroke={LINE_SOFT} />
            {[0, 1, 2].map((i) => <rect key={i} x={5 + i * 6} y="3.5" width="3" height="3" fill={LINE_SOFT} />)}
            <rect x="52" y="2.5" width="96" height="5" fill={DEEP} stroke={LINE_FAINT} />
            <Bar x={56} y={4} w={30} h={2} o={0.3} />
            {/* menu : logo, liens, langues */}
            <rect x="8" y="14" width="6" height="6" fill={MINT} />
            <Bar x={18} y={15.6} w={22} h={2.8} o={0.75} />
            <Bar x={98} y={15.8} w={14} h={2.4} o={0.35} />
            <Bar x={117} y={15.8} w={18} h={2.4} o={0.35} />
            <Bar x={140} y={15.8} w={12} h={2.4} o={0.35} />
            <rect x="162" y="13.5" width="9" height="7" fill={WHITE} />
            <rect x="172" y="13.5" width="9" height="7" fill="none" stroke={LINE_SOFT} />
            <rect x="182" y="13.5" width="9" height="7" fill="none" stroke={LINE_SOFT} />
            {/* le visuel d'ouverture */}
            <rect x="8" y="25" width="184" height="46" fill="#162329" stroke={LINE_SOFT} />
            <rect x="112" y="25" width="80" height="46" fill={`url(#${id}-hatch)`} />
            <line x1="112" y1="25" x2="112" y2="71" stroke={LINE_FAINT} />
            <line x1="112" y1="54" x2="192" y2="54" stroke={LINE_SOFT} />
            <circle cx="168" cy="43" r="7" fill="#162329" stroke={STEEL} />
            <Bar x={16} y={31} w={20} h={2.2} o={0.4} fill={STEEL} />
            <text x="16" y="45" className="iso-ui" fontSize="10" fill={WHITE}>{t.sea}</text>
            <Bar x={16} y={51} w={74} h={2.8} o={0.45} />
            <Bar x={16} y={57} w={56} h={2.8} o={0.45} />
            <Bar x={16} y={63} w={30} h={2.8} o={0.25} />
            {/* le formulaire de demande */}
            <rect x="8" y="77" width="102" height="47" fill={PANEL} stroke={LINE} />
            <Bar x={14} y={81.5} w={26} h={2.4} o={0.6} />
            <rect x="14" y="87" width="43" height="11" fill={DEEP} stroke={LINE_SOFT} />
            <rect x="61" y="87" width="43" height="11" fill={DEEP} stroke={LINE_SOFT} />
            <Bar x={18} y={91.2} w={24} h={2.6} o={0.7} />
            <Bar x={65} y={91.2} w={14} h={2.6} o={0.7} />
            <rect x="96" y="90" width="5" height="5" fill="none" stroke={LINE_SOFT} />
            <rect x="14" y="103" width="52" height="15" fill={WHITE} />
            <text x={SEND_X} y="113.4" textAnchor="middle" className="iso-ui" fontSize="7.6" fontWeight="500" fill={INK}>{t.send}</text>
            <rect x="72" y="107.5" width="6" height="6" fill="none" stroke={LINE_SOFT} />
            <Bar x={82} y={109} w={20} h={2.4} o={0.3} />
            {/* deux cartes à côté */}
            {[0, 1].map((i) => (
              <g key={i}>
                <rect x={118 + i * 39} y="77" width="35" height="47" fill="#0E181C" stroke={LINE_SOFT} />
                <rect x={118 + i * 39} y="77" width="35" height="22" fill={`url(#${id}-hatch${i === 0 ? '-strong' : ''})`} opacity={i === 0 ? 0.55 : 1} />
                <line x1={118 + i * 39} y1="99" x2={153 + i * 39} y2="99" stroke={LINE_FAINT} />
                <Bar x={123 + i * 39} y={104} w={22} h={2.6} o={0.6} />
                <Bar x={123 + i * 39} y={109.5} w={16} h={2.2} o={0.3} />
                <rect x={123 + i * 39} y="115" width="12" height="4.5" fill="none" stroke={LINE_SOFT} />
              </g>
            ))}
          </Box>

          {/* cote du site, le long de son bord arrière */}
          <Cote a={[0, -9, zTop]} b={[SW, -9, zTop]} n={[0, 4, 0]} />
          <g transform={floorM(0, 0, zTop)}>
            <Mono x={SW / 2} y={-13} size={7} anchor="middle" fill={STEEL}>{t.site}</Mono>
          </g>

          <Node at={[0, 0, zTop]} />
          <Node at={[SW, 0, zTop]} />
          <Node at={[SW, SD, zTop]} />
          <Node at={[0, SD, zTop]} />
        </g>

        {/* Le chemin de la demande : du bouton Envoyer à la première ligne de l'outil */}
        <g className="iso-l2">
          <Path list={[[SEND_X, 118, zTop], [SEND_X, EXIT_Y, zTop], [SEND_X, EXIT_Y, zTool], [TX + 8, rowY, zTool]]} color={MINT} />
          <Node at={[SEND_X, 118, zTop]} r={2.6} fill={MINT} />
          <Node at={[SEND_X, EXIT_Y, zTop]} fill={MINT} />
          <Node at={[SEND_X, EXIT_Y, zTool]} fill={MINT} />
          <line x1={lx} y1={ly} x2={lx + 7} y2={ly} stroke={MINT} />
          <Mono x={lx + 11} y={ly - 1.6} size={7} fill={MINT}>{t.req1}</Mono>
          <Mono x={lx + 11} y={ly + 7.6} size={7} fill={MINT}>{t.req2}</Mono>
        </g>
      </g>
    </svg>
  )
}
