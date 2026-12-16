'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Anchor,
  BedDouble,
  Bell,
  Check,
  ChevronRight,
  ClipboardPaste,
  ConciergeBell,
  Menu,
  Moon,
  Plus,
  Search,
  Send,
  Sun,
  Users,
  UsersRound,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import s from './LivePhoneDemo.module.css'
import {
  NOTIFS,
  PROVISIONS,
  REQUESTS,
  STATUS_LABEL,
  STATUS_STEP,
  STAYS,
  TEAM,
  type DemoLang,
  type DemoNotif,
  type DemoRequest,
  type DemoStay,
  type L,
  type ReqStatus,
} from './live-data'

/**
 * LA DÉMO JOUABLE (2 décembre 2026). Nathan, sur la maquette du téléphone de
 * la page Applications : « que les visiteurs puissent limite jouer avec
 * l'application, cliquer dedans, voir le menu, cliquer sur une autre page,
 * voir des animations, et que ce soit très bien amené ».
 *
 * Une vraie petite appli, codée ici, pas le kit de démo dans un iframe : le
 * kit pèserait sur la vitesse de la page (l'avance SEO du site) et contient
 * des modules d'autres prospects. Tout est rendu côté serveur, sans image :
 * la page reste aussi rapide qu'avec la capture.
 *
 * L'échelle : l'appli est dessinée pour un écran de 390 points de large, et
 * chaque mesure vaut `calc(n * var(--u))`, où --u = 100cqw / 390. Elle garde
 * ses proportions à toutes les tailles, sans transform (le texte reste net).
 *
 * Données : toutes fictives (live-data.ts). Rien ne part nulle part : chaque
 * action change l'état local, et un rechargement remet la démo à zéro.
 */

type Screen = 'today' | 'requests' | 'stays' | 'yachts' | 'team'
type Sheet = { kind: 'req'; id: string } | { kind: 'stay'; id: string } | { kind: 'new' } | { kind: 'paste' } | null
type Filter = 'all' | 'open' | 'confirmed'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
const OPEN: ReqStatus[] = ['needs', 'new', 'progress', 'waiting']
const STATUS_CLASS: Record<ReqStatus, string> = {
  needs: s.stNeeds,
  new: s.stNew,
  progress: s.stProgress,
  waiting: s.stWaiting,
  confirmed: s.stConfirmed,
  done: s.stDone,
}

export default function LivePhoneDemo({ lang: pageLang, caption }: { lang: DemoLang; caption: string }) {
  return (
    <figure className={s.wrap}>
      <div className={s.phone}>
        <div className={s.screen}>
          <DemoApp initialLang={pageLang} />
        </div>
      </div>
      <figcaption className={`font-sans ${s.cap}`}>
        <span className={s.capDot} aria-hidden="true" />
        {caption}
      </figcaption>
    </figure>
  )
}

