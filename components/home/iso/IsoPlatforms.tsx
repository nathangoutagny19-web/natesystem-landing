'use client'

import type { Lang } from '@/lib/i18n'
import { iso, pts, floorM, Box, Node, Guide, Path, Mono, Bar, Defs, useSvgId, LINE, LINE_SOFT, LEFT, RIGHT, WHITE, MINT, STEEL, type P, type V3 } from './kit'

/* 3. Plateformes : votre outil au centre, un espace pour chacun.
 *
 * Le centre tient le dossier complet (le numéro du client y est lisible).
 * Trois espaces en sortent, chacun avec son format et ce qu'il lui faut :
 * le client accepte et paie, le propriétaire répond et retrouve son relevé,
 * le partenaire voit la mission, le numéro du client hachuré sous cadenas. */

const W: Record<Lang, Record<string, string>> = {
  fr: { accept: 'Accepter', client: 'CLIENT', hidden: 'N° CLIENT MASQUÉ', masked: 'MASQUÉ', no: 'Non', owner: 'PROPRIÉTAIRE', partner: 'PARTENAIRE', pay: 'Payer', tool: 'VOTRE OUTIL', visible: 'VISIBLE', yes: 'Oui' },
  en: { accept: 'Accept', client: 'CLIENT', hidden: 'CLIENT NO. HIDDEN', masked: 'HIDDEN', no: 'No', owner: 'OWNER', partner: 'PARTNER', pay: 'Pay', tool: 'YOUR TOOL', visible: 'VISIBLE', yes: 'Yes' },
  hu: { accept: 'Elfogadom', client: 'ÜGYFÉL', hidden: 'ÜGYFÉLSZÁM REJTVE', masked: 'REJTETT', no: 'Nem', owner: 'TULAJDONOS', partner: 'PARTNER', pay: 'Fizetés', tool: 'AZ ÖN ESZKÖZE', visible: 'LÁTHATÓ', yes: 'Igen' },
}

const DEEP = '#0A1215'
const INK = '#010101'

/* Le monde : le centre flotte au-dessus de l'origine, les espaces sont au sol. */
const HUB = { x: -40, y: -40, w: 80, d: 80, zLow: 56, hLow: 4, zTop: 72, hTop: 8 }
const CLIENT = { x: -30, y: 70, w: 60, d: 80 }
const OWNER = { x: 70, y: -30, w: 80, d: 60 }
const PARTNER = { x: 64, y: 64, w: 72, d: 72 }
const PH = 4 // épaisseur d'un espace

type Rect = { x: number; y: number; w: number; d: number }

/** Une cote : un trait au sol entre deux points, fermé par deux petits traits. */
function Cote({ a, b, tick }: { a: V3; b: V3; tick: V3 }) {
  const ends = [a, b].map((q) => [iso(q[0] - tick[0], q[1] - tick[1], q[2]), iso(q[0] + tick[0], q[1] + tick[1], q[2])] as [P, P])
  const [p1, p2] = [iso(...a), iso(...b)]
  return (
    <g stroke={LINE_SOFT}>
      <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />
      {ends.map(([s, e], i) => <line key={i} x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} stroke={LINE} />)}
    </g>
  )
}

/** Le tapis d'un espace : son emprise au sol, un peu plus large que lui. */
function Mat({ r, m = 5 }: { r: Rect; m?: number }) {
  const q = pts([iso(r.x - m, r.y - m, 0), iso(r.x + r.w + m, r.y - m, 0), iso(r.x + r.w + m, r.y + r.d + m, 0), iso(r.x - m, r.y + r.d + m, 0)])
  return <polygon points={q} fill="rgba(1,1,1,0.28)" stroke={LINE_SOFT} strokeDasharray="2 3" />
}

/** Un espace : une dalle épaisse, un bandeau d'en-tête numéroté, puis son écran. */
function Space({ r, n, children }: { r: Rect; n: string; children: React.ReactNode }) {
  return (
    <Box x={r.x} y={r.y} z={0} w={r.w} d={r.d} h={PH}>
      <rect x="0" y="0" width={r.w} height="10" fill={DEEP} stroke={LINE_SOFT} />
      <Mono x={5} y={7.2} size={5.2} fill={MINT}>{n}</Mono>
      {[0, 1, 2].map((i) => <rect key={i} x={r.w - 7 - i * 4} y="4" width="2.2" height="2.2" fill={STEEL} opacity={0.7} />)}
      {children}
    </Box>
  )
}

/** Un bouton à plat : plein (blanc) ou au trait. */
function Btn({ x, y, w, h = 11, label, solid }: { x: number; y: number; w: number; h?: number; label: string; solid?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={solid ? WHITE : 'rgba(219,234,229,0.06)'} stroke={solid ? WHITE : LINE} />
      <text x={x + w / 2} y={y + h / 2 + 2.2} className="iso-ui" fontSize="6.2" textAnchor="middle" fill={solid ? INK : WHITE}>{label}</text>
    </g>
  )
}

