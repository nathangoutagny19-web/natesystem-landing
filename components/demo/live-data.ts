/**
 * LES DONNÉES DE LA DÉMO JOUABLE (2 décembre 2026).
 *
 * Tout est fictif, repris du prospect « demo-villas » du kit de démo
 * (~/Projects/Prototypes/demo-kit/prospects/demo-villas.ts) : la maison
 * « Demeures & Cimes », Camille Rivière, les villas Solenne, Orsay, Camille,
 * les familles Moreau, Lindgren, Bianchi. Aucun nom, lieu, prix ou écran ne
 * vient d'un client ou d'un prospect réel. Ne jamais y mettre de vraie donnée.
 *
 * Trois langues depuis le 16/12/2026 : sur le site hongrois, la démo est
 * entièrement en hongrois (dates « jún. 22., hétfő », heures sur 24 h,
 * montants « 2 900 € » comme le reste du site hongrois).
 */

export type DemoLang = 'fr' | 'en' | 'hu'
export type L = { fr: string; en: string; hu: string }

export type ReqStatus = 'needs' | 'new' | 'progress' | 'waiting' | 'confirmed' | 'done'

export type DemoRequest = {
  id: string
  title: L
  guest: string
  villa: string
  date: L
  supplier?: string
  amount?: L
  status: ReqStatus
  /** Pourquoi elle remonte à la direction (seulement pour « needs »). */
  why?: L
}

export const STATUS_LABEL: Record<ReqStatus, L> = {
  needs: { fr: 'A besoin de vous', en: 'Needs you', hu: 'Önre vár' },
  new: { fr: 'Nouvelle', en: 'New', hu: 'Új' },
  progress: { fr: 'En cours', en: 'In progress', hu: 'Folyamatban' },
  waiting: { fr: 'Attente prestataire', en: 'Waiting for supplier', hu: 'Szolgáltatóra vár' },
  confirmed: { fr: 'Confirmée', en: 'Confirmed', hu: 'Megerősítve' },
  done: { fr: 'Terminée', en: 'Done', hu: 'Teljesítve' },
}

/** L'étape de la frise (0 reçue, 1 devis, 2 confirmée, 3 terminée). */
export const STATUS_STEP: Record<ReqStatus, number> = { needs: 1, new: 0, progress: 1, waiting: 1, confirmed: 2, done: 3 }

export const REQUESTS: DemoRequest[] = [
  {
    id: 'boat',
    title: { fr: 'Aurore · journée aux îles de Lérins', en: 'Aurore · day at the Lérins islands', hu: 'Aurore · egy nap a Lérins-szigeteken' },
    guest: 'Claire Moreau',
    villa: 'Villa Solenne',
    date: { fr: 'Lun. 22 juin', en: 'Mon 22 June', hu: 'jún. 22., hétfő' },
    supplier: 'Cap Bleu Navigation',
    amount: { fr: '2 900 €', en: '€2,900', hu: '2 900 €' },
    status: 'needs',
    why: { fr: 'Au-dessus de 2 000 €, votre accord est demandé.', en: 'Above €2,000, your approval is required.', hu: '2 000 € felett az Ön jóváhagyása szükséges.' },
  },
  {
    id: 'nanny',
    title: { fr: 'Nanny · vendredi soir, 2 enfants', en: 'Nanny · Friday evening, 2 children', hu: 'Bébiszitter · péntek este, 2 gyerek' },
    guest: 'Erik Lindgren',
    villa: 'Villa Orsay',
    date: { fr: 'Ven. 19 juin', en: 'Fri 19 June', hu: 'jún. 19., péntek' },
    supplier: 'Les Petites Ailes',
    status: 'new',
  },
  {
    id: 'van',
    title: { fr: 'Van Èze → aéroport de Nice · 9 h 30', en: 'Van Èze → Nice airport · 9:30', hu: 'Kisbusz Èze → nizzai repülőtér · 9:30' },
    guest: 'Erik Lindgren',
    villa: 'Villa Orsay',
    date: { fr: 'Sam. 20 juin', en: 'Sat 20 June', hu: 'jún. 20., szombat' },
    supplier: 'Navettes Riviera Est',
    amount: { fr: '260 €', en: '€260', hu: '260 €' },
    status: 'waiting',
  },
  {
    id: 'flowers',
    title: { fr: 'Fleurs blanches et champagne · anniversaire', en: 'White flowers and champagne · anniversary', hu: 'Fehér virágok és pezsgő · évforduló' },
    guest: 'Claire Moreau',
    villa: 'Villa Solenne',
    date: { fr: 'Sam. 20 juin', en: 'Sat 20 June', hu: 'jún. 20., szombat' },
    status: 'progress',
  },
  {
    id: 'chef',
    title: { fr: 'Chef Bastide · dîner d’arrivée, 10 couverts', en: 'Chef Bastide · arrival dinner for 10', hu: 'Chef Bastide · érkezési vacsora 10 főre' },
    guest: 'Claire Moreau',
    villa: 'Villa Solenne',
    date: { fr: 'Sam. 20 juin', en: 'Sat 20 June', hu: 'jún. 20., szombat' },
    supplier: 'Chef Bastide',
    amount: { fr: '1 500 €', en: '€1,500', hu: '1 500 €' },
    status: 'confirmed',
  },
  {
    id: 'spa',
    title: { fr: '4 massages à la villa', en: '4 massages at the villa', hu: '4 masszázs a villában' },
    guest: 'Lena Hoffmann',
    villa: 'Villa Camille',
    date: { fr: 'Mar. 9 juin', en: 'Tue 9 June', hu: 'jún. 9., kedd' },
    supplier: 'Mains de Sel',
    status: 'done',
  },
]

