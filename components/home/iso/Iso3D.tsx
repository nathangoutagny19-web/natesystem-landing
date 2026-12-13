'use client'

import type { Lang } from '@/lib/i18n'
import { iso, pts, floorM, wallXM, wallYM, Box, Node, Guide, Path, Mono, Bar, Defs, useSvgId, LINE, LINE_SOFT, LINE_FAINT, WHITE, MINT, STEEL, SLATE, type V3 } from './kit'

/* 5. Visualisation 3D : la tour, l'étage 4 sorti comme un tiroir, son plan coupé */

const W: Record<Lang, Record<string, string>> = {
  fr: { floor: 'ÉTAGE 4', units: '2 lots disponibles', free: 'DISPONIBLE', sold: 'VENDU' },
  en: { floor: 'FLOOR 4', units: '2 units available', free: 'AVAILABLE', sold: 'SOLD' },
  hu: { floor: '4. EMELET', units: '2 szabad lakás', free: 'SZABAD', sold: 'ELADVA' },
}

/* La géométrie, en unités du monde. */
const BW = 80 // emprise le long de x
const BD = 80 // emprise le long de y
const Z0 = 4 // le socle
const LOBBY = 28 // rez-de-chaussée double hauteur
const FH = 22 // hauteur d'étage
const N = 8 // étages au-dessus du rez-de-chaussée
const PULL = 4 // l'étage sorti
const OX = 172 // où l'étage sorti se pose, le long de x (au-delà de BW + BD : aucun recouvrement)
const BAY = 9.5 // trame du vitrage
const zOf = (k: number) => (k === 0 ? Z0 : Z0 + LOBBY + (k - 1) * FH)
const hOf = (k: number) => (k === 0 ? LOBBY : FH)
const H = zOf(N) + FH
const ZS = zOf(PULL) // le bas de l'étage sorti
const PLATE = 3 // épaisseur de dalle
const WALL = 4 // hauteur de coupe des murs du plan

/* Les tons : dessus clair, face droite moyenne, face gauche sombre. */
const F_LEFT = '#0A1215'
const F_RIGHT = '#0E181C'
const F_TOP = '#13232A'
const INK = '#162329'

const poly = (list: V3[], props: React.SVGProps<SVGPolygonElement>) => <polygon points={pts(list.map((p) => iso(...p)))} {...props} />
const lit = (k: number, bay: number, face: number) => (k * 5 + bay * 3 + face * 2) % 7 === 0

/** Une façade à plat : bandeau de dalle, vitrage, trame de meneaux, quelques baies éclairées. */
function Facade({ k, h, face }: { k: number; h: number; face: 0 | 1 }) {
  const bays = Array.from({ length: 8 }, (_, i) => i)
  const glassTop = 4.5
  const glassH = h - glassTop - 1.5
  const mull = bays.map((i) => `M${2 + i * BAY} ${glassTop}v${glassH}`).join('') + `M78 ${glassTop}v${glassH}`
  return (
    <>
      <rect width={BW} height={h} fill={face ? F_RIGHT : F_LEFT} />
      <rect x="2" y={glassTop} width="76" height={glassH} fill={SLATE} opacity={face ? 0.4 : 0.2} />
      {bays.filter((i) => lit(k, i, face)).map((i) => (
        <rect key={i} x={2 + i * BAY} y={glassTop} width={BAY} height={glassH} fill={MINT} opacity={face ? 0.3 : 0.2} />
      ))}
      {k > 0 && <rect x={2 + 3 * BAY} y={glassTop} width={BAY} height={glassH} fill={face ? F_RIGHT : F_LEFT} />}
      {k === 0 && (
        <>
          {/* la mezzanine et, côté gauche, la porte d'entrée */}
          <path d={`M2 ${glassTop + 9}h76`} stroke={LINE_FAINT} fill="none" />
          {!face && <rect x={2 + 3 * BAY} y={glassTop + 9} width={BAY * 2} height={glassH - 9} fill={MINT} opacity="0.5" />}
        </>
      )}
      <path d={mull} stroke={LINE_FAINT} fill="none" />
      <rect width={BW} height="3" fill={STEEL} opacity={face ? 0.5 : 0.28} />
      <rect width={BW} height={h} fill="none" stroke={LINE_SOFT} />
    </>
  )
}

