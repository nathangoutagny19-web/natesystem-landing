'use client'

import type { Lang } from '@/lib/i18n'
import { iso, pts, floorM, wallXM, Box, Node, Guide, Mono, Bar, Defs, useSvgId, LINE, LINE_SOFT, LINE_FAINT, WHITE, MINT, STEEL, SLATE, type P, type V3 } from './kit'

/* 6. Branding : le signe tracé sur la charte, ses couleurs et sa typographie, puis ses déclinaisons */

const W: Record<Lang, Record<string, string>> = {
  fr: { guide: 'CHARTE GRAPHIQUE', logo: 'LOGO', colors: 'COULEURS', type: 'TYPOGRAPHIE', apps: 'DÉCLINAISONS' },
  en: { guide: 'BRAND GUIDELINES', logo: 'LOGO', colors: 'COLORS', type: 'TYPOGRAPHY', apps: 'APPLICATIONS' },
  hu: { guide: 'ARCULATI KÉZIKÖNYV', logo: 'LOGÓ', colors: 'SZÍNEK', type: 'TIPOGRÁFIA', apps: 'ALKALMAZÁSOK' },
}

const INK = '#010101'
const NIGHT = '#162329'
const DEEP = '#0C1215'
const PANEL = '#13232A'

/* La charte, au sol : une planche épaisse, le signe tracé au centre. */
const SW = 190, SD = 140, SH = 6
const MX = SW / 2, MY = SD / 2 // le centre du signe : l'axe de toute la pile passe ici
const X = 16 // le module : le signe fait 4 X, sa zone de protection 1 X
/* Les fondations, au milieu : deux plaques décalées de part et d'autre de l'axe. */
const Z1 = 100, PH = 3
const CP = { x: 11, y: 78, w: 76, d: 50 }
const TP = { x: 107, y: 12, w: 76, d: 50 }
const ZP = Z1 + PH
/* Les déclinaisons, en haut. */
const Z2 = 184
const CARD = { w: 56, d: 34, mu: 28, mv: 13, h: 2 }
const CX = MX - CARD.mu, CY = MY - CARD.mv // le signe de la carte tombe sur l'axe
const DOC = { x: 18, y: 96, w: 42, d: 60 }
const PHN = { x: 134, y: 42, w: 36, h: 66, t: 4 }
const TILE = 2
/* Les aplombs : de la couleur au courrier, de la typographie au téléphone. */
const GC: [number, number] = [49.5, 124]
const GT: [number, number] = [154, 51]

const SWATCH = [WHITE, MINT, STEEL, SLATE, NIGHT]

