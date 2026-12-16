/**
 * LES PAGES DE NICHE (08/12/2026).
 *
 * Une page par métier, en anglais et en français, envoyée par lien direct :
 * hors du menu et hors du sitemap, en noindex. Les pages piliers
 * (lib/pillars.ts) gardent le référencement.
 *
 * Le gabarit (components/niche/NicheLanding.tsx) : le métier dans le titre,
 * une phrase directe, trois preuves, les problèmes dans les mots du métier,
 * ce qu'on construit, un cas réel, le comparatif, le fondateur, la FAQ,
 * l'agenda.
 *
 * Suivi : un lien par accroche, `?ref=<accroche>` (ex. /for/yachting/?ref=li-a2).
 * Calendly le reçoit en utm_term (components/ui/CalendlyInline.tsx).
 *
 * ⚠︎ RÈGLES DE CONTENU : rien d'inventé ; le seul chiffre est celui de Nathan
 * (« 10 h par semaine », 08/12/2026) ; aucun prix, aucune durée d'offre ;
 * aucun client nommé ; les cas sont ceux déjà publiés, anonymes ; les visuels
 * sont des démos à données fictives.
 */
/* The niche pages exist in French and English only (noindex, outside the
   menu): their text keeps two languages, unlike the pillar pages. */
type L = { fr: string; en: string }
import { NICHE_SLUGS } from '@/lib/routes'

export type NicheKey = 'yachting' | 'lifestyle' | 'propertyCare' | 'villas'

export type Niche = {
  key: NicheKey
  slug: { fr: string; en: string }
  meta: { title: L; description: L }
  label: L
  /** [début, fin en italique rouge] */
  h1: { fr: [string, string]; en: [string, string] }
  sub: L
  proofs: L[]
  mock: { kind: 'browser' | 'phone'; src: L; alt: L; ratio: string; host?: string }
  painsTitle: { fr: [string, string]; en: [string, string] }
  pains: { title: L; text: L }[]
  buildsTitle: { fr: [string, string]; en: [string, string] }
  builds: { title: L; text: L }[]
  /** Un cas déjà publié (lib/case-studies.ts), anonyme. */
  caseStudy: {
    slug: string
    tag: L
    title: L
    story: L
    facts: { label: L; value: L }[]
  }
  /** La ligne propre au métier dans le comparatif. */
  tradeRow: { market: L; hire: L; us: L }
  marketLabel: L
  faq: { q: L; a: L }[]
}

/* ——— Ce qui est commun à toutes les pages ——— */

export const PROOF_HOURS: L = {
  fr: 'Nos clients gagnent au moins 10 heures par semaine',
  en: 'Our clients get back at least 10 hours a week',
}
export const PROOF_CODE: L = {
  fr: 'Le code et les données sont à vous, à 100 %',
  en: 'You own the code and the data, 100%',
}
export const PROOF_FOUNDER: L = {
  fr: 'Celui qui vous répond est celui qui code',
  en: 'The person who answers you writes the code',
}

/** Le comparatif : NateSystem, un logiciel du marché, un développeur embauché. */
export const COMPARE_ROWS: { criterion: L; market: L; hire: L; us: L }[] = [
  {
    criterion: { fr: 'Votre façon de travailler', en: 'The way you work' },
    market: { fr: 'Vous vous adaptez au logiciel', en: 'You adapt to the software' },
    hire: { fr: 'Il la suit, une fois formé', en: 'They follow it, once trained' },
    us: { fr: 'Le logiciel la suit dès le départ', en: 'The software follows it from day one' },
  },
  {
    criterion: { fr: 'Le code et les données', en: 'The code and the data' },
    market: { fr: 'Chez l’éditeur, sur abonnement', en: 'With the vendor, on a subscription' },
    hire: { fr: 'À vous', en: 'Yours' },
    us: { fr: 'À vous, à 100 %', en: 'Yours, 100%' },
  },
  {
    criterion: { fr: 'Qui vous répond', en: 'Who answers you' },
    market: { fr: 'Un support', en: 'A support desk' },
    hire: { fr: 'Votre salarié', en: 'Your employee' },
    us: { fr: 'Celui qui code', en: 'The person who writes the code' },
  },
  {
    criterion: { fr: 'Un changement dont vous avez besoin', en: 'A change you need' },
    market: { fr: 'Il attend leur feuille de route', en: 'It waits for their roadmap' },
    hire: { fr: 'S’il a le temps', en: 'If they have the time' },
    us: { fr: 'Construit quand vous en avez besoin', en: 'Built when you need it' },
  },
  {
    criterion: { fr: 'Si vous arrêtez', en: 'If you stop' },
    market: { fr: 'Vous perdez l’outil', en: 'You lose the tool' },
    hire: { fr: 'Son savoir part avec lui', en: 'What they know leaves with them' },
    us: { fr: 'Vous gardez le code et les données', en: 'You keep the code and the data' },
  },
]