/** Deux balcons par étage : un sur chaque façade visible, dalle et garde-corps vitré. */
function Balconies({ ox, z, rail: rh = 8 }: { ox: number; z: number; rail?: number }) {
  const a = 2 + 5 * BAY, b = 2 + 7 * BAY // travées 5 et 6
  const ya = BD - b, yb = BD - a
  const zr = z + rh
  const rail = { fill: 'rgba(219,234,229,0.1)', stroke: LINE_SOFT }
  return (
    <g>
      <Box x={ox + a} y={BD} z={z} w={b - a} d={6} h={1.5} top={SLATE} left={INK} right={INK} stroke={LINE_SOFT} />
      {poly([[ox + b, BD, zr], [ox + b, BD + 6, zr], [ox + b, BD + 6, z + 1.5], [ox + b, BD, z + 1.5]], rail)}
      {poly([[ox + a, BD + 6, zr], [ox + b, BD + 6, zr], [ox + b, BD + 6, z + 1.5], [ox + a, BD + 6, z + 1.5]], rail)}
      <Box x={ox + BW} y={ya} z={z} w={6} d={yb - ya} h={1.5} top={SLATE} left={INK} right={INK} stroke={LINE_SOFT} />
      {poly([[ox + BW, yb, zr], [ox + BW + 6, yb, zr], [ox + BW + 6, yb, z + 1.5], [ox + BW, yb, z + 1.5]], rail)}
      {poly([[ox + BW + 6, ya, zr], [ox + BW + 6, yb, zr], [ox + BW + 6, yb, z + 1.5], [ox + BW + 6, ya, z + 1.5]], rail)}
    </g>
  )
}

function Level({ k }: { k: number }) {
  const z = zOf(k), h = hOf(k)
  return (
    <g>
      <g transform={wallXM(0, BD, z + h)}><Facade k={k} h={h} face={0} /></g>
      <g transform={wallYM(BW, BD, z + h)}><Facade k={k} h={h} face={1} /></g>
      {k > 0 && <Balconies ox={0} z={z} />}
    </g>
  )
}

/** Un arbre : ombre au sol, cône à deux tons. Un cercle horizontal de rayon r devient une ellipse 1,2247 r × 0,7071 r. */
function Tree({ at, r = 6, h = 17 }: { at: [number, number]; r?: number; h?: number }) {
  const [x, y] = iso(at[0], at[1], 0)
  const rx = r * 1.2247, ry = r * 0.7071
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
      <ellipse cx={rx * 0.5} cy={ry * 0.5} rx={rx} ry={ry} fill="#010101" opacity="0.45" />
      <path d={`M${-rx} -3L0 ${-h}L${rx} -3A${rx} ${ry} 0 0 1 ${-rx} -3Z`} fill={SLATE} stroke={LINE_SOFT} />
      <path d={`M${-rx} -3L0 ${-h}L0 ${ry - 3}A${rx} ${ry} 0 0 1 ${-rx} -3Z`} fill={INK} opacity="0.8" />
    </g>
  )
}