export type StayCheck = { id: string; label: L; done: boolean }
export type DemoStay = {
  id: string
  family: L
  villa: string
  place: string
  dates: L
  guests: L
  phase: 'in' | 'arriving' | 'upcoming'
  pay: { label: L; tone: 'ok' | 'warn' | 'risk' }
  tone: string
  checks: StayCheck[]
}

const check = (id: string, fr: string, en: string, hu: string, done: boolean): StayCheck => ({ id, label: { fr, en, hu }, done })

export const STAYS: DemoStay[] = [
  {
    id: 'moreau',
    family: { fr: 'Famille Moreau', en: 'Moreau family', hu: 'Moreau család' },
    villa: 'Villa Solenne',
    place: 'Cap d’Antibes',
    dates: { fr: '20 → 27 juin', en: '20 → 27 June', hu: 'június 20. → 27.' },
    guests: { fr: '10 personnes', en: '10 guests', hu: '10 fő' },
    phase: 'arriving',
    pay: { label: { fr: 'Payé', en: 'Paid', hu: 'Fizetve' }, tone: 'ok' },
    tone: '#2f6f8f',
    checks: [
      check('contract', 'Contrat signé', 'Contract signed', 'Szerződés aláírva', true),
      check('balance', 'Solde reçu', 'Balance received', 'Egyenleg beérkezett', true),
      check('time', 'Heure d’arrivée confirmée', 'Arrival time confirmed', 'Érkezési idő megerősítve', false),
      check('chef', 'Chef réservé pour le dîner', 'Chef booked for dinner', 'Séf lefoglalva a vacsorához', true),
      check('welcome', 'Panier d’accueil prêt', 'Welcome basket ready', 'Üdvözlőkosár kész', false),
    ],
  },
  {
    id: 'lindgren',
    family: { fr: 'Famille Lindgren', en: 'Lindgren family', hu: 'Lindgren család' },
    villa: 'Villa Orsay',
    place: 'Èze · bord de mer',
    dates: { fr: '13 → 20 juin', en: '13 → 20 June', hu: 'június 13. → 20.' },
    guests: { fr: '8 personnes', en: '8 guests', hu: '8 fő' },
    phase: 'in',
    pay: { label: { fr: 'Payé', en: 'Paid', hu: 'Fizetve' }, tone: 'ok' },
    tone: '#4f8f96',
    checks: [
      check('van', 'Van pour l’aéroport', 'Van to the airport', 'Kisbusz a repülőtérre', false),
      check('checkout', 'Heure de départ confirmée', 'Check-out time confirmed', 'Távozási idő megerősítve', true),
      check('review', 'Message de fin de séjour prêt', 'End-of-stay message ready', 'Búcsúüzenet kész', false),
    ],
  },
  {
    id: 'bianchi',
    family: { fr: 'Famille Bianchi', en: 'Bianchi family', hu: 'Bianchi család' },
    villa: 'Villa Alcyone',
    place: 'Cap d’Antibes · pinède',
    dates: { fr: '13 → 27 juin', en: '13 → 27 June', hu: 'június 13. → 27.' },
    guests: { fr: '13 personnes', en: '13 guests', hu: '13 fő' },
    phase: 'in',
    pay: { label: { fr: 'Solde en retard · 37 800 €', en: 'Balance overdue · €37,800', hu: 'Lejárt egyenleg · 37 800 €' }, tone: 'risk' },
    tone: '#5a6a86',
    checks: [
      check('reminder', 'Relance du solde envoyée', 'Balance reminder sent', 'Egyenleg-emlékeztető elküldve', false),
      check('linen', 'Changement de linge mercredi', 'Linen change on Wednesday', 'Ágyneműcsere szerdán', true),
    ],
  },
  {
    id: 'whitaker',
    family: { fr: 'Famille Whitaker', en: 'Whitaker family', hu: 'Whitaker család' },
    villa: 'Villa Lumière',
    place: 'Èze · village',
    dates: { fr: '4 → 18 juillet', en: '4 → 18 July', hu: 'július 4. → 18.' },
    guests: { fr: '6 personnes', en: '6 guests', hu: '6 fő' },
    phase: 'upcoming',
    pay: { label: { fr: 'Acompte reçu', en: 'Deposit received', hu: 'Előleg beérkezett' }, tone: 'warn' },
    tone: '#7a6f8f',
    checks: [
      check('contract', 'Contrat signé', 'Contract signed', 'Szerződés aláírva', true),
      check('pack', 'Pack conciergerie proposé', 'Concierge pack offered', 'Concierge-csomag felajánlva', true),
      check('balance', 'Solde dû le 20 mai', 'Balance due on 20 May', 'Egyenleg esedékes: május 20.', false),
    ],
  },
]