const FAQ_OWN = {
  q: { fr: 'À qui appartient le logiciel ?', en: 'Who owns the software?' },
  a: {
    fr: 'À vous. Le code et les données vous appartiennent à 100 %, c’est écrit dans le contrat. Ils sont hébergés en Europe ou aux États-Unis, selon où vous êtes.',
    en: 'You do. The code and the data are 100% yours, and the contract says so. They are hosted in Europe or in the United States, depending on where you are.',
  },
}
const FAQ_GONE = {
  q: { fr: 'Vous travaillez seul. Et si vous n’êtes plus là ?', en: 'You work alone. What if you are no longer around?' },
  a: {
    fr: 'Le code et les données sont à vous. N’importe quel développeur peut reprendre le code, vous n’êtes pas attaché à moi.',
    en: 'The code and the data are yours. Any developer can take over the code: you are not tied to me.',
  },
}
const FAQ_START = {
  q: { fr: 'Comment on commence ?', en: 'How do we start?' },
  a: {
    fr: 'Par un audit gratuit. Vous me montrez comment vous travaillez aujourd’hui, et vous repartez avec votre audit, que vous travailliez avec moi ensuite ou non.',
    en: 'With a free audit. You show me how you work today, and you leave with your audit, whether or not we work together afterwards.',
  },
}