export function Iso3D({ lang }: { lang: Lang }) {
  const id = useSvgId()
  const t = W[lang]
  const below = Array.from({ length: PULL }, (_, k) => k)
  const above = Array.from({ length: N - PULL }, (_, i) => PULL + 1 + i)
  const zp = ZS + PLATE // le sol du plan
  const wall = { top: STEEL, left: F_LEFT, right: F_TOP, stroke: LINE_SOFT }
  const glass = { top: MINT, left: 'rgba(141,169,173,0.2)', right: 'rgba(141,169,173,0.3)', stroke: LINE_SOFT }
  const edge = (x: number, y: number, z1: number, z2: number) => <Guide a={[x, y, z1]} b={[x, y, z2]} color={LINE} dash="none" />
  const col = (x: number, y: number) => <Box x={x} y={y} z={ZS} w={3} d={3} h={FH} top={STEEL} left={SLATE} right={STEEL} stroke={LINE_SOFT} />

  /* Les points d'accroche à l'écran. */
  const [ux, uy] = iso(OX + 67, 30, zp) // le lot survolé
  const card = { x: 100, y: -122, w: 112, h: 50 }
  const scaleX = iso(0, BD, 0)[0] - 13

  return (
    <svg viewBox="0 0 400 420" className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <g transform="translate(135 268) scale(1.12)">
        {/* 1. Le terrain */}
        <g className="iso-l1">
          <g transform={floorM(-14, -14, 0)}>
            <rect width="114" height="118" fill={`url(#${id}-dots)`} stroke={LINE_SOFT} strokeDasharray="5 3" />
            <rect x="8" y="8" width="92" height="92" fill="#010101" opacity="0.4" />
            <rect x={14 + 2 + 3 * BAY} y="100" width={BAY * 2} height="18" fill={LINE_FAINT} stroke={LINE_FAINT} />
          </g>
          <Node at={[-14, -14, 0]} r={2.4} fill={STEEL} />
          <Node at={[100, -14, 0]} r={2.4} fill={STEEL} />
          <Node at={[100, 104, 0]} r={2.4} fill={STEEL} />
          <Node at={[-14, 104, 0]} r={2.4} fill={STEEL} />
          <Tree at={[-7, 96]} />
          <Tree at={[10, 97]} r={5} h={14} />
          <Tree at={[94, 97]} r={5} h={14} />
        </g>

        {/* 2. La tour, avec la place vide de l'étage 4 */}
        <g className="iso-l2">
          <Box x={-3} y={-3} z={0} w={BW + 6} d={BD + 6} h={Z0} top={F_TOP} left={F_LEFT} right={F_RIGHT} stroke={LINE_SOFT} />
          {below.map((k) => <Level key={k} k={k} />)}
          {/* l'auvent de l'entrée */}
          <Box x={2 + 3 * BAY - 2} y={BD} z={Z0 + 13} w={BAY * 2 + 4} d={8} h={1.5} top={STEEL} left={INK} right={INK} stroke={LINE_SOFT} />
          {edge(0, BD, Z0, ZS)}{edge(BW, BD, Z0, ZS)}{edge(BW, 0, Z0, ZS)}

          {/* la place vide : dalle éclairée, noyau et poteaux */}
          {poly([[0, 0, ZS], [BW, 0, ZS], [BW, BD, ZS], [0, BD, ZS]], { fill: F_TOP, stroke: MINT })}
          {poly([[0, 0, ZS], [BW, 0, ZS], [BW, BD, ZS], [0, BD, ZS]], { fill: MINT, opacity: 0.1 })}
          {col(0, 0)}
          <Box x={30} y={30} z={ZS} w={20} d={20} h={FH} top={F_TOP} left={F_LEFT} right={INK} stroke={LINE_SOFT} />
          {col(0, BD - 3)}{col(BW - 3, 0)}{col(BW - 3, BD - 3)}

          {above.map((k) => <Level key={k} k={k} />)}
          {edge(0, BD, ZS + FH, H)}{edge(BW, BD, ZS + FH, H)}{edge(BW, 0, ZS + FH, H)}

          {/* le toit : acrotère, local technique, édicule d'ascenseur, mât */}
          <Box x={0} y={0} z={H} w={BW} d={BD} h={3} top={STEEL} left={INK} right={SLATE} stroke={LINE} />
          <g transform={floorM(2.5, 2.5, H + 3)}>
            <rect width="75" height="75" fill={F_TOP} stroke={LINE_SOFT} />
            <rect width="75" height="75" fill={`url(#${id}-dots)`} />
            <path d="M8 52h30v16h-30zM8 60h30M18 52v16M28 52v16" fill="rgba(61,97,109,0.35)" stroke={LINE_SOFT} />
          </g>
          <Box x={12} y={10} z={H + 3} w={32} d={22} h={11} top={SLATE} left={F_LEFT} right={INK} stroke={LINE}>
            <rect x="4" y="4" width="24" height="14" fill={`url(#${id}-hatch)`} stroke={LINE_SOFT} />
          </Box>
          <g transform={wallXM(12, 32, H + 14)}>
            <path d="M4 3h24M4 5.5h24M4 8h24" stroke={LINE_SOFT} fill="none" />
          </g>
          <Box x={54} y={18} z={H + 3} w={14} d={14} h={7} top={SLATE} left={F_LEFT} right={INK} stroke={LINE} />
          <Guide a={[62, 60, H + 3]} b={[62, 60, H + 30]} color={LINE} dash="none" />
          <Node at={[62, 60, H + 30]} r={2.4} fill={MINT} />

          {/* l'échelle des niveaux */}
          <g>
            <line x1={scaleX} x2={scaleX} y1={iso(0, BD, Z0)[1]} y2={iso(0, BD, H)[1]} stroke={LINE_SOFT} />
            {Array.from({ length: N + 2 }, (_, k) => {
              const y = iso(0, BD, k > N ? H : zOf(k))[1]
              return <line key={k} x1={scaleX - 3} x2={scaleX + 3} y1={y} y2={y} stroke={LINE_SOFT} />
            })}
            {Array.from({ length: N + 1 }, (_, k) => {
              const y = iso(0, BD, zOf(k) + hOf(k) / 2)[1] + 2
              const on = k === PULL
              return <Mono key={k} x={scaleX - 7} y={y} size={on ? 6.6 : 5.2} fill={on ? WHITE : STEEL} anchor="end">{`0${k}`}</Mono>
            })}
            <line x1={scaleX + 3} x2={iso(0, BD, 0)[0] - 2} y1={iso(0, BD, ZS + FH / 2)[1]} y2={iso(0, BD, ZS + FH / 2)[1]} stroke={WHITE} />
          </g>

          {/* les guides du tiroir */}
          <Guide a={[BW, BD, ZS]} b={[OX - 3, BD, ZS]} />
          <Path list={[[BW + 4, 0, ZS], [OX - 5, 0, ZS]]} />
          <Node at={[BW, 0, ZS]} />
          <Node at={[BW, BD, ZS]} />
        </g>

        {/* 3. L'étage sorti : dalle, murs coupés, quatre lots */}
        <g className="iso-l3">
          <ellipse cx={iso(OX + 40, 40, ZS)[0]} cy={iso(OX + 40, 40, ZS)[1] + 16} rx="84" ry="44" fill={SLATE} opacity="0.3" filter={`url(#${id}-soft)`} />
          <Box x={OX} y={0} z={ZS} w={BW} d={BD} h={PLATE} top={F_TOP} left={INK} right={SLATE} stroke={LINE} />
          <Balconies ox={OX} z={ZS + 1.5} rail={5} />
          <g transform={floorM(OX, 0, zp)}>
            {/* deux vendus (hachurés), deux libres (menthe), dont celui qu'on survole (blanc) */}
            <path d="M2 2H39V30H30V39H2ZM50 41H78V78H41V50H50Z" fill={INK} />
            <path d="M2 2H39V30H30V39H2ZM50 41H78V78H41V50H50Z" fill={`url(#${id}-hatch-strong)`} />
            <path d="M2 41H30V50H39V78H2Z" fill={MINT} />
            <path d="M41 2H78V39H50V30H41Z" fill={WHITE} />
            {/* cloisons légères et débattements de portes */}
            <path d="M24 2V18H2M54 78V64H78" fill="none" stroke={STEEL} />
            <path d="M24 78V66H2M78 20H62V2" fill="none" stroke={SLATE} />
            <path d="M30 37H23A7 7 0 0 1 30 30M50 43H57A7 7 0 0 1 50 50" fill="none" stroke={STEEL} />
            <path d="M37 50V57A7 7 0 0 1 30 50M43 30V23A7 7 0 0 1 50 30" fill="none" stroke={SLATE} />
            <Mono x={6} y={30} size={6.6} fill={MINT}>4.1</Mono>
            <Mono x={44} y={14} size={6.6} fill="#010101">4.2</Mono>
            <Mono x={6} y={62} size={6.6} fill="#010101">4.3</Mono>
            <Mono x={58} y={58} size={6.6} fill={MINT}>4.4</Mono>
          </g>
          {/* les murs coupés, du fond vers l'avant */}
          <Box x={OX} y={0} z={zp} w={BW} d={2} h={WALL} {...wall} />
          <Box x={OX} y={0} z={zp} w={2} d={BD} h={WALL} {...wall} />
          <Box x={OX + 39} y={2} z={zp} w={2} d={28} h={WALL} {...wall} />
          <Box x={OX + 2} y={39} z={zp} w={28} d={2} h={WALL} {...wall} />
          <Box x={OX + 30} y={30} z={zp} w={20} d={20} h={WALL + 1} top={INK} left={F_LEFT} right={F_TOP} stroke={LINE}>
            <path d="M0 10H20M10 0V10M2 12.5H9M2 15H9M2 17.5H9M12 12L18 18M18 12L12 18" fill="none" stroke={LINE_SOFT} />
          </Box>
          <Box x={OX + 50} y={39} z={zp} w={28} d={2} h={WALL} {...wall} />
          <Box x={OX + 39} y={50} z={zp} w={2} d={28} h={WALL} {...wall} />
          <Box x={OX} y={BD - 2} z={zp} w={BW} d={2} h={WALL} {...glass} />
          <Box x={OX + BW - 2} y={0} z={zp} w={2} d={BD} h={WALL} {...glass} />
          <Node at={[OX, 0, zp + WALL]} />
          <Node at={[OX + BW, 0, zp + WALL]} />
          <Node at={[OX + BW, BD, zp + WALL]} />
          <Node at={[OX, BD, zp + WALL]} />

          {/* l'étiquette du lot survolé, et le curseur */}
          <line x1={ux} y1={card.y + card.h} x2={ux} y2={uy} stroke={WHITE} />
          <polygon points={pts([[ux, uy - 3.4], [ux + 3.4, uy], [ux, uy + 3.4], [ux - 3.4, uy]])} fill={WHITE} stroke="#010101" />
          <rect x={card.x} y={card.y} width={card.w} height={card.h} fill={WHITE} />
          <Mono x={card.x + 10} y={card.y + 14} size={6.4} fill={SLATE}>{t.floor}</Mono>
          <text x={card.x + 10} y={card.y + 29} className="iso-ui" fontSize="10" fill="#010101">{t.units}</text>
          <rect x={card.x + 10} y={card.y + 37} width="5" height="5" fill={SLATE} />
          <Bar x={card.x + 20} y={card.y + 38} w={34} fill={INK} o={0.5} />
          <Bar x={card.x + 58} y={card.y + 38} w={18} fill={INK} o={0.25} />
          <path transform={`translate(${(ux + 5).toFixed(2)} ${(uy + 3).toFixed(2)})`} d="M0 0V15L4.2 11.2L6.9 17.2L9.3 16.1L6.6 10.3H12Z" fill="#010101" stroke={WHITE} strokeLinejoin="round" />

          {/* la légende */}
          <g transform="translate(150 86)">
            <rect width="8" height="8" fill={MINT} />
            <Mono x={13} y={6.6} size={6.4} fill={MINT}>{t.free}</Mono>
            <rect y="14" width="8" height="8" fill={`url(#${id}-hatch-strong)`} stroke={LINE_SOFT} />
            <Mono x={13} y={20.6} size={6.4}>{t.sold}</Mono>
          </g>
        </g>
      </g>
    </svg>
  )
}