export type DemoMember = { id: string; name: string; role: L; today: L; tasks: L[] }

export const TEAM: DemoMember[] = [
  {
    id: 'helene',
    name: 'Hélène Duroc',
    role: { fr: 'Concierge · Côte', en: 'Concierge · Riviera', hu: 'Concierge · Riviéra' },
    today: { fr: '3 demandes à suivre', en: '3 requests to follow', hu: '3 követendő kérés' },
    tasks: [
      { fr: '10:00 · Fleurs et champagne, Villa Solenne', en: '10:00 · Flowers and champagne, Villa Solenne', hu: '10:00 · Virágok és pezsgő, Villa Solenne' },
      { fr: '14:30 · Rappeler Navettes Riviera Est', en: '14:30 · Call Navettes Riviera Est back', hu: '14:30 · Navettes Riviera Est visszahívása' },
      { fr: '17:00 · Nanny de vendredi, Villa Orsay', en: '17:00 · Friday’s nanny, Villa Orsay', hu: '17:00 · Pénteki bébiszitter, Villa Orsay' },
    ],
  },
  {
    id: 'nora',
    name: 'Nora Vidal',
    role: { fr: 'Gouvernante · Côte', en: 'Housekeeper · Riviera', hu: 'Házvezetőnő · Riviéra' },
    today: { fr: 'Villa Solenne, préparation', en: 'Villa Solenne, preparation', hu: 'Villa Solenne, előkészítés' },
    tasks: [
      { fr: '09:00 · Ménage complet, Villa Solenne', en: '09:00 · Full clean, Villa Solenne', hu: '09:00 · Teljes takarítás, Villa Solenne' },
      { fr: '15:00 · Linge, Villa Alcyone', en: '15:00 · Linen, Villa Alcyone', hu: '15:00 · Ágynemű, Villa Alcyone' },
    ],
  },
  {
    id: 'sofiane',
    name: 'Sofiane Belkacem',
    role: { fr: 'Mer et transferts', en: 'Sea & transfers', hu: 'Tenger és transzferek' },
    today: { fr: 'Aurore, brief du 22 juin', en: 'Aurore, brief for 22 June', hu: 'Aurore, eligazítás június 22-re' },
    tasks: [
      { fr: '11:00 · Avitaillement d’Aurore', en: '11:00 · Provisioning for Aurore', hu: '11:00 · Ellátmány beszerzése, Aurore' },
      { fr: '16:00 · Brief équipage', en: '16:00 · Crew brief', hu: '16:00 · A legénység eligazítása' },
    ],
  },
  {
    id: 'marc',
    name: 'Marc Antin',
    role: { fr: 'Relation propriétaires', en: 'Owner relations', hu: 'Kapcsolat a tulajdonosokkal' },
    today: { fr: 'Relevé de juin, Villa Orsay', en: 'June statement, Villa Orsay', hu: 'Júniusi kimutatás, Villa Orsay' },
    tasks: [{ fr: '12:00 · Relevé propriétaire, Villa Orsay', en: '12:00 · Owner statement, Villa Orsay', hu: '12:00 · Tulajdonosi kimutatás, Villa Orsay' }],
  },
]

export const PROVISIONS: { id: string; label: L; detail: L; price: L }[] = [
  { id: 'champagne', label: { fr: 'Champagne', en: 'Champagne', hu: 'Pezsgő' }, detail: { fr: '4 bouteilles · Cave du port', en: '4 bottles · Harbour cellar', hu: '4 palack · Kikötői borpince' }, price: { fr: '240 €', en: '€240', hu: '240 €' } },
  { id: 'fruits', label: { fr: 'Plateau de fruits', en: 'Fruit platter', hu: 'Gyümölcstál' }, detail: { fr: '10 pers. · Primeur du marché', en: 'For 10 · Market grocer', hu: '10 főre · Piaci zöldséges' }, price: { fr: '90 €', en: '€90', hu: '90 €' } },
  { id: 'kids', label: { fr: 'Gilets enfants', en: 'Children’s life jackets', hu: 'Mentőmellények gyerekeknek' }, detail: { fr: '2 · tailles 4 et 7 ans', en: '2 · ages 4 and 7', hu: '2 · 4 és 7 éves méret' }, price: { fr: 'inclus', en: 'included', hu: 'az ár tartalmazza' } },
]

export type DemoNotif = { id: string; text: L; time: L }

export const NOTIFS: DemoNotif[] = [
  {
    id: 'quote',
    text: { fr: 'Cap Bleu Navigation a envoyé le devis d’Aurore : 2 900 €.', en: 'Cap Bleu Navigation sent the quote for Aurore: €2,900.', hu: 'A Cap Bleu Navigation elküldte az Aurore árajánlatát: 2 900 €.' },
    time: { fr: 'il y a 12 min', en: '12 min ago', hu: '12 perce' },
  },
]