/* ——— Yachting : charter et gestion de yachts ——— */
export const YACHTING_NICHE: Niche = {
  key: 'yachting',
  slug: NICHE_SLUGS.yachting,
  meta: {
    title: { fr: 'Logiciel sur mesure pour le yachting | NateSystem', en: 'Custom Software for Yachting Companies | NateSystem' },
    description: {
      fr: 'Demandes, devis, APA, relevés propriétaires et factures au même endroit, sur la façon dont votre société de yachting travaille déjà. Le code est à vous.',
      en: 'Enquiries, quotes, APA, owner statements and invoices in one place, shaped on how your yachting company already works. You own the code.',
    },
  },
  label: { fr: 'Yachting · Charter · Gestion', en: 'Yachting · Charter · Management' },
  h1: {
    fr: ['Le logiciel sur mesure des sociétés ', 'de charter et de gestion de yachts.'],
    en: ['Custom software for ', 'yacht charter and management companies.'],
  },
  sub: {
    fr: 'Je m’appelle Nathan. Je construis l’outil sur lequel tourne votre bureau : les demandes, les devis, l’APA, les relevés propriétaires et les factures au même endroit, sur la façon dont vous travaillez déjà.',
    en: 'I’m Nathan. I build the tool your office runs on: enquiries, quotes, APA, owner statements and invoices in one place, shaped on the way you already work.',
  },
  proofs: [PROOF_HOURS, PROOF_CODE, PROOF_FOUNDER],
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/yachting-fr.jpg', en: '/showcase/yachting-en.jpg' },
    alt: { fr: 'Yachts : prochain embarquement, avitaillement et brief d’équipage, démo', en: 'Yachts: next boarding, provisioning and crew brief, demo' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  painsTitle: { fr: ['Où partent ', 'vos heures aujourd’hui.'], en: ['Where your hours ', 'go today.'] },
  pains: [
    {
      title: { fr: 'Chaque demande repart de zéro', en: 'Every enquiry starts from scratch' },
      text: { fr: 'Disponibilités, tarifs, extras : chaque devis se refait à la main, bateau par bateau.', en: 'Availability, rates, extras: every quote is rebuilt by hand, boat by boat.' },
    },
    {
      title: { fr: 'Les relevés de fin de mois', en: 'Owner statements at month end' },
      text: { fr: 'Chaque dépense avancée pour un yacht doit finir sur le relevé de son propriétaire, ligne par ligne.', en: 'Every expense advanced for a yacht has to end up on its owner’s statement, line by line.' },
    },
    {
      title: { fr: 'Les factures et les paiements', en: 'Invoices and payments' },
      text: { fr: 'Acomptes, soldes et APA suivis dans des tableurs, et quelqu’un qui relance ce qui reste dû.', en: 'Deposits, balances and APA tracked in spreadsheets, and someone chasing what is still due.' },
    },
    {
      title: { fr: 'Tout vit dans WhatsApp', en: 'Everything lives in WhatsApp' },
      text: { fr: 'Clients, équipages et fournisseurs écrivent toute la journée, et les réponses restent dans un ou deux téléphones.', en: 'Clients, crews and suppliers write all day, and the answers stay in one or two phones.' },
    },
  ],
  buildsTitle: { fr: ['Un seul outil, ', 'construit autour de votre flotte.'], en: ['One tool, ', 'built around your fleet.'] },
  builds: [
    { title: { fr: 'Les demandes et les devis', en: 'Enquiries and quotes' }, text: { fr: 'Toutes les demandes dans une liste. Le devis se monte depuis votre flotte et vos tarifs, à vos couleurs.', en: 'Every enquiry in one list. The quote is built from your fleet and your rates, in your colours.' } },
    { title: { fr: 'Acomptes, soldes et APA', en: 'Deposits, balances and APA' }, text: { fr: 'Pour chaque réservation : ce qui est payé, ce qui reste dû, et pour quand.', en: 'For each booking: what is paid, what is still due, and by when.' } },
    { title: { fr: 'Les factures', en: 'Invoices' }, text: { fr: 'Elles partent de l’outil, au client ou au propriétaire, avec votre numérotation.', en: 'They go out from the tool, to the client or the owner, with your numbering.' } },
    { title: { fr: 'Les relevés propriétaires', en: 'Owner statements' }, text: { fr: 'Chaque dépense rattachée à son yacht avec sa facture. Le relevé part après votre validation.', en: 'Every expense tied to its yacht with its receipt. The statement goes out once you approve it.' } },
    { title: { fr: 'Les espaces propriétaires et clients', en: 'Owner and client spaces' }, text: { fr: 'Le propriétaire voit ses relevés. Le client voit ce qu’il a payé et ce qu’il lui reste à payer.', en: 'Owners see their statements. Charter clients see what they have paid and what is left.' } },
    { title: { fr: 'Le téléphone, à bord', en: 'A phone, on board' }, text: { fr: 'Check-in, check-out et entretien depuis le téléphone, photos comprises.', en: 'Check-in, check-out and maintenance from a phone, photos included.' } },
  ],
  caseStudy: {
    slug: 'yacht-management-company-tivat',
    tag: { fr: 'Charter et gestion de yachts · Tivat', en: 'Yacht charter & management · Tivat' },
    title: {
      fr: 'Suivre chaque yacht, de son entrée en gestion au rapport mensuel du propriétaire',
      en: 'Following every yacht, from the day it comes into management to the owner’s monthly report',
    },
    story: {
      fr: 'Une société de charter et de gestion de yachts à Tivat suivait tout dans des fichiers Excel et des messages. Chaque bateau a maintenant sa page : l’entrée en gestion étape par étape, les contrôles avec photos depuis le téléphone du capitaine, un espace client qui montre ce qui est payé. Chaque mois, le rapport par yacht se prépare à partir de ce que l’équipe a déjà saisi.',
      en: 'A yacht charter and management company in Tivat tracked everything in Excel files and messages. Every boat now has its own page: onboarding step by step, checks with photos from the captain’s phone, a client space that shows what is paid. Every month, the report per yacht is prepared from what the team has already entered.',
    },
    facts: [
      { label: { fr: 'En production', en: 'In production' }, value: { fr: 'depuis novembre 2026', en: 'since November 2026' } },
      { label: { fr: 'Le site', en: 'The website' }, value: { fr: 'ses demandes arrivent dans le logiciel', en: 'its enquiries land in the software' } },
      { label: { fr: 'Le code', en: 'The code' }, value: { fr: 'au client', en: 'owned by the client' } },
    ],
  },
  marketLabel: { fr: 'Logiciel de yachting du marché', en: 'Off-the-shelf yacht software' },
  tradeRow: {
    market: { fr: 'Le modèle standard', en: 'The standard model' },
    hire: { fr: 'À lui apprendre', en: 'Has to learn it' },
    us: { fr: 'Charter, gestion, APA : je connais déjà', en: 'Charter, management, APA: I already know them' },
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner le logiciel que nous utilisons déjà ?', en: 'Do we have to drop the software we already use?' },
      a: {
        fr: 'Non. On part de ce que vous avez : certaines sociétés gardent leur outil de comptabilité ou de réservation, d’autres remplacent des tableurs et des fils WhatsApp. L’audit décide de ce qu’on garde.',
        en: 'No. We start from what you have. Some companies keep their accounting or booking tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
      },
    },
    FAQ_OWN,
    FAQ_GONE,
    {
      q: { fr: 'Ça marche sur téléphone, à bord ?', en: 'Does it work on a phone, on board?' },
      a: { fr: 'Oui. L’équipe fait les check-in et les check-out depuis son téléphone, photos comprises.', en: 'Yes. Your team checks boats in and out from a phone, photos included.' },
    },
    FAQ_START,
  ],
}

