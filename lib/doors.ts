/**
 * LES PORTES DU SITE, POUR SUIVRE LES RENDEZ-VOUS (Nathan, 07/12/2026 :
 * « un seul outil, Calendly […] avec un lien suivi par porte »).
 *
 * Un seul lien Calendly, celui des messages de prospection. Le site y ajoute
 * des paramètres UTM, que Calendly garde sur chaque rendez-vous :
 *   utm_source   natesystem.com
 *   utm_medium   site-en, site-fr, site-hu
 *   utm_campaign la porte : yachting, immobilier, conciergerie, ou general
 *   utm_content  la dernière page de porte vue avant de réserver
 *   utm_term     l'accroche de prospection, quand le lien envoyé porte
 *                ?ref=<accroche> (pages de niche, 08/12/2026)
 * Un rendez-vous sans UTM vient donc d'un message de prospection.
 *
 * La porte se lit dans l'adresse. Quand les pages des portes auront leurs
 * adresses définitives (étape 2 : /yachting/, /real-estate/, /concierge/…),
 * ces motifs les couvrent déjà.
 */
export type Door = 'yachting' | 'immobilier' | 'conciergerie'

const DOORS: [Door, RegExp][] = [
  ['yachting', /yacht/],
  /* L'intendance est une conciergerie (plan du 07/12, décision H), même si
     « property-care » contient « propert ». */
  ['conciergerie', /concierg|property-care|intendance/],
  ['immobilier', /villa|real-estate|immobilier|promoteur|developer|visualis|visualiz|propriet|propert/],
]

export function doorOf(pathname: string): Door | null {
  const p = pathname.toLowerCase()
  for (const [door, re] of DOORS) if (re.test(p)) return door
  return null
}

/* La dernière porte vue, gardée en mémoire le temps de la navigation sur le
   site : rien n'est écrit sur l'appareil du visiteur (pas de cookie, pas de
   stockage local), donc rien à demander dans le bandeau de consentement. Un
   rechargement de page l'efface. */
let last: { door: Door; path: string } | null = null

export function rememberDoor(pathname: string) {
  const door = doorOf(pathname)
  if (door) last = { door, path: pathname }
}

export function lastDoor() {
  return last
}

/* L'accroche de prospection (?ref=li-a2), gardée de la même façon : en mémoire,
   le temps de la visite. Seuls lettres, chiffres, tirets et soulignés passent. */
let ref: string | null = null

export function rememberRef(search: string) {
  const v = new URLSearchParams(search).get('ref')
  if (v && /^[a-z0-9_-]{1,40}$/i.test(v)) ref = v.toLowerCase()
}

export function lastRef() {
  return ref
}