export function IsoPlatforms({ lang }: { lang: Lang }) {
  const id = useSvgId()
  const t = W[lang]
  const hx1 = HUB.x + HUB.w, hy1 = HUB.y + HUB.d
  const zHub = HUB.zTop + HUB.hTop

  /* Les points d'accroche des étiquettes, calculés sur les arêtes. */
  const hubTag = iso(HUB.x, HUB.y + 39, zHub)
  const clientTag = iso(CLIENT.x, CLIENT.y + 68, PH)
  const ownerTag = iso(OWNER.x + 68, OWNER.y, PH)
  const partnerTag = iso(PARTNER.x + PARTNER.w, PARTNER.y, PH)
  const fieldFrom = iso(PARTNER.x + 30, PARTNER.y + 59, PH)
  const fieldTo = iso(PARTNER.x + 30, PARTNER.y + 92, PH)

  return (
    <svg viewBox="0 0 400 320" className="iso" role="img" aria-hidden="true">
      <Defs id={id} />
      <g transform="translate(200 154)">
        {/* Le sol : l'emprise du centre, les tapis, les trois chemins */}
        <g className="iso-l1">
          <polygon points={pts([iso(HUB.x, HUB.y, 0), iso(hx1, HUB.y, 0), iso(hx1, hy1, 0), iso(HUB.x, hy1, 0)])} fill={INK} opacity="0.55" filter={`url(#${id}-soft)`} />
          <polygon points={pts([iso(HUB.x, HUB.y, 0), iso(hx1, HUB.y, 0), iso(hx1, hy1, 0), iso(HUB.x, hy1, 0)])} fill={`url(#${id}-dots)`} stroke={LINE_SOFT} strokeDasharray="3 3" />
          <Mat r={CLIENT} />
          <Mat r={OWNER} />
          <Mat r={PARTNER} />

          {/* Les aplombs du centre */}
          <Guide a={[HUB.x, hy1, 0]} b={[HUB.x, hy1, HUB.zLow]} />
          <Guide a={[hx1, HUB.y, 0]} b={[hx1, HUB.y, HUB.zLow]} />
          <Guide a={[0, 0, 0]} b={[0, 0, HUB.zLow]} color={MINT} dash="3 3" />

          {/* Du centre vers chacun */}
          <Path list={[[0, 0, 0], [0, CLIENT.y - 6, 0]]} />
          <Path list={[[0, 0, 0], [OWNER.x - 6, 0, 0]]} />
          <Path list={[[0, 0, 0], [PARTNER.x - 6, PARTNER.y - 6, 0]]} />
          <Node at={[0, hy1, 0]} r={2.2} fill={STEEL} />
          <Node at={[hx1, 0, 0]} r={2.2} fill={STEEL} />
          <Node at={[hx1, hy1, 0]} r={2.2} fill={STEEL} />
          <Node at={[0, 0, 0]} r={3.4} />

          {/* Les cotes */}
          <Cote a={[CLIENT.x, CLIENT.y + CLIENT.d + 12, 0]} b={[CLIENT.x + CLIENT.w, CLIENT.y + CLIENT.d + 12, 0]} tick={[0, 3, 0]} />
          <Cote a={[OWNER.x + OWNER.w + 12, OWNER.y, 0]} b={[OWNER.x + OWNER.w + 12, OWNER.y + OWNER.d, 0]} tick={[3, 0, 0]} />

          {/* La légende */}
          <g transform="translate(104 -112)">
            <rect x="0" y="0" width="6.5" height="6.5" fill={WHITE} />
            <Mono x={11} y={5.6} size={5.6} fill={MINT}>{t.visible}</Mono>
            <rect x="0" y="11.5" width="6.5" height="6.5" fill={DEEP} stroke={LINE} />
            <path d="M0 14.75 L3.25 11.5 M0 18 L6.5 11.5 M3.25 18 L6.5 14.75" fill="none" stroke={STEEL} />
            <Mono x={11} y={17.1} size={5.6}>{t.masked}</Mono>
          </g>
        </g>

        {/* Les trois espaces */}
        <g className="iso-l2">
          {/* 01 · le client : le devis, accepter, payer */}
          <Space r={CLIENT} n="01">
            <Bar x={6} y={15} w={22} h={3.4} o={0.95} fill={WHITE} />
            {[30, 24, 28].map((w, i) => (
              <g key={i}>
                <Bar x={6} y={23 + i * 6} w={w} h={2.6} o={0.42} />
                <Bar x={44} y={23 + i * 6} w={10} h={2.6} o={0.42} />
              </g>
            ))}
            <line x1="6" y1="41.5" x2="54" y2="41.5" stroke={LINE_SOFT} />
            <Bar x={6} y={44} w={14} h={3} o={0.7} />
            <Bar x={40} y={44} w={14} h={3} o={0.95} />
            <Btn x={6} y={51} w={48} label={t.accept} solid />
            <Btn x={6} y={65} w={48} h={10} label={t.pay} />
          </Space>
          <Node at={[CLIENT.x + CLIENT.w, CLIENT.y, PH]} r={2.2} fill={MINT} />
          <Node at={[CLIENT.x + CLIENT.w, CLIENT.y + CLIENT.d, PH]} r={2.2} fill={MINT} />
          <line x1={clientTag[0]} y1={clientTag[1]} x2={clientTag[0]} y2={clientTag[1] - 34} stroke={LINE} />
          <Node at={[CLIENT.x, CLIENT.y + 68, PH]} r={2.4} />
          <Mono x={clientTag[0] - 6} y={clientTag[1] - 38} size={7} fill={WHITE}>{t.client}</Mono>

          {/* 02 · le propriétaire : oui ou non, puis son relevé */}
          <Space r={OWNER} n="02">
            <Bar x={6} y={14} w={26} h={3.4} o={0.95} fill={WHITE} />
            {Array.from({ length: 9 }, (_, i) => {
              const on = i >= 3 && i <= 5
              return <rect key={i} x={6 + i * 7.6} y="20.5" width="6.4" height="6.4" fill={on ? MINT : 'none'} stroke={on ? MINT : LINE_SOFT} opacity={on ? 0.9 : 1} />
            })}
            <Btn x={6} y={31} w={32} label={t.yes} solid />
            <Btn x={42} y={31} w={32} label={t.no} />
            <line x1="6" y1="46.5" x2="74" y2="46.5" stroke={LINE_SOFT} />
            <rect x="6" y="49.5" width="5.5" height="7" fill="none" stroke={STEEL} />
            <Bar x={15} y={51.5} w={28} h={2.8} o={0.45} />
            <Bar x={60} y={51.5} w={14} h={2.8} o={0.95} />
          </Space>
          <Node at={[OWNER.x, OWNER.y + OWNER.d, PH]} r={2.2} fill={MINT} />
          <Node at={[OWNER.x + OWNER.w, OWNER.y + OWNER.d, PH]} r={2.2} fill={MINT} />
          <line x1={ownerTag[0]} y1={ownerTag[1]} x2={ownerTag[0]} y2={ownerTag[1] - 34} stroke={LINE} />
          <Node at={[OWNER.x + 68, OWNER.y, PH]} r={2.4} />
          <Mono x={ownerTag[0] + 6} y={ownerTag[1] - 38} size={7} fill={WHITE} anchor="end">{t.owner}</Mono>

          {/* 03 · le partenaire : la mission, le numéro du client sous cadenas */}
          <Space r={PARTNER} n="03">
            <Bar x={6} y={14} w={24} h={3.4} o={0.95} fill={WHITE} />
            <rect x="6" y="21.5" width="3.6" height="3.6" fill={STEEL} />
            <Bar x={13} y={22} w={36} h={2.6} o={0.45} />
            <rect x="6" y="28.5" width="3.6" height="3.6" fill={STEEL} />
            <Bar x={13} y={29} w={24} h={2.6} o={0.45} />
            <rect x="6" y="35.5" width="3.6" height="3.6" fill={STEEL} />
            <Bar x={13} y={36} w={42} h={2.6} o={0.3} />
            <Bar x={6} y={43.5} w={14} h={2.4} o={0.45} />
            <rect x="6" y="48" width="60" height="11" fill={DEEP} />
            <rect x="6" y="48" width="60" height="11" fill={`url(#${id}-hatch-strong)`} stroke={LINE} />
            <rect x="8.5" y="50" width="10" height="7" fill={DEEP} />
            <rect x="10.4" y="53.4" width="6.2" height="4.4" fill={WHITE} />
            <path d="M11.7 53.4 v-1.3 a1.8 1.8 0 0 1 3.6 0 v1.3" fill="none" stroke={WHITE} />
            <Bar x={40} y={64} w={26} h={2.6} o={0.25} />
          </Space>
          <Node at={[PARTNER.x, PARTNER.y + PARTNER.d, PH]} r={2.2} fill={MINT} />
          <polyline points={pts([fieldFrom, fieldTo, [fieldTo[0] - 6, fieldTo[1]]])} fill="none" stroke={MINT} />
          <Node at={[PARTNER.x + 30, PARTNER.y + 59, PH]} r={2.2} fill={MINT} />
          <Mono x={fieldTo[0] - 9} y={fieldTo[1] + 2} size={5.6} fill={MINT} anchor="end">{t.hidden}</Mono>
          <polyline points={pts([partnerTag, [partnerTag[0] + 14, partnerTag[1] + 17], [partnerTag[0] + 20, partnerTag[1] + 17]])} fill="none" stroke={LINE} />
          <Node at={[PARTNER.x + PARTNER.w, PARTNER.y, PH]} r={2.4} />
          <Mono x={partnerTag[0] + 23} y={partnerTag[1] + 19.5} size={7} fill={WHITE}>{t.partner}</Mono>
        </g>

        {/* Le centre : votre outil, le dossier complet */}
        <g className="iso-l3">
          {/* La dalle des données, puis l'écran au-dessus */}
          <Box x={HUB.x} y={HUB.y} z={HUB.zLow} w={HUB.w} d={HUB.d} h={HUB.hLow} top={DEEP} stroke={LINE_SOFT}>
            <rect x="0" y="0" width={HUB.w} height={HUB.d} fill={`url(#${id}-dots)`} />
          </Box>
          {([[HUB.x, hy1], [hx1, hy1], [hx1, HUB.y]] as P[]).map(([gx, gy]) => (
            <Guide key={`${gx}-${gy}`} a={[gx, gy, HUB.zLow + HUB.hLow]} b={[gx, gy, HUB.zTop]} color={LINE} dash="1.5 2.5" />
          ))}
          <polygon points={pts([iso(HUB.x, hy1, HUB.zTop), iso(hx1, hy1, HUB.zTop), iso(hx1, hy1, HUB.zLow + HUB.hLow), iso(HUB.x, hy1, HUB.zLow + HUB.hLow)])} fill={LEFT} opacity="0.35" />
          <polygon points={pts([iso(hx1, HUB.y, HUB.zTop), iso(hx1, hy1, HUB.zTop), iso(hx1, hy1, HUB.zLow + HUB.hLow), iso(hx1, HUB.y, HUB.zLow + HUB.hLow)])} fill={RIGHT} opacity="0.35" />
          <Box x={HUB.x} y={HUB.y} z={HUB.zTop} w={HUB.w} d={HUB.d} h={HUB.hTop} top="#13232A">
            {/* barre du haut et colonne de navigation */}
            <rect x="0" y="0" width="80" height="9" fill={DEEP} stroke={LINE_SOFT} />
            {[0, 1, 2].map((i) => <rect key={i} x={4 + i * 4} y="3.4" width="2.2" height="2.2" fill={STEEL} />)}
            <rect x="46" y="2.5" width="29" height="4" fill="none" stroke={LINE_SOFT} />
            <rect x="0" y="9" width="15" height="71" fill={DEEP} opacity="0.6" />
            <line x1="15" y1="9" x2="15" y2="80" stroke={LINE_SOFT} />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x="5" y={14 + i * 9} width="5" height="5" fill={i === 0 ? MINT : 'none'} stroke={i === 0 ? MINT : LINE_SOFT} />
            ))}
            {/* le dossier : une ligne par personne */}
            <Bar x={20} y={13.5} w={22} h={3.4} o={0.95} fill={WHITE} />
            <Bar x={61} y={13.5} w={14} h={3.4} o={0.3} />
            {['01', '02', '03'].map((n, i) => (
              <g key={n}>
                <rect x="20" y={20.5 + i * 11} width="55" height="9" fill="rgba(219,234,229,0.05)" stroke={LINE_SOFT} />
                <Mono x={23} y={27 + i * 11} size={5.2} fill={MINT}>{n}</Mono>
                <Bar x={35} y={23.6 + i * 11} w={[20, 15, 22][i]} h={2.8} o={0.5} />
                <rect x="63" y={23 + i * 11} width="9" height="4" fill={STEEL} opacity="0.65" />
              </g>
            ))}
            {/* le numéro du client, lisible ici */}
            <Bar x={20} y={56.5} w={13} h={2.4} o={0.45} />
            <rect x="20" y="61" width="55" height="11" fill={DEEP} stroke={LINE} />
            {[0, 1, 3, 4, 6, 7, 9, 10].map((k) => <rect key={k} x={24 + k * 4.2} y="64" width="3" height="5" fill={WHITE} />)}
          </Box>
          <Node at={[HUB.x, HUB.y, zHub]} />
          <Node at={[hx1, HUB.y, zHub]} />
          <Node at={[hx1, hy1, zHub]} />
          <Node at={[HUB.x, hy1, zHub]} />

          <polyline points={pts([[hubTag[0] - 26, hubTag[1] - 11], [hubTag[0] - 8, hubTag[1] - 11], hubTag])} fill="none" stroke={LINE} />
          <Node at={[HUB.x, HUB.y + 39, zHub]} r={2.4} />
          <Mono x={hubTag[0] - 30} y={hubTag[1] - 8.5} size={7} fill={WHITE} anchor="end">{t.tool}</Mono>
        </g>
      </g>
    </svg>
  )
}