/* ——— Conciergerie lifestyle : clients privés, demandes très variées ——— */
export const LIFESTYLE_NICHE: Niche = {
  key: 'lifestyle',
  slug: NICHE_SLUGS.lifestyle,
  meta: {
    title: { fr: 'Logiciel sur mesure pour conciergerie privée | NateSystem', en: 'Custom Software for Lifestyle Concierges | NateSystem' },
    description: {
      fr: 'Chaque demande WhatsApp suivie jusqu’à la facture, avec vos partenaires et les préférences de chaque client, au même endroit. Le code est à vous.',
      en: 'Every WhatsApp request followed through to the invoice, with your partners and each client’s preferences, in one place. You own the code.',
    },
  },
  label: { fr: 'Conciergerie privée · Clients privés', en: 'Lifestyle concierge · Private clients' },
  h1: {
    fr: ['Le logiciel sur mesure ', 'des conciergeries privées.'],
    en: ['Custom software for ', 'lifestyle concierge companies.'],
  },
  sub: {
    fr: 'Je m’appelle Nathan. Je construis l’outil derrière votre service : chaque demande qui arrive sur WhatsApp devient un devis, suivie avec vos partenaires jusqu’à la facture, et chaque client retrouve ses préférences.',
    en: 'I’m Nathan. I build the tool behind your service: every request that comes in on WhatsApp becomes a quote, followed with your partners through to the invoice, and every client’s preferences are kept.',
  },
  proofs: [PROOF_HOURS, PROOF_CODE, PROOF_FOUNDER],
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/concierge-fr.jpg', en: '/showcase/concierge-en.jpg' },
    alt: { fr: 'Conciergerie : les demandes à traiter, démo', en: 'Concierge: the requests to handle, demo' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  painsTitle: { fr: ['Où partent ', 'vos heures aujourd’hui.'], en: ['Where your hours ', 'go today.'] },
  pains: [
    {
      title: { fr: 'Les demandes arrivent à toute heure', en: 'Requests come in at all hours' },
      text: { fr: 'Sur WhatsApp, au téléphone, par e-mail, et toutes passent par vous.', en: 'On WhatsApp, by phone, by email, and all of them go through you.' },
    },
    {
      title: { fr: 'Chaque devis se refait à la main', en: 'Every quote is rebuilt by hand' },
      text: { fr: 'Une table, un chauffeur, un bateau, une villa : chaque demande repart de zéro.', en: 'A table, a driver, a boat, a villa: every request starts from scratch.' },
    },
    {
      title: { fr: 'Quel partenaire a confirmé ?', en: 'Which partner confirmed?' },
      text: { fr: 'Les partenaires se relancent un par un, et la réponse est quelque part dans un fil.', en: 'Partners are chased one by one, and the answer is somewhere in a thread.' },
    },
    {
      title: { fr: 'L’administratif prend vos soirées', en: 'Admin takes your evenings' },
      text: { fr: 'Devis, factures, fichier clients : des heures qui ne vont pas à vos clients.', en: 'Quotes, invoices, client files: hours that do not go to your clients.' },
    },
  ],
  buildsTitle: { fr: ['Chaque demande suivie, ', 'jusqu’à la facture.'], en: ['Every request followed, ', 'through to the invoice.'] },
  builds: [
    { title: { fr: 'Toutes les demandes au même endroit', en: 'Every request in one place' }, text: { fr: 'Attribuées à quelqu’un, avec leur statut, d’où qu’elles viennent.', en: 'Assigned to someone, with their status, wherever they come from.' } },
    { title: { fr: 'La fiche de chaque client', en: 'Each client’s profile' }, text: { fr: 'Ses préférences, ses adresses, ses habitudes et tout ce qui a été fait pour lui.', en: 'Their preferences, addresses, habits and everything done for them.' } },
    { title: { fr: 'Les devis', en: 'Quotes' }, text: { fr: 'Montés depuis votre grille de prix, à vos couleurs.', en: 'Built from your price grid, in your colours.' } },
    { title: { fr: 'Les partenaires', en: 'Partners' }, text: { fr: 'Qui a accepté, qui a refusé, qui relancer. Ils voient leur mission, jamais le numéro de vos clients.', en: 'Who accepted, who declined, who to chase. They see their job, never your clients’ numbers.' } },
    { title: { fr: 'Les factures et les extras', en: 'Invoices and extras' }, text: { fr: 'Préparées depuis ce qui a été fait, chaque extra compris.', en: 'Prepared from what was done, every extra included.' } },
    { title: { fr: 'Le compte rendu du client', en: 'The client report' }, text: { fr: 'Ce qui a été fait pour lui dans le mois, prêt à envoyer.', en: 'What was done for them this month, ready to send.' } },
  ],
  caseStudy: {
    slug: 'concierge-company-switzerland',
    tag: { fr: 'Conciergerie · Suisse', en: 'Concierge company · Switzerland' },
    title: {
      fr: 'Un logiciel pour le bureau et une appli pour l’équipe, de la demande à la facture',
      en: 'Software for the office and an app for the team, from the request to the invoice',
    },
    story: {
      fr: 'Une conciergerie familiale en Suisse suivait ses tâches, son planning, ses clés et ses factures dans des fichiers séparés. Tout est maintenant dans un outil fait pour son métier : le bureau voit dans la minute ce que l’équipe fait sur place, et en fin de mois, ce qui sort du forfait se prépare en facture.',
      en: 'A family concierge business in Switzerland tracked its tasks, schedules, keys and invoices in separate files. It all lives in one tool made for the trade now: the office sees what the team does on site within a minute, and at month end, everything outside the flat fee is prepared as an invoice.',
    },
    facts: [
      { label: { fr: 'En production', en: 'In production' }, value: { fr: 'depuis novembre 2026', en: 'since November 2026' } },
      { label: { fr: 'L’équipe', en: 'The team' }, value: { fr: 'une appli sur chaque téléphone', en: 'an app on every phone' } },
      { label: { fr: 'Le code', en: 'The code' }, value: { fr: 'au client, écrit dans le contrat', en: 'owned by the client, in the contract' } },
    ],
  },
  marketLabel: { fr: 'Logiciel de conciergerie du marché', en: 'Off-the-shelf concierge software' },
  tradeRow: {
    market: { fr: 'Pensé pour la location ou l’hôtel', en: 'Built for rentals or hotels' },
    hire: { fr: 'À lui apprendre', en: 'Has to learn it' },
    us: { fr: 'Demandes, partenaires, préférences : je connais déjà', en: 'Requests, partners, preferences: I already know them' },
  },
  faq: [
    {
      q: { fr: 'Mes clients écrivent sur WhatsApp. Que devient ce canal ?', en: 'My clients write on WhatsApp. What happens to that?' },
      a: {
        fr: 'Vos clients continuent de vous écrire où ils veulent. Chaque demande est notée dans l’outil, attribuée et suivie, pour que rien ne reste dans un téléphone.',
        en: 'Your clients keep writing wherever they like. Each request is logged in the tool, assigned and followed, so nothing stays stuck in a phone.',
      },
    },
    {
      q: { fr: 'Nos partenaires voient-ils les coordonnées de nos clients ?', en: 'Do our partners see our clients’ contact details?' },
      a: {
        fr: 'Non. Le partenaire voit sa mission et répond s’il l’accepte. Les numéros de vos clients restent chez vous.',
        en: 'No. A partner sees their job and replies whether they accept it. Your clients’ numbers stay with you.',
      },
    },
    FAQ_OWN,
    FAQ_GONE,
    FAQ_START,
  ],
}

/* ——— Intendance : chalets, immeubles, équipe sur le terrain ——— */
export const PROPERTY_CARE_NICHE: Niche = {
  key: 'propertyCare',
  slug: NICHE_SLUGS.propertyCare,
  meta: {
    title: { fr: 'Logiciel sur mesure pour l’intendance de propriétés | NateSystem', en: 'Custom Software for Property Care Companies | NateSystem' },
    description: {
      fr: 'Chaque passage noté depuis le téléphone avec photos, les extras facturés en fin de mois, le compte rendu prêt pour le propriétaire. Le code est à vous.',
      en: 'Every visit logged from a phone with photos, extras invoiced at month end, the report ready for the owner. You own the code.',
    },
  },
  label: { fr: 'Intendance · Chalets · Immeubles', en: 'Property care · Chalets · Buildings' },
  h1: {
    fr: ['Le logiciel sur mesure ', 'des conciergeries de propriétés.'],
    en: ['Custom software for ', 'property care companies.'],
  },
  sub: {
    fr: 'Je m’appelle Nathan. Je construis l’outil que partagent votre bureau et votre équipe sur le terrain : chaque passage noté depuis le téléphone avec ses photos, les extras facturés en fin de mois, le compte rendu prêt à partir chez le propriétaire.',
    en: 'I’m Nathan. I build the tool your office and your field team share: every visit logged from a phone with its photos, extras invoiced at month end, and the report ready to go to the owner.',
  },
  proofs: [PROOF_HOURS, PROOF_CODE, PROOF_FOUNDER],
  mock: {
    kind: 'phone',
    src: { fr: '/showcase/app-team-fr.jpg', en: '/showcase/app-team-en.jpg' },
    alt: { fr: 'Application de l’équipe : la journée sur le terrain, démo', en: 'Team app: the day in the field, demo' },
    ratio: '390 / 760',
  },
  painsTitle: { fr: ['Où partent ', 'vos heures aujourd’hui.'], en: ['Where your hours ', 'go today.'] },
  pains: [
    {
      title: { fr: 'Le passage a-t-il été fait ?', en: 'Was the visit done?' },
      text: { fr: 'Pour le prouver, il faut retrouver la bonne photo dans le bon téléphone.', en: 'To prove it, someone has to find the right photo on the right phone.' },
    },
    {
      title: { fr: 'Les extras qui se perdent', en: 'Extras that slip through' },
      text: { fr: 'Du sel, un dépannage, une machine louée : ce qui n’est pas noté n’arrive jamais sur la facture.', en: 'Salt, a call-out, a rented machine: what is not written down never reaches the invoice.' },
    },
    {
      title: { fr: 'Le planning refait chaque semaine', en: 'The schedule rebuilt every week' },
      text: { fr: 'Les tâches qui reviennent, la tournée de neige, qui va où : tout se refait à la main.', en: 'Recurring tasks, the snow round, who goes where: all of it redone by hand.' },
    },
    {
      title: { fr: 'Les propriétaires qui attendent', en: 'Owners waiting for news' },
      text: { fr: 'Les comptes rendus se montent à la main, et partent en retard.', en: 'Reports are put together by hand, and go out late.' },
    },
  ],
  buildsTitle: { fr: ['Le bureau et le terrain, ', 'dans le même outil.'], en: ['The office and the field, ', 'in the same tool.'] },
  builds: [
    { title: { fr: 'Les tâches qui reviennent', en: 'Recurring tasks' }, text: { fr: 'Chaque jour, chaque semaine ou tel jour : elles se créent seules et le planning se prépare à l’avance.', en: 'Daily, weekly or on a set day: they create themselves and the schedule is prepared ahead.' } },
    { title: { fr: 'L’appli de l’équipe', en: 'The team’s app' }, text: { fr: 'La journée, l’arrivée sur place, les photos. Elle marche sans réseau et se synchronise au retour.', en: 'The day, arrival on site, photos. It works without a network and syncs when it is back.' } },
    { title: { fr: 'Forfaits, extras et factures', en: 'Flat fees, extras and invoices' }, text: { fr: 'Ce qui est compris, ce qui est en plus, et la facture du mois préparée sans rien oublier.', en: 'What is included, what is extra, and the month’s invoice prepared without forgetting anything.' } },
    { title: { fr: 'Le compte rendu de visite', en: 'The visit report' }, text: { fr: 'Par lieu, depuis ce que l’équipe a noté sur place.', en: 'Per site, from what the team logged on site.' } },
    { title: { fr: 'La tournée de neige', en: 'The snow round' }, text: { fr: 'Lancée en un clic, chacun avec ses immeubles.', en: 'Launched in one click, each person with their own buildings.' } },
    { title: { fr: 'Les clés et les absences', en: 'Keys and leave' }, text: { fr: 'Qui a quelle clé, et qui est absent quand.', en: 'Who holds which key, and who is off when.' } },
  ],
  caseStudy: {
    slug: 'concierge-company-switzerland',
    tag: { fr: 'Conciergerie de propriétés · Suisse', en: 'Property care · Switzerland' },
    title: {
      fr: 'De la tournée de neige à la facture, pour une conciergerie de montagne',
      en: 'From the snow round to the invoice, for a mountain-resort concierge',
    },
    story: {
      fr: 'Une conciergerie familiale entretient chalets et immeubles dans une station de montagne en Suisse. Les tâches, le planning, les clés et les factures se suivaient dans des fichiers séparés. Le bureau a maintenant son logiciel, chaque collaborateur a l’appli sur son téléphone, et le fondateur a lancé la première tournée de neige de la saison depuis l’appli.',
      en: 'A family concierge business looks after chalets and apartment buildings in a Swiss mountain resort. Tasks, schedules, keys and invoices were tracked in separate files. The office now has its software, every team member has the app on their phone, and the founder launched the season’s first snow round from the app.',
    },
    facts: [
      { label: { fr: 'En production', en: 'In production' }, value: { fr: 'depuis novembre 2026', en: 'since November 2026' } },
      { label: { fr: 'Factures', en: 'Invoices' }, value: { fr: 'QR-facture suisse, à sa façon', en: 'Swiss QR-bill, his way' } },
      { label: { fr: 'Le code', en: 'The code' }, value: { fr: 'au client, écrit dans le contrat', en: 'owned by the client, in the contract' } },
    ],
  },
  marketLabel: { fr: 'Logiciel du marché', en: 'Off-the-shelf software' },
  tradeRow: {
    market: { fr: 'Pensé pour la location à la nuitée', en: 'Built for nightly rentals' },
    hire: { fr: 'À lui apprendre', en: 'Has to learn it' },
    us: { fr: 'Passages, forfaits, extras : je connais déjà', en: 'Visits, flat fees, extras: I already know them' },
  },
  faq: [
    {
      q: { fr: 'L’équipe peut-elle l’utiliser sur place, sans réseau ?', en: 'Can the team use it on site, without a network?' },
      a: {
        fr: 'Oui. L’appli marche sans réseau et se synchronise dès qu’il revient. Le bureau voit ce qui a été fait.',
        en: 'Yes. The app works without a network and syncs as soon as it is back. The office sees what was done.',
      },
    },
    {
      q: { fr: 'Les extras hors forfait se retrouvent-ils sur la facture ?', en: 'Do extras outside the flat fee end up on the invoice?' },
      a: {
        fr: 'Oui. L’outil sait ce que comprend le forfait et ce qui se facture en plus, et chaque extra revient sur la facture du mois.',
        en: 'Yes. The tool knows what the flat fee covers and what is billed on top, and every extra comes back on the month’s invoice.',
      },
    },
    FAQ_OWN,
    FAQ_GONE,
    FAQ_START,
  ],
}

/* ——— Gestion de villas : maisons, propriétaires, prestataires ——— */
export const VILLAS_NICHE: Niche = {
  key: 'villas',
  slug: NICHE_SLUGS.villas,
  meta: {
    title: { fr: 'Logiciel sur mesure pour gestionnaires de villas | NateSystem', en: 'Custom Software for Villa Management | NateSystem' },
    description: {
      fr: 'Interventions, prestataires, dépenses refacturées et espace propriétaire, maison par maison, sur la façon dont vous travaillez déjà. Le code est à vous.',
      en: 'Jobs, suppliers, recharged expenses and an owner space, house by house, shaped on the way you already work. You own the code.',
    },
  },
  label: { fr: 'Gestion de villas · Propriétaires', en: 'Villa management · Owners' },
  h1: {
    fr: ['Le logiciel sur mesure ', 'des gestionnaires de villas.'],
    en: ['Custom software for ', 'villa management companies.'],
  },
  sub: {
    fr: 'Je m’appelle Nathan. Je construis l’outil qui fait tourner vos maisons : les interventions et les prestataires maison par maison, les dépenses refacturées aux propriétaires, et un espace où chaque propriétaire retrouve ses comptes rendus.',
    en: 'I’m Nathan. I build the tool that runs your houses: jobs and suppliers house by house, expenses recharged to owners, and a space where each owner finds their reports.',
  },
  proofs: [PROOF_HOURS, PROOF_CODE, PROOF_FOUNDER],
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/villas-fr.jpg', en: '/showcase/villas-en.jpg' },
    alt: { fr: 'Séjours : chiffres de la saison et réservations par villa, démo', en: 'Stays: season figures and bookings per villa, demo' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  painsTitle: { fr: ['Où partent ', 'vos heures aujourd’hui.'], en: ['Where your hours ', 'go today.'] },
  pains: [
    {
      title: { fr: 'Les propriétaires veulent des nouvelles', en: 'Owners want news' },
      text: { fr: 'Chaque nouvelle est un message, une photo, un appel.', en: 'Every update is a message, a photo, a call.' },
    },
    {
      title: { fr: 'Les prestataires, un par un', en: 'Suppliers, one by one' },
      text: { fr: 'Ménage, jardin, piscine, travaux : chacun se coordonne à la main.', en: 'Cleaning, garden, pool, works: each one coordinated by hand.' },
    },
    {
      title: { fr: 'Les dépenses à refacturer', en: 'Expenses to recharge' },
      text: { fr: 'Chaque dépense doit retrouver son propriétaire, au prix coûtant ou avec votre commission.', en: 'Every expense has to find its owner, at cost or with your commission.' },
    },
    {
      title: { fr: 'Chaque nouvelle maison repart de zéro', en: 'Every new house starts from zero' },
      text: { fr: 'Avant qu’elle soit prête, la liste des étapes se refait à la main.', en: 'Before it is ready, the list of steps is redone by hand.' },
    },
  ],
  buildsTitle: { fr: ['Chaque maison, ', 'son propriétaire, ses interventions.'], en: ['Every house, ', 'its owner, its jobs.'] },
  builds: [
    { title: { fr: 'Les interventions', en: 'Jobs' }, text: { fr: 'Planifiées, attribuées et prouvées en photo, maison par maison.', en: 'Scheduled, assigned and proven with photos, house by house.' } },
    { title: { fr: 'Les tâches qui reviennent', en: 'Recurring tasks' }, text: { fr: 'Elles se créent seules et se cochent sur place, depuis le téléphone.', en: 'They create themselves and get ticked off on site, from a phone.' } },
    { title: { fr: 'Forfaits, extras et refacturation', en: 'Packages, extras and recharges' }, text: { fr: 'Ce qui est compris, ce qui est en plus, et les dépenses refacturées avec votre commission.', en: 'What is included, what is extra, and expenses recharged with your commission.' } },
    { title: { fr: 'Le compte rendu du propriétaire', en: 'The owner report' }, text: { fr: 'Préparé depuis le terrain, avec ce qui a été fait et ce qui a été dépensé.', en: 'Prepared from the field, with what was done and what was spent.' } },
    { title: { fr: 'La mise en route d’une maison', en: 'Onboarding a new house' }, text: { fr: 'Chaque étape suivie jusqu’à ce qu’elle soit prête.', en: 'Every step followed until it is ready.' } },
    { title: { fr: 'L’espace propriétaire', en: 'The owner space' }, text: { fr: 'Chaque propriétaire voit sa maison, ses comptes rendus et ses documents.', en: 'Each owner sees their house, their reports and their documents.' } },
  ],
  caseStudy: {
    slug: 'concierge-company-switzerland',
    tag: { fr: 'Chalets et immeubles · Suisse', en: 'Chalets and buildings · Switzerland' },
    title: {
      fr: 'Chaque propriété avec ses tâches, son équipe et sa facture, dans un seul outil',
      en: 'Every property with its tasks, its team and its invoice, in a single tool',
    },
    story: {
      fr: 'Une conciergerie familiale entretient chalets et immeubles dans une station de montagne en Suisse. Chaque propriété a maintenant son adresse et son payeur, les tâches qui reviennent ont leur rythme, et l’équipe note ses passages depuis son téléphone. En fin de mois, ce qui sort du forfait se prépare en facture.',
      en: 'A family concierge business looks after chalets and apartment buildings in a Swiss mountain resort. Every property now has its address and its payer, recurring tasks have their rhythm, and the team logs its visits from a phone. At month end, everything outside the flat fee is prepared as an invoice.',
    },
    facts: [
      { label: { fr: 'En production', en: 'In production' }, value: { fr: 'depuis novembre 2026', en: 'since November 2026' } },
      { label: { fr: 'Le planning', en: 'The schedule' }, value: { fr: 'préparé deux semaines à l’avance', en: 'prepared two weeks ahead' } },
      { label: { fr: 'Le code', en: 'The code' }, value: { fr: 'au client, écrit dans le contrat', en: 'owned by the client, in the contract' } },
    ],
  },
  marketLabel: { fr: 'Logiciel de location du marché', en: 'Off-the-shelf rental software' },
  tradeRow: {
    market: { fr: 'Pensé pour les réservations et les annonces', en: 'Built for bookings and listings' },
    hire: { fr: 'À lui apprendre', en: 'Has to learn it' },
    us: { fr: 'Maisons, propriétaires, prestataires : je connais déjà', en: 'Houses, owners, suppliers: I already know them' },
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner notre outil de réservation ?', en: 'Do we have to drop our booking tool?' },
      a: {
        fr: 'Non. Si vous louez aussi à la nuitée, votre outil de réservation peut rester. L’outil sur mesure prend l’entretien, les prestataires et la relation avec les propriétaires. L’audit décide de ce qu’on garde.',
        en: 'No. If you also rent by the night, your booking tool can stay. The custom tool takes care of upkeep, suppliers and owner relations. The audit decides what stays.',
      },
    },
    {
      q: { fr: 'Comment le propriétaire sait-il que le travail a été fait ?', en: 'How does the owner know the work was done?' },
      a: {
        fr: 'Chaque intervention est prouvée en photo sur place. Le compte rendu en part, et le propriétaire le retrouve dans son espace.',
        en: 'Each job is proven with photos on site. The owner report is prepared from them, and the owner finds it in their own space.',
      },
    },
    FAQ_OWN,
    FAQ_GONE,
    FAQ_START,
  ],
}

export const NICHES: Niche[] = [YACHTING_NICHE, LIFESTYLE_NICHE, PROPERTY_CARE_NICHE, VILLAS_NICHE]

export function nicheBySlug(slug: string, lang: 'fr' | 'en'): Niche | undefined {
  return NICHES.find((n) => n.slug[lang] === slug)
}

/** L'adresse d'une page de niche : /for/<slug> en anglais, /fr/pour/<slug> en français. */
export function nichePath(n: Niche, lang: 'fr' | 'en'): string {
  return lang === 'fr' ? `/fr/pour/${n.slug.fr}` : `/for/${n.slug.en}`
}