/** Le signe : une arche et un disque, tracés sur un module de 64, centrés sur l'origine. */
function Mark({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <path d="M-32 32V0A32 32 0 0 1 32 0V32H16V0A16 16 0 0 0 -16 0V32Z" />
      <circle cx="0" cy="24" r="8" />
    </g>
  )
}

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
export function IsoBranding({ lang, viewBox = '0 0 400 420' }: { lang: Lang; viewBox?: string }) {
  const id = useSvgId()
  const t = W[lang]
  const u0 = MX - 3 * X, v0 = MY - 3 * X // le coin de la zone de protection
  const grid = [1, 2, 3, 4, 5].map((i) => `M${u0 + i * X} ${v0}v${6 * X}M${u0} ${v0 + i * X}h${6 * X}`).join('')
  const pages = [SH / 3, (2 * SH) / 3]
  const [bx0, by] = iso(DOC.x, DOC.y, Z2 + 1.2)
  const [bx1] = iso(PHN.x, PHN.y + PHN.t, Z2)
  const brY = by - 14
  const [ax] = iso(MX, MY, 0)
  return (
    <svg viewBox={viewBox} className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <g transform="translate(182 210)">
        {/* La charte, au sol */}
        <g className="iso-l1">
          <Box x={0} y={0} z={0} w={SW} d={SD} h={SH} top={DEEP}>
            <rect x="4" y="4" width={SW - 8} height={SD - 8} fill="none" stroke={LINE_FAINT} />
            {/* la colonne de gauche : le chapitre, les tailles minimales */}
            <Mono x={9} y={15} size={6.2} fill={WHITE}>{t.logo}</Mono>
            <Bar x={9} y={19.5} w={24} h={2.4} o={0.4} />
            <Bar x={9} y={24.5} w={17} h={2.4} o={0.25} />
            <line x1="9" y1="118" x2="38" y2="118" stroke={LINE_SOFT} />
            <g transform="translate(15.5 108) scale(0.2)"><Mark fill={STEEL} /></g>
            <g transform="translate(28 110.8) scale(0.115)"><Mark fill={STEEL} /></g>
            <g transform="translate(35.5 112.6) scale(0.06)"><Mark fill={STEEL} /></g>
            <Bar x={9} y={123} w={20} h={2.2} o={0.25} />
            {/* la colonne de droite : les versions du signe */}
            <rect x="152" y="9" width="14" height="14" fill={WHITE} />
            <g transform="translate(159 16) scale(0.14)"><Mark fill={INK} /></g>
            <rect x="169" y="9" width="14" height="14" fill={NIGHT} stroke={LINE_SOFT} />
            <g transform="translate(176 16) scale(0.14)"><Mark fill={MINT} /></g>
            <rect x="152" y="26" width="14" height="14" fill={`url(#${id}-hatch-strong)`} stroke={LINE_SOFT} />
            <g transform="translate(159 33) scale(0.14)"><Mark fill={WHITE} /></g>
            <rect x="169" y="26" width="14" height="14" fill="none" stroke={LINE_SOFT} strokeDasharray="2 2" />
            <Bar x={152} y={45} w={31} h={2.2} o={0.3} />
            <Bar x={152} y={50} w={22} h={2.2} o={0.2} />
            <Bar x={152} y={123} w={31} h={2.2} o={0.25} />
            <Bar x={152} y={128} w={18} h={2.2} o={0.15} />

            {/* la zone de protection, hachurée, et la trame du module */}
            <path d={`M${u0} ${v0}h${6 * X}v${6 * X}h${-6 * X}zM${u0 + X} ${v0 + X}v${4 * X}h${4 * X}v${-4 * X}z`} fill={`url(#${id}-hatch)`} opacity="0.9" />
            <rect x={u0 + X} y={v0 + X} width={4 * X} height={4 * X} fill="#0E181C" />
            <path d={grid} stroke={LINE_FAINT} fill="none" />
            <rect x={u0} y={v0} width={6 * X} height={6 * X} fill="none" stroke={LINE} strokeDasharray="3 3" />
            <rect x={u0 + X} y={v0 + X} width={4 * X} height={4 * X} fill="none" stroke={LINE_SOFT} />
            {/* la lueur sous le signe */}
            <circle cx={MX} cy={MY} r="30" fill={MINT} opacity="0.2" filter={`url(#${id}-soft)`} />
            {/* le tracé : diagonales, axes, cercles */}
            <path d={`M${u0} ${v0}l${6 * X} ${6 * X}M${u0 + 6 * X} ${v0}l${-6 * X} ${6 * X}`} stroke={LINE_SOFT} strokeDasharray="2 3" fill="none" />
            <path d={`M${u0 - 5} ${MY}h${6 * X + 10}M${MX} ${v0 - 5}v${6 * X + 10}`} stroke={LINE_SOFT} strokeDasharray="6 2 1 2" fill="none" />
            <circle cx={MX} cy={MY} r={3 * X} fill="none" stroke={LINE_SOFT} strokeDasharray="2 3" />
            <g transform={`translate(${MX} ${MY})`}>
              <Mark fill={MINT} />
              <circle r={2 * X} fill="none" stroke={STEEL} />
              <circle r={X} fill="none" stroke={STEEL} />
              <circle cy="24" r="8" fill="none" stroke={NIGHT} />
              <path d="M-2.5 0h5M0 -2.5v5" stroke={INK} fill="none" />
            </g>
            {/* les cotes : 4 X pour le signe, 1 X pour sa marge */}
            <path d={`M${u0 + X} ${v0 + 6 * X + 7}h${4 * X}M${u0 + X} ${v0 + 6 * X + 4}v6M${u0 + 5 * X} ${v0 + 6 * X + 4}v6`} stroke={LINE_SOFT} fill="none" />
            <Mono x={MX} y={v0 + 6 * X + 16.5} size={5.4} anchor="middle" fill={STEEL}>4X</Mono>
            <path d={`M${u0} ${v0 - 7}h${X}M${u0} ${v0 - 10}v6M${u0 + X} ${v0 - 10}v6`} stroke={LINE_SOFT} fill="none" />
            <Mono x={u0 + X / 2} y={v0 - 10.5} size={5.4} anchor="middle" fill={STEEL}>X</Mono>
            <path d={`M${u0 + 6 * X + 7} ${v0 + X}v${4 * X}M${u0 + 6 * X + 4} ${v0 + X}h6M${u0 + 6 * X + 4} ${v0 + 5 * X}h6`} stroke={LINE_SOFT} fill="none" />
          </Box>
          {/* la tranche : les pages */}
          {pages.map((z) => (
            <polyline key={z} points={pts([iso(0, SD, z), iso(SW, SD, z), iso(SW, 0, z)])} fill="none" stroke={LINE_FAINT} />
          ))}

          {/* cote de la charte, le long de son bord avant */}
          <Cote a={[0, SD + 9, 0]} b={[SW, SD + 9, 0]} n={[0, 4, 0]} />
          <g transform={floorM(0, SD, 0)}>
            <Mono x={SW / 2} y={20.5} size={7} anchor="middle" fill={STEEL}>{t.guide}</Mono>
          </g>

          {[[u0 + X, v0 + X], [u0 + 5 * X, v0 + X], [u0 + 5 * X, v0 + 5 * X], [u0 + X, v0 + 5 * X]].map(([a, b]) => (
            <Node key={`${a}-${b}`} at={[a, b, SH]} r={2.4} fill={STEEL} />
          ))}
          <Node at={[MX, MY, SH]} r={2.6} fill={INK} />
          <Node at={[0, 0, SH]} />
          <Node at={[SW, 0, SH]} />
          <Node at={[SW, SD, SH]} />
          <Node at={[0, SD, SH]} />
        </g>

        {/* Les fondations : la palette et la typographie */}
        <g className="iso-l2">
          {/* l'axe : du signe tracé à la carte de visite */}
          <Guide a={[MX, MY, SH]} b={[MX, MY, ZP]} color={MINT} dash="3 3" />

          {/* la typographie */}
          <Box x={TP.x} y={TP.y} z={Z1} w={TP.w} d={TP.d} h={PH}>
            <path d={`M4 13.2h40M4 18h40M4 32h40`} stroke={LINE_SOFT} strokeDasharray="2 2" fill="none" />
            <path d="M44 13.2v18.8M42 13.2h4M42 32h4" stroke={LINE_SOFT} fill="none" />
            <text x="6" y="32" className="iso-ui" fontSize="26" fontWeight="300" fill={WHITE}>Aa</text>
            <text x="6" y="43.5" className="iso-ui" fontSize="5.4" fontWeight="300" letterSpacing="0.6" fill={STEEL}>ABCDEFGH</text>
            <text x="51" y="13" className="iso-ui" fontSize="6.4" fontWeight="300" fill={WHITE}>Light</text>
            <text x="51" y="22" className="iso-ui" fontSize="6.4" fontWeight="400" fill={STEEL}>Regular</text>
            <line x1="51" y1="26" x2="72" y2="26" stroke={LINE_FAINT} />
            <Bar x={51} y={29.5} w={21} h={4.2} o={0.7} />
            <Bar x={51} y={36.5} w={17} h={3} o={0.45} />
            <Bar x={51} y={42} w={21} h={2} o={0.3} />
          </Box>
          <Cote a={[TP.x + TP.w + 9, TP.y, ZP]} b={[TP.x + TP.w + 9, TP.y + TP.d, ZP]} n={[4, 0, 0]} />
          <g transform={`${floorM(TP.x + TP.w, TP.y + TP.d / 2, ZP)} rotate(-90)`}>
            <Mono x={0} y={20.5} size={7} anchor="middle" fill={STEEL}>{t.type}</Mono>
          </g>

          {/* la palette : cinq pavés, du plus clair au plus sombre */}
          <Box x={CP.x} y={CP.y} z={Z1} w={CP.w} d={CP.d} h={PH}>
            <path d="M25 31v4M64.6 31v4" stroke={LINE_SOFT} fill="none" />
            <Mono x={6} y={41.5} size={5.2} fill={MINT}>#DBEAE5</Mono>
            <Mono x={43} y={41.5} size={5.2} fill={STEEL}>#162329</Mono>
            <Bar x={6} y={44.5} w={16} h={1.8} o={0.25} />
            <Bar x={43} y={44.5} w={12} h={1.8} o={0.25} />
          </Box>
          {SWATCH.map((c, i) => (
            <Box key={c} x={CP.x + 6 + i * 13.2} y={CP.y + 7} z={ZP} w={11.6} d={22} h={5 - i * 0.7} top={c} left={i < 2 ? SLATE : '#0A1215'} right={i < 2 ? STEEL : '#0E181C'} stroke={i < 2 ? c : LINE} />
          ))}
          <Cote a={[CP.x, CP.y + CP.d + 9, ZP]} b={[CP.x + CP.w, CP.y + CP.d + 9, ZP]} n={[0, 4, 0]} />
          <g transform={floorM(CP.x, CP.y + CP.d, ZP)}>
            <Mono x={CP.w / 2} y={20.5} size={7} anchor="middle" fill={STEEL}>{t.colors}</Mono>
          </g>

          <Node at={[MX, MY, ZP]} fill={MINT} />
          <Node at={[GC[0], GC[1], ZP]} r={2.4} fill={STEEL} />
          <Node at={[GT[0], GT[1], ZP]} r={2.4} fill={STEEL} />
          <Node at={[CP.x, CP.y + CP.d, ZP]} />
          <Node at={[CP.x + CP.w, CP.y, ZP]} />
          <Node at={[TP.x, TP.y + TP.d, ZP]} />
          <Node at={[TP.x + TP.w, TP.y, ZP]} />
        </g>

        {/* Les déclinaisons : le courrier, la carte de visite, la publication */}
        <g className="iso-l3">
          <Guide a={[MX, MY, ZP]} b={[MX, MY, Z2]} color={MINT} dash="3 3" />
          <Guide a={[GC[0], GC[1], ZP]} b={[GC[0], GC[1], Z2]} />
          <Guide a={[GT[0], GT[1], ZP]} b={[GT[0], GT[1], Z2]} />

          {/* le courrier : deux feuilles */}
          <Box x={DOC.x + 4} y={DOC.y + 4} z={Z2 - 5} w={DOC.w} d={DOC.d} h={1.2} top="#0E181C" stroke={LINE_SOFT} />
          <Box x={DOC.x} y={DOC.y} z={Z2} w={DOC.w} d={DOC.d} h={1.2} top={PANEL}>
            <g transform="translate(9 10.5) scale(0.14)"><Mark fill={MINT} /></g>
            <Bar x={16.5} y={7.4} w={15} h={2.6} o={0.8} />
            <Bar x={16.5} y={11.6} w={9} h={1.8} o={0.35} />
            <line x1="4.5" y1="18.5" x2={DOC.w - 4.5} y2="18.5" stroke={LINE_SOFT} />
            <Bar x={4.5} y={23} w={14} h={2.2} o={0.55} />
            {[29, 33, 37, 41, 45].map((y, i) => <Bar key={y} x={4.5} y={y} w={[33, 30, 33, 27, 18][i]} h={1.8} o={0.3} />)}
            <path d="M4.5 51.5c3-4 5 3 8-1s4 2 7-1" stroke={MINT} fill="none" />
            <line x1="4.5" y1="55" x2={DOC.w - 4.5} y2="55" stroke={LINE_FAINT} />
            <Bar x={26} y={49} w={11.5} h={1.6} o={0.2} />
          </Box>

          {/* la carte de visite : une pile, le recto dessus */}
          {[2, 1].map((k) => (
            <Box key={k} x={CX + k * 4} y={CY + k * 4} z={Z2 - k * 4} w={CARD.w} d={CARD.d} h={CARD.h} top={k === 1 ? NIGHT : '#0E181C'} stroke={LINE_SOFT} />
          ))}
          <Box x={CX} y={CY} z={Z2} w={CARD.w} d={CARD.d} h={CARD.h} top={WHITE} left={SLATE} right={STEEL} stroke={WHITE}>
            <g transform={`translate(${CARD.mu} ${CARD.mv}) scale(0.24)`}><Mark fill={INK} /></g>
            <text x={CARD.mu} y="28.6" textAnchor="middle" className="iso-ui" fontSize="6" fontWeight="500" letterSpacing="1.1" fill={INK}>MAISON</text>
          </Box>

          {/* la publication : le téléphone debout sur son socle */}
          <Box x={PHN.x - 4} y={PHN.y - 6} z={Z2} w={PHN.w + 8} d={PHN.t + 12} h={TILE} top="#0E181C" stroke={LINE_SOFT}>
            <rect width={PHN.w + 8} height={PHN.t + 12} fill={`url(#${id}-hatch)`} />
          </Box>
          {[0, 1, 2, 3].map((k) => (
            <g key={k} transform={wallXM(PHN.x, PHN.y + (k * PHN.t) / 4, Z2 + TILE + PHN.h)}>
              <rect width={PHN.w} height={PHN.h} rx="6" fill="#060B0D" stroke={k === 0 ? LINE_SOFT : undefined} />
            </g>
          ))}
          <g transform={wallXM(PHN.x, PHN.y + PHN.t, Z2 + TILE + PHN.h)}>
            <rect width={PHN.w} height={PHN.h} rx="6" fill="#0E181C" stroke={LINE} />
            <rect x="2.5" y="2.5" width={PHN.w - 5} height={PHN.h - 5} rx="4" fill={DEEP} />
            <rect x="13.5" y="4.3" width="9" height="2" rx="1" fill="#060B0D" />
            <circle cx="8" cy="12" r="2.8" fill={WHITE} />
            <g transform="translate(8 12) scale(0.055)"><Mark fill={INK} /></g>
            <Bar x={12.8} y={10} w={12} h={1.8} o={0.75} />
            <Bar x={12.8} y={13} w={7} h={1.4} o={0.3} />
            <rect x="4.5" y="17.5" width="27" height="27" fill={MINT} />
            <g transform="translate(18 31) scale(0.26)"><Mark fill={NIGHT} /></g>
            {[0, 1, 2].map((i) => <rect key={i} x={5 + i * 5.5} y="47.5" width="3.2" height="3.2" fill="none" stroke={LINE_SOFT} />)}
            <Bar x={4.5} y={54} w={22} h={1.8} o={0.5} />
            <Bar x={4.5} y={57.5} w={14} h={1.8} o={0.25} />
          </g>

          <Node at={[DOC.x, DOC.y, Z2 + 1.2]} />
          <Node at={[DOC.x + DOC.w, DOC.y + DOC.d, Z2 + 1.2]} />
          <Node at={[CX, CY + CARD.d, Z2 + CARD.h]} />
          <Node at={[CX + CARD.w, CY, Z2 + CARD.h]} />

          {/* l'étiquette des déclinaisons */}
          <path d={`M${bx0.toFixed(2)} ${brY + 5}v-5H${(bx1 - 6).toFixed(2)}v5`} stroke={LINE_SOFT} fill="none" />
          <Mono x={ax} y={brY - 6} size={7} anchor="middle" fill={MINT}>{t.apps}</Mono>
        </g>
      </g>
    </svg>
  )
}