function DemoApp({ initialLang }: { initialLang: DemoLang }) {
  const reduce = useReducedMotion()
  const [lang, setLang] = useState<DemoLang>(initialLang)
  const [dark, setDark] = useState(false)
  const [screen, setScreen] = useState<Screen>('today')
  const [menu, setMenu] = useState(false)
  const [bell, setBell] = useState(false)
  const [sheet, setSheet] = useState<Sheet>(null)
  const [reqs, setReqs] = useState<DemoRequest[]>(REQUESTS)
  const [stays, setStays] = useState<DemoStay[]>(STAYS)
  const [notifs, setNotifs] = useState<DemoNotif[]>(NOTIFS)
  const [unread, setUnread] = useState(1)
  const [toast, setToast] = useState<{ n: number; text: string } | null>(null)
  const [hint, setHint] = useState(false)
  const [touched, setTouched] = useState(false)
  const [flash, setFlash] = useState<string | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [phase, setPhase] = useState<DemoStay['phase']>('in')
  const [open, setOpen] = useState<string | null>('helene')
  const [ordered, setOrdered] = useState(false)
  const [briefSent, setBriefSent] = useState(false)
  const [newCat, setNewCat] = useState<number | null>(null)
  const [newVilla, setNewVilla] = useState<number | null>(null)
  const [parsed, setParsed] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const counter = useRef(0)

  const t = (x: L) => x[lang]
  const tt = (fr: string, en: string, hu: string) => (lang === 'fr' ? fr : lang === 'hu' ? hu : en)

  /* L'invitation : l'anneau sur le menu apparaît après un temps, et disparaît au premier geste. */
  useEffect(() => {
    const id = window.setTimeout(() => setHint(true), 1400)
    const list = timers.current
    return () => {
      window.clearTimeout(id)
      list.forEach((x) => window.clearTimeout(x))
    }
  }, [])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const say = (text: string) => {
    counter.current += 1
    const n = counter.current
    setToast({ n, text })
    later(() => setToast((cur) => (cur && cur.n === n ? null : cur)), 2800)
  }

  const go = (next: Screen) => {
    setMenu(false)
    setBell(false)
    setScreen(next)
    if (bodyRef.current) bodyRef.current.scrollTop = 0
  }

  const setStatus = (id: string, status: ReqStatus) => setReqs((list) => list.map((r) => (r.id === id ? { ...r, status } : r)))

  const needs = reqs.filter((r) => r.status === 'needs')
  const openCount = reqs.filter((r) => OPEN.includes(r.status)).length
  const settled = 2 + reqs.filter((r) => r.id !== 'boat' && r.status === 'confirmed' && r.id !== 'chef').length

  /* Ce que fait le bouton principal d'une demande, selon son état. */
  const act = (r: DemoRequest) => {
    if (r.status === 'needs') {
      setStatus(r.id, 'confirmed')
      setSheet(null)
      say(tt(`Accord donné. ${r.supplier} est prévenu.`, `Approved. ${r.supplier} has been told.`, `Jóváhagyva. ${r.supplier} értesítve.`))
    } else if (r.status === 'new') {
      setStatus(r.id, 'progress')
      say(tt('Confiée à Hélène. Elle s’en occupe.', 'Handed to Hélène. She’s on it.', 'Átadva Hélène-nek. Már intézi.'))
    } else if (r.status === 'progress') {
      setStatus(r.id, 'confirmed')
      say(tt('Confirmée. Le client reçoit le détail.', 'Confirmed. The guest gets the details.', 'Megerősítve. A vendég megkapja a részleteket.'))
    } else if (r.status === 'waiting') {
      say(tt(`Relance envoyée à ${r.supplier}.`, `Reminder sent to ${r.supplier}.`, `Emlékeztető elküldve: ${r.supplier}.`))
      later(() => {
        setStatus(r.id, 'confirmed')
        setNotifs((n) => [
          { id: `ok-${r.id}`, text: { fr: `${r.supplier} a confirmé : ${r.title.fr}.`, en: `${r.supplier} confirmed: ${r.title.en}.`, hu: `${r.supplier} megerősítette: ${r.title.hu}.` }, time: { fr: 'à l’instant', en: 'just now', hu: 'épp most' } },
          ...n,
        ])
        setUnread((u) => u + 1)
        say(tt(`${r.supplier} vient de confirmer.`, `${r.supplier} just confirmed.`, `${r.supplier} épp most megerősítette.`))
      }, 1900)
    } else if (r.status === 'confirmed') {
      say(tt(`Message envoyé à ${r.guest}.`, `Message sent to ${r.guest}.`, `Üzenet elküldve: ${r.guest}.`))
    }
  }

  const actLabel = (st: ReqStatus) =>
    ({
      needs: tt('Donner mon accord', 'Approve', 'Jóváhagyás'),
      new: tt('Confier à Hélène', 'Hand to Hélène', 'Átadás Hélène-nek'),
      progress: tt('Marquer confirmée', 'Mark as confirmed', 'Megjelölés megerősítettként'),
      waiting: tt('Relancer le prestataire', 'Remind the supplier', 'Emlékeztető a szolgáltatónak'),
      confirmed: tt('Envoyer le détail au client', 'Send the details to the guest', 'Részletek küldése a vendégnek'),
      done: tt('Terminée', 'Done', 'Teljesítve'),
    })[st]

  const addRequest = (r: DemoRequest) => {
    setReqs((list) => [r, ...list])
    setSheet(null)
    setFilter('all')
    go('requests')
    setFlash(r.id)
    later(() => setFlash(null), 1800)
    say(tt('Demande créée. Hélène la voit déjà.', 'Request created. Hélène already sees it.', 'Kérés létrehozva. Hélène már látja.'))
  }

  const CATS: L[] = [
    { fr: 'Chef privé', en: 'Private chef', hu: 'Magánséf' },
    { fr: 'Bateau', en: 'Boat', hu: 'Hajó' },
    { fr: 'Transfert', en: 'Transfer', hu: 'Transzfer' },
    { fr: 'Massage', en: 'Massage', hu: 'Masszázs' },
  ]
  const VILLAS = [
    { villa: 'Villa Solenne', guest: 'Claire Moreau' },
    { villa: 'Villa Orsay', guest: 'Erik Lindgren' },
    { villa: 'Villa Alcyone', guest: 'Giulia Bianchi' },
  ]

  const ease = reduce ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }
  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 380, damping: 36 }

  const req = sheet?.kind === 'req' ? reqs.find((r) => r.id === sheet.id) : undefined
  const stay = sheet?.kind === 'stay' ? stays.find((x) => x.id === sheet.id) : undefined

  return (
    <div
      className={cx(s.app, dark && s.dark)}
      role="region"
      aria-label={tt('Démo interactive d’une application, données fictives', 'Interactive app demo, sample data', 'Interaktív alkalmazásdemó, fiktív adatok')}
      onPointerDownCapture={() => setTouched(true)}
    >
      {/* La barre du haut */}
      <div className={s.top}>
        <button type="button" className={cx(s.iconBtn, s.plain, hint && !touched && s.pulse)} onClick={() => setMenu(true)} aria-label={tt('Ouvrir le menu', 'Open the menu', 'Menü megnyitása')}>
          <Menu />
        </button>
        <button type="button" className={s.iconBtn} onClick={() => say(tt('La recherche trouve un client, une villa ou un prestataire.', 'Search finds any guest, villa or supplier.', 'A keresés bármely vendéget, villát vagy szolgáltatót megtalál.'))} aria-label={tt('Rechercher', 'Search', 'Keresés')}>
          <Search />
        </button>
        <span className={s.demoPill}>{tt('DÉMO', 'DEMO', 'DEMÓ')}</span>
        <button
          type="button"
          className={s.iconBtn}
          onClick={() => {
            setBell((b) => !b)
            setUnread(0)
          }}
          aria-label={tt('Notifications', 'Notifications', 'Értesítések')}
        >
          <Bell />
          {unread > 0 && <span className={s.badge}>{unread}</span>}
        </button>
        <div className={s.langSwitch}>
          <button type="button" className={cx(lang === 'fr' && s.langOn)} onClick={() => setLang('fr')}>FR</button>
          <button type="button" className={cx(lang === 'en' && s.langOn)} onClick={() => setLang('en')}>EN</button>
          <button type="button" className={cx(lang === 'hu' && s.langOn)} onClick={() => setLang('hu')}>HU</button>
        </div>
        <button type="button" className={s.iconBtn} onClick={() => setDark((d) => !d)} aria-label={tt('Changer de thème', 'Switch theme', 'Téma váltása')}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </div>

      <AnimatePresence>
        {hint && !touched && (
          <motion.div className={s.tip} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={ease}>
            {tt('Touchez ici pour ouvrir le menu', 'Tap here to open the menu', 'Koppintson ide a menü megnyitásához')}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Les écrans */}
      <div className={s.body} ref={bodyRef}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={screen} className={s.page} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={ease}>
            {screen === 'today' && (
              <>
                <p className={s.eyebrow}>{tt('Jeudi 18 juin · 8 h 45', 'Thursday 18 June · 8:45', 'Június 18., csütörtök · 8:45')}</p>
                <p className={s.title}>{tt('Bonjour Camille', 'Good morning Camille', 'Jó reggelt, Camille')}</p>
                <p className={s.sub}>
                  {needs.length
                    ? tt('Une demande a besoin de vous. Le reste, l’équipe s’en occupe.', 'One request needs you. The team handles the rest.', 'Egy kérés Önre vár. A többit a csapat intézi.')
                    : tt('Rien ne vous attend : l’équipe a tout en main.', 'Nothing is waiting for you: the team has everything in hand.', 'Semmi nem vár Önre: a csapat mindent kézben tart.')}
                </p>
                <div className={s.actions}>
                  <button type="button" className={s.btn} onClick={() => { setParsed(false); setSheet({ kind: 'paste' }) }}>
                    <ClipboardPaste /> {tt('Coller un message', 'Paste a message', 'Üzenet beillesztése')}
                  </button>
                  <button type="button" className={cx(s.btn, s.btnPrimary)} onClick={() => { setNewCat(null); setNewVilla(null); setSheet({ kind: 'new' }) }}>
                    <Plus /> {tt('Nouvelle', 'New request', 'Új kérés')}
                  </button>
                </div>

                <div className={s.stats}>
                  <Stat label={tt('Ont besoin de vous', 'Need you', 'Önre várnak')} value={String(needs.length)} hint={needs.length ? tt('à regarder ce matin', 'to look at this morning', 'ma reggel átnézendő') : tt('l’équipe a tout en main', 'the team has everything in hand', 'a csapat mindent kézben tart')} tone={needs.length ? 'accent' : 'ok'} icon={<Zap />} onClick={() => (needs[0] ? setSheet({ kind: 'req', id: needs[0].id }) : go('requests'))} />
                  <Stat label={tt('Réglées par l’équipe', 'Settled by the team', 'A csapat intézte')} value={String(settled)} hint={tt('demandes en 7 jours, sans vous', 'requests in 7 days, without you', 'kérés 7 nap alatt, Ön nélkül')} tone="ok" icon={<Users />} onClick={() => go('team')} />
                  <Stat label={tt('Arrivées cette semaine', 'Arrivals this week', 'Érkezések a héten')} value="1" hint={tt('2 séjours en cours', '2 stays in progress', '2 tartózkodás folyamatban')} tone="sand" icon={<BedDouble />} onClick={() => { setPhase('arriving'); go('stays') }} />
                  <Stat label={tt('En retard', 'Overdue', 'Lejárt')} value={tt('37 800 €', '€37,800', '37 800 €')} hint={tt('1 solde', '1 balance', '1 egyenleg')} tone="risk" icon={<Wallet />} onClick={() => setSheet({ kind: 'stay', id: 'bianchi' })} />
                </div>

                <div className={s.card}>
                  <p className={s.cardTitle}>
                    <Zap /> {tt('Pour vous', 'Need you', 'Önre vár')} <span className={cx(s.count, needs.length ? s.countAccent : s.countOk)}>{needs.length}</span>
                  </p>
                  <p className={s.cardNote}>{tt('Seulement ce que vos règles font remonter : urgence, gros montant, client VIP.', 'Only what your rules escalate: urgent, large amount, VIP guest.', 'Csak az, amit a szabályai Önhöz irányítanak: sürgősség, nagy összeg, VIP vendég.')}</p>
                  {needs.length ? (
                    <div className={s.list}>
                      {needs.map((r) => (
                        <ReqRow key={r.id} r={r} t={t} onOpen={() => setSheet({ kind: 'req', id: r.id })} />
                      ))}
                    </div>
                  ) : (
                    <p className={s.empty}><Check /> {tt('Tout est réglé.', 'All settled.', 'Minden elintézve.')}</p>
                  )}
                </div>

                <div className={s.card}>
                  <p className={s.cardTitle}>
                    <BedDouble /> {tt('Arrivées', 'Arriving', 'Érkezők')}
                  </p>
                  <div className={s.list}>
                    <button type="button" className={s.row} onClick={() => setSheet({ kind: 'stay', id: 'moreau' })}>
                      <span className={s.rowMain}>
                        <span className={s.rowTitle}>{tt('Famille Moreau · Villa Solenne', 'Moreau family · Villa Solenne', 'Moreau család · Villa Solenne')}</span>
                        <span className={s.rowMeta}>{tt('Sam. 20 juin · 16 h · 10 personnes', 'Sat 20 June · 4 pm · 10 guests', 'Jún. 20., szombat · 16:00 · 10 fő')}</span>
                      </span>
                      <ChevronRight className={s.chev} />
                    </button>
                  </div>
                </div>
              </>
            )}

            {screen === 'requests' && (
              <>
                <p className={s.eyebrow}>{tt('Opérations', 'Operations', 'Üzemeltetés')}</p>
                <div className={s.titleRow}>
                  <p className={s.title}>{tt('Demandes', 'Requests', 'Kérések')}</p>
                  <button type="button" className={cx(s.iconBtn, s.accentBtn)} onClick={() => { setNewCat(null); setNewVilla(null); setSheet({ kind: 'new' }) }} aria-label={tt('Nouvelle demande', 'New request', 'Új kérés')}>
                    <Plus />
                  </button>
                </div>
                <p className={s.sub}>{tt(`${openCount} ouvertes · l’équipe suit le reste`, `${openCount} open · the team follows the rest`, `${openCount} nyitott · a többit a csapat követi`)}</p>
                <div className={s.chips}>
                  {(['all', 'open', 'confirmed'] as Filter[]).map((f) => (
                    <button key={f} type="button" className={cx(s.chip, filter === f && s.chipOn)} onClick={() => setFilter(f)}>
                      {f === 'all' ? tt('Toutes', 'All', 'Összes') : f === 'open' ? tt('À traiter', 'To handle', 'Teendő') : tt('Confirmées', 'Confirmed', 'Megerősített')}
                    </button>
                  ))}
                </div>
                <div className={s.card}>
                  <div className={s.list}>
                    <AnimatePresence initial={false}>
                      {reqs
                        .filter((r) => (filter === 'all' ? true : filter === 'open' ? OPEN.includes(r.status) : r.status === 'confirmed' || r.status === 'done'))
                        .map((r) => (
                          <motion.div key={r.id} layout={!reduce} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={ease} className={cx(flash === r.id && s.flash)}>
                            <ReqRow r={r} t={t} withStatus onOpen={() => setSheet({ kind: 'req', id: r.id })} />
                          </motion.div>
                        ))}
                    </AnimatePresence>
                  </div>
                </div>
              </>
            )}

            {screen === 'stays' && (
              <>
                <p className={s.eyebrow}>{tt('Opérations', 'Operations', 'Üzemeltetés')}</p>
                <p className={s.title}>{tt('Séjours', 'Stays', 'Tartózkodások')}</p>
                <p className={s.sub}>{tt('Chaque séjour, ce qui est prêt et ce qui manque.', 'Every stay, what is ready and what is missing.', 'Minden tartózkodás: mi van kész, és mi hiányzik.')}</p>
                <div className={s.segment}>
                  {(['in', 'arriving', 'upcoming'] as DemoStay['phase'][]).map((p) => (
                    <button key={p} type="button" className={cx(s.segBtn, phase === p && s.segOn)} onClick={() => setPhase(p)}>
                      {p === 'in' ? tt('En cours', 'In house', 'Folyamatban') : p === 'arriving' ? tt('Arrivent', 'Arriving', 'Érkeznek') : tt('À venir', 'Upcoming', 'Közelgő')}
                      <span className={s.segCount}>{stays.filter((x) => x.phase === p).length}</span>
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={phase} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={ease}>
                    {stays
                      .filter((x) => x.phase === phase)
                      .map((x) => {
                        const done = x.checks.filter((c) => c.done).length
                        return (
                          <button key={x.id} type="button" className={s.stay} onClick={() => setSheet({ kind: 'stay', id: x.id })}>
                            <span className={s.stayThumb} style={{ background: `linear-gradient(140deg, ${x.tone}, color-mix(in srgb, ${x.tone} 55%, #EDF2F1))` }}>
                              {x.villa.replace('Villa ', '').charAt(0)}
                            </span>
                            <span className={s.rowMain}>
                              <span className={s.rowTitle}>{x.villa}</span>
                              <span className={s.rowMeta}>{t(x.family)} · {t(x.dates)}</span>
                              <span className={cx(s.pill, x.pay.tone === 'ok' ? s.stConfirmed : x.pay.tone === 'warn' ? s.stWaiting : s.stRisk)}>{t(x.pay.label)}</span>
                              <span className={s.progress}>
                                <span className={s.progressBar} style={{ width: `${(done / x.checks.length) * 100}%` }} />
                              </span>
                            </span>
                          </button>
                        )
                      })}
                  </motion.div>
                </AnimatePresence>
              </>
            )}

            {screen === 'yachts' && (
              <>
                <p className={s.eyebrow}>{tt('Prochain embarquement · dans 4 jours', 'Next boarding · in 4 days', 'Következő beszállás · 4 nap múlva')}</p>
                <p className={s.title}>{tt('Bateaux', 'Yachts', 'Hajók')}</p>
                {reqs.find((r) => r.id === 'boat')?.status === 'needs' && (
                  <button type="button" className={s.why} onClick={() => setSheet({ kind: 'req', id: 'boat' })}>
                    {tt('Le devis attend votre accord. Voir la demande', 'The quote is waiting for your approval. See the request', 'Az árajánlat az Ön jóváhagyására vár. A kérés megnyitása')} →
                  </button>
                )}
                <div className={s.card}>
                  <p className={s.cardTitle}>
                    <Anchor /> {tt('Aurore · famille Moreau', 'Aurore · Moreau family', 'Aurore · Moreau család')}
                  </p>
                  <p className={s.cardNote}>{tt('Lun. 22 juin · day-boat 12 m', 'Mon 22 June · 12 m day-boat', 'Jún. 22., hétfő · 12 m-es, napi bérlésű hajó')}</p>
                  <div className={s.grid3}>
                    <span><small>{tt('Embarquement', 'Boarding', 'Beszállás')}</small>10:00</span>
                    <span><small>{tt('À bord', 'On board', 'Fedélzeten')}</small>{tt('10 pers.', '10 people', '10 fő')}</span>
                    <span><small>{tt('Prix', 'Price', 'Ár')}</small>{tt('2 900 €', '€2,900', '2 900 €')}</span>
                  </div>
                  <p className={s.cardNote}>{tt('Îles de Lérins, déjeuner au mouillage, retour 17 h.', 'Lérins islands, lunch at anchor, back at 5 pm.', 'Lérins-szigetek, ebéd horgonyzás közben, visszaérkezés 17:00-kor.')}</p>
                </div>
                <div className={s.card}>
                  <p className={s.smallTitle}>{tt('Avitaillement', 'Provisioning', 'Ellátmány')}</p>
                  {PROVISIONS.map((p) => (
                    <div key={p.id} className={s.kvRow}>
                      <span>
                        <b>{t(p.label)}</b>
                        <em>{t(p.detail)}</em>
                      </span>
                      <span>{t(p.price)}</span>
                    </div>
                  ))}
                  <button type="button" className={cx(s.btn, ordered ? s.btnDone : s.btnPrimary, s.btnBlock)} onClick={() => { if (!ordered) { setOrdered(true); say(tt('Commande envoyée · livraison lun. 9 h au port.', 'Order sent · delivery Mon 9:00 at the port.', 'Rendelés elküldve · kiszállítás hétfőn 9:00-kor a kikötőbe.')) } }}>
                    {ordered ? <><Check /> {tt('Commande envoyée', 'Order sent', 'Rendelés elküldve')}</> : tt('Passer la commande', 'Place the order', 'Rendelés leadása')}
                  </button>
                </div>
                <div className={s.card}>
                  <p className={s.smallTitle}>{tt('Brief équipage', 'Crew brief', 'A legénység eligazítása')}</p>
                  <p className={s.cardNote}>{tt('Deux enfants de 4 et 7 ans : gilets enfants à bord. Anniversaire de mariage le soir.', 'Two children aged 4 and 7: kids’ life jackets on board. Wedding anniversary that evening.', 'Egy 4 és egy 7 éves gyerek: gyerekméretű mentőmellények a fedélzeten. Este házassági évforduló.')}</p>
                  <button type="button" className={cx(s.btn, briefSent && s.btnDone, s.btnBlock)} onClick={() => { if (!briefSent) { setBriefSent(true); say(tt('Brief envoyé au capitaine.', 'Brief sent to the captain.', 'Eligazítás elküldve a kapitánynak.')) } }}>
                    {briefSent ? <><Check /> {tt('Envoyé au capitaine', 'Sent to the captain', 'Elküldve a kapitánynak')}</> : <><Send /> {tt('Envoyer au capitaine', 'Send to the captain', 'Küldés a kapitánynak')}</>}
                  </button>
                </div>
              </>
            )}

            {screen === 'team' && (
              <>
                <p className={s.eyebrow}>{tt('Opérations', 'Operations', 'Üzemeltetés')}</p>
                <p className={s.title}>{tt('Équipe', 'Team', 'Csapat')}</p>
                <p className={s.sub}>{tt('Qui fait quoi aujourd’hui. Touchez une personne.', 'Who does what today. Tap a person.', 'Ki mit csinál ma. Koppintson valakire.')}</p>
                <div className={s.card}>
                  <div className={s.list}>
                    {TEAM.map((m) => (
                      <div key={m.id}>
                        <button type="button" className={s.row} onClick={() => setOpen((o) => (o === m.id ? null : m.id))} aria-expanded={open === m.id}>
                          <span className={s.avatar}>{m.name.split(' ').map((w) => w[0]).join('')}</span>
                          <span className={s.rowMain}>
                            <span className={s.rowTitle}>{m.name}</span>
                            <span className={s.rowMeta}>{t(m.role)} · {t(m.today)}</span>
                          </span>
                          <ChevronRight className={cx(s.chev, open === m.id && s.chevOpen)} />
                        </button>
                        <AnimatePresence initial={false}>
                          {open === m.id && (
                            <motion.div className={s.tasks} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={ease}>
                              {m.tasks.map((x, i) => (
                                <p key={i} className={s.task}>{t(x)}</p>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Le menu */}
      <AnimatePresence>
        {menu && (
          <>
            <motion.div key="mb" className={s.backdrop} onClick={() => setMenu(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={ease} />
            <motion.nav key="mn" className={s.drawer} initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={spring} aria-label={tt('Menu de la démo', 'Demo menu', 'A demó menüje')}>
              <p className={s.brand}>
                Demeures <i>&amp;</i> Cimes
              </p>
              <p className={s.house}>
                {tt('Toutes les maisons', 'All houses', 'Összes ház')} <span>{tt('8 maisons', '8 houses', '8 ház')}</span>
              </p>
              <NavItem on={screen === 'today'} icon={<Sun />} label={tt('Aujourd’hui', 'Today', 'Ma')} onClick={() => go('today')} />
              <p className={s.navGroup}>{tt('Opérations', 'Operations', 'Üzemeltetés')}</p>
              <NavItem on={screen === 'requests'} icon={<ConciergeBell />} label={tt('Demandes', 'Requests', 'Kérések')} badge={openCount} onClick={() => go('requests')} />
              <NavItem on={screen === 'stays'} icon={<BedDouble />} label={tt('Séjours', 'Stays', 'Tartózkodások')} onClick={() => go('stays')} />
              <NavItem on={screen === 'yachts'} icon={<Anchor />} label={tt('Bateaux', 'Yachts', 'Hajók')} onClick={() => go('yachts')} />
              <NavItem on={screen === 'team'} icon={<UsersRound />} label={tt('Équipe', 'Team', 'Csapat')} onClick={() => go('team')} />
              <p className={s.drawerFoot}>{tt('Démo · données fictives', 'Demo · sample data', 'Demó · fiktív adatok')}</p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Les notifications */}
      <AnimatePresence>
        {bell && (
          <>
            <motion.div key="bb" className={s.backdropClear} onClick={() => setBell(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div key="bp" className={s.bellPanel} initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={ease}>
              <p className={s.smallTitle}>{tt('Notifications', 'Notifications', 'Értesítések')}</p>
              {notifs.map((n) => (
                <div key={n.id} className={s.notif}>
                  <span className={s.notifDot} />
                  <span>
                    {t(n.text)}
                    <span className={s.notifTime}>{t(n.time)}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Les fiches qui montent du bas */}
      <AnimatePresence>
        {sheet && (
          <>
            <motion.div key="sb" className={s.backdrop} onClick={() => setSheet(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={ease} />
            <motion.div key="sp" className={s.sheet} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={spring}>
              <div className={s.handle} />
              <button type="button" className={cx(s.iconBtn, s.sheetClose)} onClick={() => setSheet(null)} aria-label={tt('Fermer', 'Close', 'Bezárás')}>
                <X />
              </button>

              {req && (
                <>
                  <span className={cx(s.pill, STATUS_CLASS[req.status])}>{t(STATUS_LABEL[req.status])}</span>
                  <p className={s.sheetTitle}>{t(req.title)}</p>
                  <p className={s.sheetMeta}>{req.guest} · {req.villa} · {t(req.date)}</p>
                  {req.why && req.status === 'needs' && <p className={s.why}>{t(req.why)}</p>}
                  {req.supplier && (
                    <div className={s.kvRow}>
                      <span>{tt('Prestataire', 'Supplier', 'Szolgáltató')}</span>
                      <span>{req.supplier}</span>
                    </div>
                  )}
                  {req.amount && (
                    <div className={s.kvRow}>
                      <span>{tt('Montant', 'Amount', 'Összeg')}</span>
                      <span>{t(req.amount)}</span>
                    </div>
                  )}
                  <div className={s.steps}>
                    {[tt('Reçue', 'Received', 'Beérkezett'), tt('Devis', 'Quote', 'Árajánlat'), tt('Confirmée', 'Confirmed', 'Megerősítve'), tt('Terminée', 'Done', 'Teljesítve')].map((label, i) => (
                      <div key={label} className={cx(s.step, i <= STATUS_STEP[req.status] && s.stepOn)}>
                        <span className={s.stepBar} />
                        <span className={s.stepLabel}>{label}</span>
                      </div>
                    ))}
                  </div>
                  <button type="button" className={cx(s.btn, req.status === 'done' ? s.btnDone : s.btnPrimary, s.btnBlock)} disabled={req.status === 'done'} onClick={() => act(req)}>
                    {req.status === 'done' ? <Check /> : null}
                    {actLabel(req.status)}
                  </button>
                </>
              )}

              {stay && (
                <>
                  <span className={cx(s.pill, stay.pay.tone === 'ok' ? s.stConfirmed : stay.pay.tone === 'warn' ? s.stWaiting : s.stRisk)}>{t(stay.pay.label)}</span>
                  <p className={s.sheetTitle}>{stay.villa}</p>
                  <p className={s.sheetMeta}>{t(stay.family)} · {t(stay.dates)} · {t(stay.guests)}</p>
                  <p className={s.smallTitle}>
                    {tt('Avant l’arrivée', 'Before arrival', 'Érkezés előtt')} · {stay.checks.filter((c) => c.done).length}/{stay.checks.length}
                  </p>
                  {stay.checks.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={s.checkRow}
                      onClick={() => setStays((list) => list.map((x) => (x.id === stay.id ? { ...x, checks: x.checks.map((y) => (y.id === c.id ? { ...y, done: !y.done } : y)) } : x)))}
                    >
                      <span className={cx(s.box, c.done && s.boxOn)}>{c.done && <Check />}</span>
                      <span className={cx(c.done && s.checkDone)}>{t(c.label)}</span>
                    </button>
                  ))}
                  <button type="button" className={cx(s.btn, s.btnPrimary, s.btnBlock)} onClick={() => say(tt(`Message envoyé à la ${t(stay.family).toLowerCase()}.`, `Message sent to the ${t(stay.family)}.`, `Üzenet elküldve: ${t(stay.family)}.`))}>
                    <Send /> {stay.pay.tone === 'risk' ? tt('Relancer pour le solde', 'Send a balance reminder', 'Egyenleg-emlékeztető küldése') : tt('Écrire au client', 'Message the guest', 'Üzenet a vendégnek')}
                  </button>
                </>
              )}

              {sheet.kind === 'new' && (
                <>
                  <p className={s.sheetTitle}>{tt('Nouvelle demande', 'New request', 'Új kérés')}</p>
                  <p className={s.smallTitle}>{tt('Quoi', 'What', 'Mire van szükség')}</p>
                  <div className={s.chips}>
                    {CATS.map((c, i) => (
                      <button key={c.en} type="button" className={cx(s.chip, newCat === i && s.chipOn)} onClick={() => setNewCat(i)}>{t(c)}</button>
                    ))}
                  </div>
                  <p className={s.smallTitle}>{tt('Pour quelle villa', 'For which villa', 'Melyik villába')}</p>
                  <div className={s.chips}>
                    {VILLAS.map((v, i) => (
                      <button key={v.villa} type="button" className={cx(s.chip, newVilla === i && s.chipOn)} onClick={() => setNewVilla(i)}>{v.villa.replace('Villa ', '')}</button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={cx(s.btn, s.btnPrimary, s.btnBlock)}
                    disabled={newCat === null || newVilla === null}
                    onClick={() => {
                      if (newCat === null || newVilla === null) return
                      const v = VILLAS[newVilla]
                      addRequest({ id: `new-${counter.current + 1}`, title: { fr: `${CATS[newCat].fr} · ${v.villa}`, en: `${CATS[newCat].en} · ${v.villa}`, hu: `${CATS[newCat].hu} · ${v.villa}` }, guest: v.guest, villa: v.villa, date: { fr: 'Aujourd’hui', en: 'Today', hu: 'ma' }, status: 'new' })
                    }}
                  >
                    <Plus /> {tt('Créer la demande', 'Create the request', 'Kérés létrehozása')}
                  </button>
                </>
              )}

              {sheet.kind === 'paste' && (
                <>
                  <p className={s.sheetTitle}>{tt('Coller un message', 'Paste a message', 'Üzenet beillesztése')}</p>
                  <p className={s.bubbleFrom}>WhatsApp · Erik Lindgren · 8:31</p>
                  <p className={s.bubble}>{tt('Bonjour Camille ! On pourrait réserver un chef privé pour déjeuner sur la terrasse vendredi ? Nous serons 8. Merci, Erik', 'Hi Camille! Could we book a private chef for lunch on the terrace on Friday? 8 of us. Thanks, Erik', 'Kedves Camille! Tudnánk magánséfet foglalni pénteken egy teraszos ebédhez? 8-an leszünk. Köszönöm, Erik')}</p>
                  <AnimatePresence>
                    {parsed && (
                      <motion.div className={s.parsed} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={ease}>
                        {[
                          [tt('Client', 'Guest', 'Vendég'), 'Erik Lindgren · Villa Orsay'],
                          [tt('Demande', 'Request', 'Kérés'), tt('Chef privé · déjeuner, 8 personnes', 'Private chef · lunch for 8', 'Magánséf · ebéd 8 főre')],
                          [tt('Quand', 'When', 'Mikor'), tt('Ven. 19 juin, midi', 'Fri 19 June, lunch', 'Jún. 19., péntek délben')],
                        ].map(([k, v], i) => (
                          <motion.div key={k} className={s.kvRow} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={reduce ? { duration: 0 } : { delay: 0.15 + i * 0.22, duration: 0.25 }}>
                            <span>{k}</span>
                            <span>{v}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {parsed ? (
                    <button type="button" className={cx(s.btn, s.btnPrimary, s.btnBlock)} onClick={() => addRequest({ id: `paste-${counter.current + 1}`, title: { fr: 'Chef privé · déjeuner, 8 personnes', en: 'Private chef · lunch for 8', hu: 'Magánséf · ebéd 8 főre' }, guest: 'Erik Lindgren', villa: 'Villa Orsay', date: { fr: 'Ven. 19 juin', en: 'Fri 19 June', hu: 'jún. 19., péntek' }, supplier: 'Chef Bastide', status: 'new' })}>
                      <Plus /> {tt('Créer la demande', 'Create the request', 'Kérés létrehozása')}
                    </button>
                  ) : (
                    <button type="button" className={cx(s.btn, s.btnPrimary, s.btnBlock)} onClick={() => setParsed(true)}>
                      {tt('Transformer en demande', 'Turn it into a request', 'Kéréssé alakítás')}
                    </button>
                  )}
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Le message de confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div key={toast.n} className={s.toast} role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={ease}>
            <Check /> {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Stat({ label, value, hint, tone, icon, onClick }: { label: string; value: string; hint: string; tone: 'accent' | 'ok' | 'sand' | 'risk'; icon: React.ReactNode; onClick: () => void }) {
  const toneClass = { accent: s.toneAccent, ok: s.toneOk, sand: s.toneSand, risk: s.toneRisk }[tone]
  return (
    <button type="button" className={s.stat} onClick={onClick}>
      <span className={s.statHead}>
        <span>{label}</span>
        <span className={cx(s.statIcon, toneClass)}>{icon}</span>
      </span>
      <span className={s.statValue}>{value}</span>
      <span className={s.statHint}>{hint}</span>
    </button>
  )
}

function ReqRow({ r, t, withStatus, onOpen }: { r: DemoRequest; t: (x: L) => string; withStatus?: boolean; onOpen: () => void }) {
  return (
    <button type="button" className={s.row} onClick={onOpen}>
      <span className={s.rowMain}>
        <span className={s.rowTitle}>{t(r.title)}</span>
        <span className={s.rowMeta}>{r.guest} · {t(r.date)}</span>
        {withStatus && <span className={cx(s.pill, STATUS_CLASS[r.status])}>{t(STATUS_LABEL[r.status])}</span>}
      </span>
      <ChevronRight className={s.chev} />
    </button>
  )
}

function NavItem({ on, icon, label, badge, onClick }: { on: boolean; icon: React.ReactNode; label: string; badge?: number; onClick: () => void }) {
  return (
    <button type="button" className={cx(s.navItem, on && s.navOn)} onClick={onClick} aria-current={on ? 'page' : undefined}>
      {icon}
      {label}
      {badge ? <span className={s.navBadge}>{badge}</span> : null}
    </button>
  )
}
