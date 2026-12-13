/**
 * LES PAGES PILIERS PAR MÉTIER (stratégie SEO du 19 novembre 2026).
 *
 * Search Console au 19/11 : zéro apparition sur la niche. Ces pages donnent à
 * Google une page à classer par métier, sur l'angle que personne n'occupe :
 * « sur mesure + luxe » (recherches FR et EN du 19/11, rapport dans la
 * conversation). Une page française et une page anglaise par métier, avec
 * leur propre adresse, reliées par hreflang.
 *
 * ⚠︎ RÈGLES DE CONTENU (garde-fous-publication.md, CLAUDE.md) :
 *   - rien d'inventé : aucun chiffre, aucun témoignage, aucune référence ;
 *   - aucune promesse de résultat commercial, aucun prix, aucune durée ;
 *   - ce qu'on construit = des capacités réellement livrées dans le secteur
 *     (le yachting : ce qui a été construit en octobre et novembre 2026),
 *     décrites en général, jamais comme le système d'un client nommé ;
 *   - la comparaison avec les logiciels du marché reste honnête et ne nomme
 *     aucun éditeur.
 */

export type L = { fr: string; en: string }

export type Pillar = {
  key: string
  /** Le petit dessin du métier (SectorGlyph). */
  glyph: number
  path: { fr: string; en: string }
  meta: { title: L; description: L }
  /** Pour le schéma Service. */
  serviceType: L
  label: L
  h1: { fr: [string, string]; en: [string, string] }
  sub: L
  /** La réponse directe, juste sous l'en-tête : qui, quoi, où, pour qui. C'est
   *  le passage que reprennent Google et les moteurs de réponse (05/12/2026).
   *  Mêmes règles que le reste : aucun chiffre, aucun prix, aucune durée. */
  answer: L
  /** Dernière mise à jour du contenu (AAAA-MM-JJ) : affichée sur la page,
   *  déclarée en dateModified et reprise dans le sitemap. */
  updated: string
  /** Titres de section : [début, fin en italique rouge]. */
  whoTitle: { fr: [string, string]; en: [string, string] }
  buildsTitle: { fr: [string, string]; en: [string, string] }
  forWho: { title: L; text: L }[]
  pain: L
  builds: { title: L; text: L }[]
  compare: {
    intro: L
    rows: { criterion: L; market: L; custom: L }[]
    /** Pour les pages 3D (04/12/2026) : le titre et la colonne d'en face ne sont pas « logiciel du marché ». */
    title?: { fr: [string, string]; en: [string, string] }
    marketLabel?: L
  }
  faq: { q: L; a: L }[]
  /** Une maquette à la place du dessin, en haut de page (pages « Services »,
   *  01/12/2026). Une démo porte toujours la légende « données fictives ». */
  /** `live` : le téléphone devient la démo jouable (components/demo/LivePhoneDemo.tsx, 02/12/2026). */
  mock?: { kind: 'browser' | 'phone'; src: L; alt: L; caption: L; host?: string; ratio: string; live?: boolean }
  /** La démo 3D jouable, en pleine largeur sous le titre (components/demo/VelaEmbed.tsx, la démo Vela Residences, 04/12/2026). */
  scene3d?: { caption: L }
  /** Une illustration isométrique en haut de page, à la place de la maquette
   *  (components/home/iso, 13/12/2026 : page Branding). */
  iso?: 'branding'
  /** Les pages sœurs à lire aussi, affichées avec les guides (13/12/2026 : gestion de yachts ↔ charter). */
  related?: { href: L; title: L }[]
}

export const YACHTING: Pillar = {
  key: 'yachting',
  glyph: 0,
  /* Maquette de démo (01/12/2026), données fictives : aucune information client. */
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/yachting-fr.jpg', en: '/showcase/yachting-en.jpg' },
    alt: { fr: 'Yachts : prochain embarquement, avitaillement et brief d’équipage, démo', en: 'Yachts: next boarding, provisioning and crew brief, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software' },
  related: [
    { href: { fr: '/fr/logiciel-yacht-charter', en: '/yacht-charter-software' }, title: { fr: 'Logiciel de gestion de yacht charter', en: 'Yacht charter management software' } },
  ],
  meta: {
    title: {
      fr: 'Logiciel de gestion de yachts sur mesure | NateSystem',
      en: 'Custom Yacht Management Software | NateSystem',
    },
    description: {
      fr: 'Demandes, devis, facturation, APA, relevés propriétaires et fichier clients : un logiciel construit autour de votre société de yachting. Le code est à vous.',
      en: 'Enquiries, quotes, invoicing, APA, owner statements and client CRM: software built around your yacht charter or management company. You own the code.',
    },
  },
  serviceType: { fr: 'Logiciel de gestion de yachts sur mesure', en: 'Custom yacht management software' },
  label: { fr: 'Yachting · Charter · Gestion · Agents', en: 'Yachting · Charter · Management · Agents' },
  h1: {
    fr: ['Un logiciel de gestion de yachts, ', 'construit autour de votre flotte.'],
    en: ['Yacht management software, ', 'built around your fleet.'],
  },
  sub: {
    fr: 'Demandes, devis, APA, relevés propriétaires, équipage et documents au même endroit, sur la façon dont votre société travaille déjà. Conçu et codé à Tivat, au bord de Porto Montenegro. Le code et les données vous appartiennent.',
    en: 'Enquiries, quotes, APA, owner statements, crew and documents in one place, shaped on the way your company already works. Designed and coded in Tivat, by Porto Montenegro. You own the code and the data.',
  },
  answer: {
    fr: 'Un logiciel de gestion de yachts sur mesure est un outil construit sur la façon dont une société de charter ou de gestion travaille déjà, plutôt qu’un produit tout fait auquel l’équipe s’adapte. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les sociétés de charter, les gestionnaires de yachts, les agents et les brokers : demandes, devis, APA, relevés propriétaires, équipage et documents au même endroit, sur l’ordinateur du bureau et sur le téléphone à bord. Le code et les données appartiennent à la société.',
    en: 'Custom yacht management software is a tool built around the way one charter or yacht management company already works, rather than a ready-made product the team adapts to. NateSystem designs and codes it in Tivat, Montenegro, for charter companies, yacht managers, agents and brokers: enquiries, quotes, APA, owner statements, crew and documents in one place, on the office computer and on a phone on board. The company owns the code and the data.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Les sociétés qui font ', 'tourner les yachts.'],
    en: ['The companies that run ', 'the yachts.'],
  },
  buildsTitle: {
    fr: ['Tout au même endroit, ', 'bateau par bateau.'],
    en: ['Everything in one place, ', 'boat by boat.'],
  },
  forWho: [
    {
      title: { fr: 'Sociétés de charter', en: 'Charter companies' },
      text: {
        fr: 'Disponibilités, devis et réservations sur toute la flotte, sans refaire chaque devis à la main.',
        en: 'Availability, quotes and bookings across the fleet, without rebuilding every quote by hand.',
      },
    },
    {
      title: { fr: 'Sociétés de gestion de yachts', en: 'Yacht management companies' },
      text: {
        fr: 'Chaque dépense rattachée à son yacht, chaque relevé propriétaire prêt en fin de mois.',
        en: 'Every expense tied to its yacht, every owner statement ready at month end.',
      },
    },
    {
      title: { fr: 'Agents et brokers', en: 'Superyacht agents and brokers' },
      text: {
        fr: 'Chaque client, ses demandes et vos partenaires suivis au même endroit, bateau par bateau.',
        en: 'Each client, their requests and your partners followed in one place, boat by boat.',
      },
    },
  ],
  pain: {
    fr: 'Arrivées, avitaillement, disponibilités : chaque demande de charter repart de zéro, bateau par bateau. Chaque dépense avancée pour un yacht en gestion doit finir sur le relevé de son propriétaire, ligne par ligne. Et l’essentiel vit dans WhatsApp, dans des tableurs et dans la mémoire d’une ou deux personnes.',
    en: 'Arrivals, provisioning, availability: every charter enquiry starts from scratch, boat by boat. Every expense advanced for a managed yacht has to end up on its owner’s statement, line by line. And most of it lives in WhatsApp, in spreadsheets and in the memory of one or two people.',
  },
  builds: [
    {
      title: { fr: 'Les demandes et les devis', en: 'Enquiries and quotes' },
      text: {
        fr: 'Toutes les demandes dans une seule liste, d’où qu’elles viennent. Le devis se monte depuis votre flotte et vos tarifs, à vos couleurs.',
        en: 'Every enquiry in one list, wherever it comes from. The quote is built from your fleet and your rates, in your colours.',
      },
    },
    {
      title: { fr: 'Acomptes, soldes et APA', en: 'Deposits, balances and APA' },
      text: {
        fr: 'Pour chaque réservation : ce qui est payé, ce qui reste dû, et pour quand.',
        en: 'For each booking: what is paid, what is still due, and by when.',
      },
    },
    /* Facturation et CRM confirmés par Nathan le 29/11/2026 (« oui bah oui carrément »). */
    {
      title: { fr: 'La facturation', en: 'Invoicing' },
      text: {
        fr: 'Les factures de charter et de prestations partent de l’outil, au client ou au propriétaire, avec votre numérotation. Rien à ressaisir depuis un tableur.',
        en: 'Charter and service invoices go out from the tool, to the client or the owner, with your numbering. Nothing to retype from a spreadsheet.',
      },
    },
    {
      title: { fr: 'Dépenses par yacht et relevés propriétaires', en: 'Expenses per yacht and owner statements' },
      text: {
        fr: 'Chaque dépense rattachée à son yacht avec sa facture, refacturée avec votre commission. Le relevé du mois part au propriétaire après votre validation.',
        en: 'Every expense tied to its yacht with its invoice, recharged with your commission. The monthly statement goes to the owner once you approve it.',
      },
    },
    {
      title: { fr: 'Le fichier clients et propriétaires', en: 'Client and owner CRM' },
      text: {
        fr: 'Chaque client et chaque propriétaire a sa fiche : ses charters passés, ses demandes, ses préférences et vos échanges. Celui qui reprend le dossier sait tout de suite à qui il parle.',
        en: 'Each client and owner has a record: past charters, requests, preferences and your exchanges. Whoever picks up the file knows straight away who they are dealing with.',
      },
    },
    {
      title: { fr: 'La mise en gestion d’un yacht', en: 'Taking on a new yacht' },
      text: {
        fr: 'De la première évaluation à l’accord du propriétaire, puis l’accès de l’équipage et les documents de douane, étape par étape.',
        en: 'From the first assessment to the owner’s approval, then crew access and customs documents, step by step.',
      },
    },
    {
      title: { fr: 'Check-in, check-out et maintenance', en: 'Check-in, check-out and maintenance' },
      text: {
        fr: 'Chaque bateau contrôlé à l’arrivée et au départ, photos à l’appui. Les tâches de maintenance sont attribuées à un responsable.',
        en: 'Each boat checked in and out, with photos. Maintenance tasks are assigned to a manager.',
      },
    },
    {
      title: { fr: 'Équipage, fournisseurs et documents', en: 'Crew, suppliers and documents' },
      text: {
        fr: 'Rangés par bateau, avec le statut de chaque document.',
        en: 'Filed per boat, with the status of every document.',
      },
    },
    {
      title: { fr: 'Les espaces propriétaires et clients', en: 'Owner and client spaces' },
      text: {
        fr: 'Le propriétaire voit ses relevés et ses documents. Le client de charter voit ce qu’il a payé et ce qu’il lui reste à payer.',
        en: 'Owners see their statements and documents. Charter clients see what they have paid and what is left to pay.',
      },
    },
    {
      title: { fr: 'La journée de l’équipe', en: 'The team’s day' },
      text: {
        fr: 'Les tâches du jour, le calendrier partagé et ce qui demande une action, pour tout le bureau.',
        en: 'Today’s tasks, the shared calendar and what needs attention, for the whole office.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Il existe de bons logiciels de yachting prêts à l’emploi. Si l’un d’eux couvre ce que vous faites, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand votre façon de travailler ne rentre pas dans leurs cases.',
      en: 'There are good ready-made yacht software packages. If one of them covers what you do, take it: the audit will tell you so. Custom makes sense when the way you work does not fit their boxes.',
    },
    rows: [
      {
        criterion: { fr: 'Votre façon de travailler', en: 'The way you work' },
        market: { fr: 'Vous vous adaptez au logiciel', en: 'You adapt to the software' },
        custom: { fr: 'Le logiciel suit votre façon de faire', en: 'The software follows the way you work' },
      },
      {
        criterion: { fr: 'Propriété', en: 'Ownership' },
        market: { fr: 'Un abonnement, sur leurs serveurs', en: 'A subscription, on their servers' },
        custom: { fr: 'Le code et les données sont à vous', en: 'The code and the data are yours' },
      },
      {
        criterion: { fr: 'Ce que voient vos propriétaires et clients', en: 'What your owners and clients see' },
        market: { fr: 'Leur portail', en: 'Their portal' },
        custom: { fr: 'Votre portail, à vos couleurs', en: 'Your portal, in your colours' },
      },
      {
        criterion: { fr: 'Une évolution dont vous avez besoin', en: 'A change you need' },
        market: { fr: 'Elle attend leur feuille de route', en: 'It waits for their roadmap' },
        custom: { fr: 'Elle se construit quand vous en avez besoin', en: 'It gets built when you need it' },
      },
      {
        criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when' },
        market: { fr: 'Votre activité suit le modèle standard', en: 'Your activity follows the standard model' },
        custom: { fr: 'Vous mêlez charter, gestion et services, avec des propriétaires exigeants', en: 'You mix charter, management and services, with demanding owners' },
      },
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner le logiciel que nous utilisons déjà ?', en: 'Do we have to drop the software we already use?' },
      a: {
        fr: 'Non. On part de ce que vous avez : certaines sociétés gardent leur outil de comptabilité ou de réservation, d’autres remplacent des tableurs et des fils WhatsApp. L’audit décide de ce qu’on garde.',
        en: 'No. We start from what you have. Some companies keep their accounting or booking tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
      },
    },
    {
      q: { fr: 'Est-ce un logiciel de comptabilité pour yachts ?', en: 'Is it yacht accounting software?' },
      a: {
        fr: 'Il couvre la partie opérationnelle de l’argent : les dépenses par yacht avec leurs justificatifs, les factures aux clients et aux propriétaires, les acomptes, l’APA et le relevé mensuel du propriétaire. Votre comptable garde son logiciel de comptabilité et part de documents déjà classés.',
        en: 'It covers the operational side of the money: expenses per yacht with their receipts, invoices to clients and owners, deposits, APA and the monthly owner statement. Your accountant keeps their accounting software and works from documents that are already sorted.',
      },
    },
    {
      q: { fr: 'Peut-il servir de CRM pour le charter ?', en: 'Can it be our yacht charter CRM?' },
      a: {
        fr: 'Oui. Clients, propriétaires, brokers et leurs demandes y sont réunis, avec l’historique de chaque charter : les devis et les relances partent de ce que vous savez déjà.',
        en: 'Yes. Clients, owners, brokers and their requests sit in one place, with the history of every charter, so quotes and follow-ups start from what you already know.',
      },
    },
    /* Questions longues de la niche (05/12/2026) : chaque réponse ne dit que ce
       qui figure déjà dans « ce qu'on construit » plus haut. */
    {
      q: { fr: 'Les propriétaires voient-ils leurs relevés en ligne ?', en: 'Can superyacht owners see their statements online?' },
      a: {
        fr: 'Oui. Chaque propriétaire a son espace, avec ses relevés et ses documents. Le relevé du mois part une fois que vous l’avez validé.',
        en: 'Yes. Each yacht owner has a private space with their statements and documents. The monthly statement goes out once you have approved it.',
      },
    },
    {
      q: { fr: 'Comment l’APA est-elle suivie pour chaque charter ?', en: 'How is the APA tracked for each charter?' },
      a: {
        fr: 'Avec la réservation : acompte, solde et APA côte à côte, avec ce qui est payé, ce qui reste dû et pour quand.',
        en: 'With the booking: deposit, balance and APA side by side, with what has been paid, what is still due and by when.',
      },
    },
    {
      q: { fr: 'Peut-il gérer plusieurs yachts et plusieurs propriétaires ?', en: 'Can it handle several yachts and several owners?' },
      a: {
        fr: 'Oui. Dépenses, documents, équipage et relevés sont classés par yacht, et chaque propriétaire ne voit que les siens.',
        en: 'Yes. Expenses, documents, crew and statements are filed per yacht, and each owner only sees their own.',
      },
    },
    {
      q: { fr: 'À qui appartient le logiciel ?', en: 'Who owns the software?' },
      a: {
        fr: 'À vous. Le code et les données vous appartiennent à 100 %, hébergés en Europe ou aux États-Unis selon où vous êtes.',
        en: 'You do. The code and the data are 100% yours, hosted in Europe or in the United States depending on where you are.',
      },
    },
    {
      q: { fr: 'Ça marche sur téléphone, à bord ?', en: 'Does it work on a phone, on board?' },
      a: {
        fr: 'Oui. L’équipe fait les check-in et les check-out depuis son téléphone, photos comprises.',
        en: 'Yes. Your team checks boats in and out from a phone, photos included.',
      },
    },
    {
      q: { fr: 'Travaillez-vous seulement au Monténégro ?', en: 'Do you only work in Montenegro?' },
      a: {
        fr: 'Non. Nous sommes basés à Tivat et rencontrons nos clients sur place autour de la baie de Kotor. Le reste du travail se fait à distance, avec des clients en France, en Suisse, en Espagne, en Hongrie, aux États-Unis et aux Émirats.',
        en: 'No. We are based in Tivat and meet clients in person around the Bay of Kotor. The rest of the work is remote, with clients in France, Switzerland, Spain, Hungary, the United States and the UAE.',
      },
    },
    {
      q: { fr: 'Qui construit l’outil ?', en: 'Who builds the tool?' },
      a: {
        fr: 'Nathan Goutagny, le fondateur. Celui qui vous écoute est celui qui code : pas de commercial, pas de développeur junior entre vous.',
        en: 'Nathan Goutagny, the founder. The person who listens to you is the person who writes the code: no sales rep, no junior developer in between.',
      },
    },
    {
      q: { fr: 'Comment on commence ?', en: 'How do we start?' },
      a: {
        fr: 'Par un audit gratuit : on regarde ensemble comment votre société travaille aujourd’hui, et vous repartez avec votre audit.',
        en: 'With a free audit: we look together at how your company works today, and you leave with your audit.',
      },
    },
  ],
}


/* ——— Briques communes aux pages piliers (mêmes faits, mêmes mots) ——— */
export const ROW_WAY = {
  criterion: { fr: 'Votre façon de travailler', en: 'The way you work' },
  market: { fr: 'Vous vous adaptez au logiciel', en: 'You adapt to the software' },
  custom: { fr: 'Le logiciel suit votre façon de faire', en: 'The software follows the way you work' },
}
export const ROW_OWN = {
  criterion: { fr: 'Propriété', en: 'Ownership' },
  market: { fr: 'Un abonnement, sur leurs serveurs', en: 'A subscription, on their servers' },
  custom: { fr: 'Le code et les données sont à vous', en: 'The code and the data are yours' },
}
export const ROW_CHANGE = {
  criterion: { fr: 'Une évolution dont vous avez besoin', en: 'A change you need' },
  market: { fr: 'Elle attend leur feuille de route', en: 'It waits for their roadmap' },
  custom: { fr: 'Elle se construit quand vous en avez besoin', en: 'It gets built when you need it' },
}
export const FAQ_OWN = {
  q: { fr: 'À qui appartient le logiciel ?', en: 'Who owns the software?' },
  a: {
    fr: 'À vous. Le code et les données vous appartiennent à 100 %, hébergés en Europe ou aux États-Unis selon où vous êtes.',
    en: 'You do. The code and the data are 100% yours, hosted in Europe or in the United States depending on where you are.',
  },
}
export const FAQ_WHERE = {
  q: { fr: 'Travaillez-vous seulement au Monténégro ?', en: 'Do you only work in Montenegro?' },
  a: {
    fr: 'Non. Nous sommes basés à Tivat et rencontrons nos clients sur place autour de la baie de Kotor. Le reste du travail se fait à distance, avec des clients en France, en Suisse, en Espagne, en Hongrie, aux États-Unis et aux Émirats.',
    en: 'No. We are based in Tivat and meet clients in person around the Bay of Kotor. The rest of the work is remote, with clients in France, Switzerland, Spain, Hungary, the United States and the UAE.',
  },
}
export const FAQ_WHO = {
  q: { fr: 'Qui construit l’outil ?', en: 'Who builds the tool?' },
  a: {
    fr: 'Nathan Goutagny, le fondateur. Celui qui vous écoute est celui qui code : pas de commercial, pas de développeur junior entre vous.',
    en: 'Nathan Goutagny, the founder. The person who listens to you is the person who writes the code: no sales rep, no junior developer in between.',
  },
}
export const FAQ_START = {
  q: { fr: 'Comment on commence ?', en: 'How do we start?' },
  a: {
    fr: 'Par un audit gratuit : on regarde ensemble comment vous travaillez aujourd’hui, et vous repartez avec votre audit.',
    en: 'With a free audit: we look together at how you work today, and you leave with your audit.',
  },
}

/* ——— Yacht charter (13/12/2026) ———
   Gestion de yachts et charter : deux pages, chacune sur sa recherche.
   Tout ce qui est dit ici est déjà publié ailleurs (page yacht, page Tivat,
   guide APA) : rien de neuf n'est affirmé. */
export const CHARTER: Pillar = {
  key: 'charter',
  glyph: 0,
  /* La même maquette de démo que la page yacht, données fictives. */
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/yachting-fr.jpg', en: '/showcase/yachting-en.jpg' },
    alt: { fr: 'Yachts : prochain embarquement, avitaillement et brief d’équipage, démo', en: 'Yachts: next boarding, provisioning and crew brief, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-yacht-charter', en: '/yacht-charter-software' },
  related: [
    { href: { fr: '/fr/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software' }, title: { fr: 'Logiciel de gestion de yachts sur mesure', en: 'Custom yacht management software' } },
  ],
  meta: {
    title: {
      fr: 'Logiciel de gestion de yacht charter sur mesure | NateSystem',
      en: 'Yacht Charter Management Software & CRM | NateSystem',
    },
    description: {
      fr: 'Demandes, disponibilités de la flotte, devis à vos couleurs, réservations, acomptes, APA et fichier clients, dans un outil fait pour vous. Le code est à vous.',
      en: 'Enquiries, fleet availability, quotes in your colours, bookings, deposits, APA and a charter CRM in one tool, built around your company. You own the code.',
    },
  },
  serviceType: { fr: 'Logiciel de gestion de yacht charter sur mesure', en: 'Custom yacht charter management software' },
  label: { fr: 'Yachting · Sociétés de charter · Brokers', en: 'Yachting · Charter companies · Brokers' },
  h1: {
    fr: ['Un logiciel de gestion de yacht charter, ', 'de la première demande à l’APA.'],
    en: ['Yacht charter management software, ', 'from the first enquiry to the APA.'],
  },
  sub: {
    fr: 'Toutes les demandes dans une seule liste, les disponibilités de la flotte avant de répondre, des devis montés depuis vos tarifs, et pour chaque réservation ce qui est payé et ce qui reste dû. Conçu et codé à Tivat, au bord de Porto Montenegro. Le code et les données vous appartiennent.',
    en: 'Every enquiry in one list, the fleet’s availability before you reply, quotes built from your rates, and for each booking what is paid and what is due. Designed and coded in Tivat, by Porto Montenegro. You own the code and the data.',
  },
  answer: {
    fr: 'Un logiciel de gestion de yacht charter est l’outil sur lequel une société de charter fait tourner ses réservations : demandes, disponibilités de la flotte, devis, acomptes et soldes, APA et fichier clients. NateSystem le conçoit et le code à Tivat, au Monténégro, sur la façon dont une société de charter travaille déjà, plutôt que de vendre un produit tout fait auquel l’équipe doit s’adapter. Il tourne sur l’ordinateur du bureau et sur le téléphone à bord, et le code et les données appartiennent à la société.',
    en: 'Yacht charter management software is the tool a charter company runs its bookings on: enquiries, availability across the fleet, quotes, deposits and balances, the APA and the client file. NateSystem designs and codes it in Tivat, Montenegro, around the way one charter company already works, rather than selling a ready-made product the team has to adapt to. It runs on the office computer and on a phone on board, and the company owns the code and the data.',
  },
  updated: '2026-12-13',
  whoTitle: {
    fr: ['Les sociétés qui ', 'mettent les yachts en charter.'],
    en: ['The companies that ', 'put yachts on charter.'],
  },
  buildsTitle: {
    fr: ['De la demande ', 'au dernier justificatif.'],
    en: ['From the enquiry ', 'to the last receipt.'],
  },
  forWho: [
    {
      title: { fr: 'Sociétés de charter', en: 'Charter companies' },
      text: {
        fr: 'Les dates de toute la flotte d’un coup d’œil, des devis montés depuis vos tarifs, et chaque réservation suivie jusqu’au dernier paiement.',
        en: 'The whole fleet’s dates at a glance, quotes built from your rates, and every booking followed to the last payment.',
      },
    },
    {
      title: { fr: 'Charter et gestion dans la même société', en: 'Charter and management under one roof' },
      text: {
        fr: 'Les réservations des clients de charter et les relevés des propriétaires, dans le même outil et sur les mêmes bateaux.',
        en: 'Bookings for charter guests and statements for yacht owners, in the same tool and on the same boats.',
      },
    },
    {
      title: { fr: 'Brokers et agents', en: 'Brokers and agents' },
      text: {
        fr: 'Clients, propriétaires et brokers avec leurs demandes au même endroit, avec l’historique de chaque charter.',
        en: 'Clients, owners and brokers with their requests in one place, with the history of every charter.',
      },
    },
  ],
  pain: {
    fr: 'Une demande arrive sur WhatsApp en fin de soirée, pour le week-end qui vient. Quelqu’un regarde quel bateau est libre, refait un devis à la main, puis relance l’acompte, le solde et l’APA. Ce que les clients avaient aimé l’été dernier est dans un vieux fil ou dans la tête d’une seule personne. En pleine saison, les devis partent en retard et les détails se perdent entre ceux qui suivent le dossier.',
    en: 'An enquiry comes in on WhatsApp late in the evening, for the coming weekend. Someone checks which boat is free, rebuilds a quote by hand, then chases the deposit, the balance and the APA. What the guests enjoyed last summer sits in an old thread or in one person’s head. In high season, quotes go out late and details slip between the people handling the booking.',
  },
  builds: [
    {
      title: { fr: 'Toutes les demandes dans une liste', en: 'Every enquiry in one list' },
      text: {
        fr: 'Site internet, e-mail, WhatsApp ou broker : chaque demande arrive dans la même liste, avec une personne responsable.',
        en: 'From your website, email, WhatsApp or a broker: each enquiry lands in the same list, with one person in charge of it.',
      },
    },
    {
      title: { fr: 'Les disponibilités de la flotte', en: 'Availability across the fleet' },
      text: {
        fr: 'Quel yacht est libre aux dates demandées, visible avant de répondre.',
        en: 'Which yacht is free on the requested dates, visible before you reply.',
      },
    },
    {
      title: { fr: 'Des devis à vos couleurs', en: 'Quotes in your colours' },
      text: {
        fr: 'Montés depuis votre flotte et vos tarifs, envoyés comme votre propre proposition, sans tout refaire à la main.',
        en: 'Built from your fleet and your rates and sent as your own proposal, without starting from a blank page.',
      },
    },
    {
      title: { fr: 'Acomptes, soldes et APA', en: 'Deposits, balances and APA' },
      text: {
        fr: 'Pour chaque réservation : ce qui est payé, ce qui reste dû, et pour quand.',
        en: 'For each booking: what is paid, what is still due, and by when.',
      },
    },
    {
      title: { fr: 'L’APA depuis le téléphone, à bord', en: 'The APA from a phone on board' },
      text: {
        fr: 'Chaque dépense saisie sur le moment avec la photo du ticket, à côté de l’acompte et du solde de la réservation.',
        en: 'Each expense recorded on the spot with a photo of the receipt, next to the deposit and the balance of the booking.',
      },
    },
    {
      title: { fr: 'Les factures de charter', en: 'Charter invoices' },
      text: {
        fr: 'Elles partent de l’outil avec votre numérotation. Rien à ressaisir depuis un tableur.',
        en: 'They go out from the tool with your numbering. Nothing to retype from a spreadsheet.',
      },
    },
    {
      title: { fr: 'Le fichier clients du charter', en: 'The charter CRM' },
      text: {
        fr: 'Chaque client a sa fiche : ses charters passés, ses demandes, ses préférences et vos échanges. Celui qui reprend la demande sait tout de suite à qui il parle.',
        en: 'Each client has a record: past charters, requests, preferences and your exchanges. Whoever picks up the enquiry knows straight away who they are talking to.',
      },
    },
    {
      title: { fr: 'L’espace client', en: 'The client space' },
      text: {
        fr: 'Vos clients de charter voient ce qu’ils ont payé et ce qu’il leur reste à payer.',
        en: 'Your charter clients see what they have paid and what is left to pay.',
      },
    },
    {
      title: { fr: 'Check-in et check-out', en: 'Check-in and check-out' },
      text: {
        fr: 'Chaque yacht contrôlé à l’arrivée et au départ, photos à l’appui. Les tâches de maintenance vont à un responsable.',
        en: 'Each yacht checked in and out, with photos. Maintenance tasks go to the person in charge.',
      },
    },
    {
      title: { fr: 'La journée de l’équipe', en: 'The team’s day' },
      text: {
        fr: 'Les tâches du jour, le calendrier partagé et ce qui demande une action, pour tout le bureau.',
        en: 'Today’s tasks, the shared calendar and what needs attention, for the whole office.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Il existe de bons logiciels de charter prêts à l’emploi. Si l’un d’eux couvre votre façon de vendre et d’organiser vos charters, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand vos devis, vos extras et vos conditions de paiement ne rentrent pas dans leurs cases.',
      en: 'There is good ready-made charter software. If one of them covers the way you sell and run your charters, take it: the audit will tell you so. Custom makes sense when your quotes, extras and payment terms do not fit their boxes.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      {
        criterion: { fr: 'Le devis que reçoit votre client', en: 'The quote your client receives' },
        market: { fr: 'Leur modèle', en: 'Their template' },
        custom: { fr: 'Votre proposition, à vos couleurs', en: 'Your proposal, in your colours' },
      },
      ROW_CHANGE,
      {
        criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when' },
        market: { fr: 'Vos charters suivent le modèle standard', en: 'Your charters follow the standard model' },
        custom: { fr: 'Vous mêlez charter, gestion et services, et vos conditions changent d’un client à l’autre', en: 'You mix charter, management and services, and your terms change from one client to the next' },
      },
    ],
  },
  faq: [
    {
      q: { fr: 'Peut-il remplacer notre tableur de réservations ?', en: 'Can it replace our charter booking spreadsheet?' },
      a: {
        fr: 'Souvent, oui. Disponibilités, devis et réservations sont dans l’outil, avec ce qui est payé et ce qui reste dû pour chaque réservation. Certaines sociétés gardent leur outil de réservation ou de comptabilité, d’autres remplacent leurs tableurs et leurs fils WhatsApp : l’audit décide de ce qu’on garde.',
        en: 'Often, yes. Availability, quotes and bookings sit in the tool, with what is paid and what is due for each booking. Some companies keep their booking or accounting tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
      },
    },
    {
      q: { fr: 'Est-ce un CRM pour le yacht charter ?', en: 'Is it a yacht charter CRM?' },
      a: {
        fr: 'Oui. Clients, propriétaires, brokers et leurs demandes y sont réunis, avec l’historique de chaque charter : les devis et les relances partent de ce que vous savez déjà.',
        en: 'Yes. Clients, owners, brokers and their requests sit in one place, with the history of every charter, so quotes and follow-ups start from what you already know.',
      },
    },
    {
      q: { fr: 'Les devis peuvent-ils partir à nos couleurs ?', en: 'Can quotes go out as proposals in our branding?' },
      a: {
        fr: 'Oui. Le devis se monte depuis votre flotte et vos tarifs, à vos couleurs : le client reçoit une proposition qui ressemble à votre société.',
        en: 'Yes. The quote is built from your fleet and your rates, in your colours, so the client receives a proposal that looks like your company.',
      },
    },
    {
      q: { fr: 'Comment l’APA est-elle suivie ?', en: 'How is the APA tracked?' },
      a: {
        fr: 'Avec la réservation : acompte, solde et APA côte à côte, avec ce qui est payé, ce qui reste dû et pour quand. À bord, chaque dépense est saisie depuis un téléphone avec la photo du ticket.',
        en: 'With the booking: deposit, balance and APA side by side, with what has been paid, what is still due and by when. On board, each expense is recorded from a phone with a photo of the receipt.',
      },
    },
    {
      q: { fr: 'Les brokers ont-ils leur place ?', en: 'Do brokers fit in?' },
      a: {
        fr: 'Oui. Les brokers et leurs demandes sont au même endroit que vos clients, avec l’historique de chaque charter.',
        en: 'Yes. Brokers and their requests sit in the same place as your clients, with the history of every charter.',
      },
    },
    {
      q: { fr: 'Nous gérons aussi des yachts pour des propriétaires. C’est couvert ?', en: 'We also manage yachts for owners. Is that covered?' },
      a: {
        fr: 'Oui, dans le même outil : les dépenses par yacht avec leurs factures, et le relevé mensuel du propriétaire, envoyé après votre validation. Cette partie est décrite sur notre page logiciel de gestion de yachts.',
        en: 'Yes, in the same tool: expenses per yacht with their invoices, and the monthly owner statement, sent once you approve it. That side is described on our yacht management software page.',
      },
    },
    FAQ_OWN,
    FAQ_WHERE,
    FAQ_WHO,
    FAQ_START,
  ],
}

/* ——— Conciergerie de luxe et travel designers ———
   Capacités réellement livrées : demandes suivies, fiche client et préférences
   (publiées), devis et itinéraires depuis une grille de prix, prestataires qui
   voient leur mission sans le numéro du client (publiées) ; forfaits et extras,
   facturation, tâches récurrentes prouvées, compte rendu mensuel (livrés en
   novembre 2026 pour une conciergerie de propriétés, client non nommé). */
export const CONCIERGE: Pillar = {
  key: 'conciergerie',
  glyph: 2,
  /* Maquette de démo (01/12/2026), données fictives : aucune information client. */
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/concierge-fr.jpg', en: '/showcase/concierge-en.jpg' },
    alt: { fr: 'Conciergerie : les demandes à traiter, démo', en: 'Concierge: the requests to handle, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-conciergerie-de-luxe', en: '/luxury-concierge-software' },
  meta: {
    title: { fr: 'Logiciel sur mesure pour conciergerie de luxe | NateSystem', en: 'Luxury Concierge Company Software | NateSystem' },
    description: {
      fr: 'Demandes, préférences clients, prestataires, devis et facturation au même endroit : un logiciel construit autour de votre conciergerie. Le code vous appartient.',
      en: 'Requests, client preferences, partners, quotes and invoicing in one place: software built around your concierge or travel design company. You own the code.',
    },
  },
  serviceType: { fr: 'Logiciel sur mesure pour conciergerie de luxe', en: 'Custom software for luxury concierge services' },
  label: { fr: 'Conciergerie privée · Lifestyle · Travel designers', en: 'Private concierge · Lifestyle management · Travel designers' },
  h1: {
    fr: ['Un logiciel pour votre conciergerie, ', 'qui se souvient de chaque client.'],
    en: ['Software for luxury concierge companies ', 'that remembers every client.'],
  },
  sub: {
    fr: 'Les demandes, les préférences, les prestataires, les devis et la facturation au même endroit, construits sur la façon dont votre maison travaille déjà. Le code et les données vous appartiennent.',
    en: 'Requests, preferences, partners, quotes and invoicing in one place, shaped on the way your house already works. You own the code and the data.',
  },
  answer: {
    fr: 'Un logiciel de conciergerie de luxe sur mesure réunit les demandes, les préférences de chaque client, les prestataires, les devis et les factures au même endroit, sur la façon dont la maison travaille déjà. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les conciergeries privées, les travel designers, les DMC et les conciergeries de destination. Les prestataires voient leur mission sans le numéro du client, et la conciergerie possède le code et les données.',
    en: 'Custom luxury concierge software keeps every request, each client’s preferences, partners, quotes and invoices in one place, shaped on the way the house already works. NateSystem designs and codes it in Tivat, Montenegro, for private concierge services, travel designers, DMCs and destination concierges. Partners see their job without the client’s number, and the concierge owns the code and the data.',
  },
  updated: '2026-12-05',
  whoTitle: { fr: ['Les maisons qui servent ', 'une clientèle exigeante.'], en: ['Houses that serve ', 'demanding clients.'] },
  buildsTitle: { fr: ['Chaque demande suivie, ', 'jusqu’à la facture.'], en: ['Every request followed ', 'through to the invoice.'] },
  forWho: [
    {
      title: { fr: 'Conciergeries privées', en: 'Private concierge services' },
      text: { fr: 'Les demandes de vos clients, à toute heure, attribuées et suivies jusqu’au bout.', en: 'Your clients’ requests, at any hour, assigned and followed through.' },
    },
    {
      title: { fr: 'Travel designers et DMC', en: 'Travel designers and DMCs' },
      text: { fr: 'Devis, itinéraires et partenaires confirmés, sans relance à la main.', en: 'Quotes, itineraries and confirmed partners, without chasing by hand.' },
    },
    {
      title: { fr: 'Conciergeries de destination', en: 'Destination concierges' },
      text: { fr: 'Villas, transferts, chefs et réservations pour vos clients de passage, au même endroit.', en: 'Villas, transfers, chefs and reservations for your visiting clients, in one place.' },
    },
  ],
  pain: {
    fr: 'Tout arrive sur WhatsApp, à toute heure, et tout passe par vous : chaque devis refait à la main, savoir quel partenaire a confirmé, ce que tel client préfère, ce qu’il reste à facturer. Et ce qu’il faut savoir sur chaque client tient dans la tête d’une ou deux personnes.',
    en: 'Everything comes in on WhatsApp, at all hours, and everything goes through you: every quote rebuilt by hand, which partner confirmed, what this client prefers, what is left to invoice. And what you need to know about each client sits in the heads of one or two people.',
  },
  builds: [
    { title: { fr: 'Toutes les demandes au même endroit', en: 'Every request in one place' }, text: { fr: 'Attribuées à quelqu’un, avec leur statut, d’où qu’elles viennent.', en: 'Assigned to someone, with their status, wherever they come from.' } },
    { title: { fr: 'La fiche de chaque client', en: 'Each client’s profile' }, text: { fr: 'Ses préférences, ses adresses, ses habitudes et tout ce qui a été fait pour lui, retrouvés en un instant.', en: 'Their preferences, addresses, habits and everything done for them, found in a second.' } },
    { title: { fr: 'Les devis et les itinéraires', en: 'Quotes and itineraries' }, text: { fr: 'Montés depuis votre grille de prix, à vos couleurs.', en: 'Built from your price grid, in your colours.' } },
    { title: { fr: 'Les prestataires et partenaires', en: 'Suppliers and partners' }, text: { fr: 'Qui a accepté, qui a refusé, qui relancer. Vos prestataires voient leur mission, jamais le numéro de vos clients.', en: 'Who accepted, who declined, who to chase. Your suppliers see their mission, never your clients’ numbers.' } },
    { title: { fr: 'Forfaits et extras', en: 'Packages and extras' }, text: { fr: 'Ce qui est compris dans le forfait, ce qui se facture en plus, et chaque extra retrouvé sur la facture.', en: 'What the package includes, what is billed on top, and every extra back on the invoice.' } },
    { title: { fr: 'La facturation', en: 'Invoicing' }, text: { fr: 'Les factures préparées depuis ce qui a été fait, numérotées et prêtes à partir.', en: 'Invoices prepared from what was done, numbered and ready to send.' } },
    { title: { fr: 'Les tâches récurrentes', en: 'Recurring tasks' }, text: { fr: 'Chaque jour, chaque semaine ou tel jour : elles se créent seules et se cochent sur place, preuve à l’appui.', en: 'Daily, weekly or on a set day: they create themselves and get ticked off on site, with proof.' } },
    { title: { fr: 'Le compte rendu du client', en: 'The client report' }, text: { fr: 'Ce qui a été fait pour lui dans le mois, prêt à envoyer.', en: 'What was done for them this month, ready to send.' } },
  ],
  compare: {
    intro: {
      fr: 'Il existe des logiciels de conciergerie prêts à l’emploi, souvent pensés pour la location saisonnière ou pour l’hôtellerie. Si l’un d’eux couvre ce que vous faites, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand votre service ne rentre pas dans leurs cases.',
      en: 'There are ready-made concierge tools, often designed for short-term rentals or for hotels. If one of them covers what you do, take it: the audit will tell you so. Custom makes sense when your service does not fit their boxes.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      { criterion: { fr: 'Ce que voient vos clients', en: 'What your clients see' }, market: { fr: 'L’interface d’un éditeur', en: 'A vendor’s interface' }, custom: { fr: 'Votre maison, à vos couleurs', en: 'Your house, in your colours' } },
      ROW_CHANGE,
      { criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when' }, market: { fr: 'Votre service suit un format standard', en: 'Your service follows a standard format' }, custom: { fr: 'Chaque client a ses habitudes et chaque demande est différente', en: 'Every client has their habits and every request is different' } },
    ],
  },
  faq: [
    {
      q: { fr: 'Mes clients écrivent sur WhatsApp. Que devient ce canal ?', en: 'My clients write on WhatsApp. What happens to that?' },
      a: {
        fr: 'Vos clients continuent de vous écrire où ils veulent. Chaque demande est notée dans l’outil, attribuée et suivie, pour que rien ne reste dans un téléphone.',
        en: 'Your clients keep writing wherever they like. Each request is logged in the tool, assigned and followed, so nothing stays stuck in a phone.',
      },
    },
    /* Questions longues de la niche (05/12/2026), dans le périmètre livré. */
    {
      q: { fr: 'Comment le logiciel garde-t-il les préférences de chaque client ?', en: 'How does the software remember each client’s preferences?' },
      a: {
        fr: 'Chaque client a sa fiche : préférences, adresses, habitudes et tout ce qui a été fait pour lui. Celui qui prend la demande suivante part de là.',
        en: 'Each client has a profile with their preferences, addresses, habits and everything done for them. Whoever takes the next request starts from it.',
      },
    },
    {
      q: { fr: 'Nos prestataires voient-ils les coordonnées de nos clients ?', en: 'Do our suppliers see our clients’ contact details?' },
      a: {
        fr: 'Non. Le prestataire voit sa mission et répond s’il l’accepte. Les numéros de vos clients restent chez vous.',
        en: 'No. A supplier sees their mission and replies whether they accept it. Your clients’ numbers stay with you.',
      },
    },
    {
      q: { fr: 'Les extras hors forfait se retrouvent-ils sur la facture ?', en: 'Do extras on top of a package end up on the invoice?' },
      a: {
        fr: 'Oui. L’outil sait ce que comprend le forfait et ce qui est facturé en plus, et chaque extra revient sur la facture.',
        en: 'Yes. The tool knows what the package includes and what is billed on top, and every extra comes back on the invoice.',
      },
    },
    {
      q: { fr: 'Peut-on envoyer à chaque client un compte rendu du mois ?', en: 'Can we send each client a monthly report?' },
      a: {
        fr: 'Oui. Ce qui a été fait pour lui dans le mois est prêt à envoyer, tiré de ce que l’équipe a noté au fil des demandes.',
        en: 'Yes. What was done for them during the month is ready to send, drawn from what the team logged request by request.',
      },
    },
    FAQ_OWN,
    {
      q: { fr: 'Est-ce adapté à un travel designer ?', en: 'Does it work for a travel designer?' },
      a: {
        fr: 'Oui. Les devis et les itinéraires se montent depuis votre grille de prix, et chaque partenaire voit sa mission sans voir vos clients.',
        en: 'Yes. Quotes and itineraries are built from your price grid, and each partner sees their mission without seeing your clients.',
      },
    },
    FAQ_WHERE,
    FAQ_WHO,
    FAQ_START,
  ],
}

/* ——— Gestion de villas, chalets et domaines de luxe ———
   Capacités réellement livrées : interventions prouvées en photo, compte
   rendu propriétaire, mise en route d'un bien (publiées) ; tâches récurrentes,
   forfaits et extras, refacturation (conciergerie de propriétés, nov. 2026) ;
   pointage avec photo, linge et stocks (un établissement lyonnais, depuis
   avril 2026) ; espaces propriétaires (yachting, nov. 2026). */
export const PROPERTIES: Pillar = {
  key: 'proprietes',
  glyph: 1,
  /* Maquette de démo (01/12/2026), données fictives : aucune information client. */
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/villas-fr.jpg', en: '/showcase/villas-en.jpg' },
    alt: { fr: 'Séjours : chiffres de la saison et réservations par villa, démo', en: 'Stays: season figures and bookings per villa, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-gestion-villas-de-luxe', en: '/luxury-villa-management-software' },
  meta: {
    title: { fr: 'Logiciel de gestion de villas et domaines de luxe', en: 'Luxury Villa & Estate Management Software | NateSystem' },
    description: {
      fr: 'Interventions, prestataires, propriétaires, facturation : un logiciel sur mesure pour gérer villas, chalets et domaines de luxe. Le code vous appartient.',
      en: 'Jobs, suppliers, owners and invoicing in one place: custom software to manage luxury villas, chalets and estates. You own the code.',
    },
  },
  serviceType: { fr: 'Logiciel de gestion de villas et domaines de luxe', en: 'Luxury villa and estate management software' },
  label: { fr: 'Villas · Chalets · Domaines · Hôtels particuliers', en: 'Villas · Chalets · Estates · Private residences' },
  h1: {
    fr: ['Un logiciel pour gérer vos villas, ', 'maison par maison.'],
    en: ['Villa and estate management software, ', 'house by house.'],
  },
  sub: {
    fr: 'Les interventions, les prestataires, les propriétaires et la facturation au même endroit, construits sur la façon dont vous gérez déjà vos maisons. Le code et les données vous appartiennent.',
    en: 'Jobs, suppliers, owners and invoicing in one place, shaped on the way you already run your houses. You own the code and the data.',
  },
  answer: {
    fr: 'Un logiciel de gestion de villas sur mesure suit chaque maison : interventions prouvées en photo, tâches récurrentes, prestataires, linge et stocks, extras refacturés et compte rendu à chaque propriétaire. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les gestionnaires de villas et de chalets, les domaines, les résidences privées et les conciergeries de propriétés. Le gestionnaire possède le code et les données.',
    en: 'Custom villa management software follows each house: jobs proven with photos, recurring tasks, suppliers, linen and stock, extras recharged and a report for each owner. NateSystem designs and codes it in Tivat, Montenegro, for villa and chalet managers, estates, private residences and property concierge services. The manager owns the code and the data.',
  },
  updated: '2026-12-05',
  whoTitle: { fr: ['Ceux qui gèrent ', 'les maisons des autres.'], en: ['The people who run ', 'other people’s homes.'] },
  buildsTitle: { fr: ['Chaque maison, ', 'son propriétaire, ses interventions.'], en: ['Every house, ', 'its owner, its jobs.'] },
  forWho: [
    {
      title: { fr: 'Gestion de villas et chalets', en: 'Villa and chalet management' },
      text: { fr: 'Chaque maison, ses interventions et son propriétaire, suivis.', en: 'Every house, its jobs and its owner, kept on track.' },
    },
    {
      title: { fr: 'Domaines et hôtels particuliers', en: 'Estates and private residences' },
      text: { fr: 'Le personnel, l’entretien et les prestataires d’une grande propriété, coordonnés au même endroit.', en: 'The staff, upkeep and suppliers of a large property, coordinated in one place.' },
    },
    {
      title: { fr: 'Conciergeries de propriétés', en: 'Property concierge services' },
      text: { fr: 'Les passages, les tâches récurrentes et les extras, prouvés et facturés.', en: 'Visits, recurring tasks and extras, proven and invoiced.' },
    },
  ],
  pain: {
    fr: 'Vous pourriez gérer plus de maisons, mais chaque nouveau bien met des semaines à être prêt, les prestataires se coordonnent un par un, et les propriétaires attendent des nouvelles. Pour prouver qu’un passage a été fait, il faut retrouver la bonne photo dans le bon téléphone.',
    en: 'You could manage more homes, but every new property takes weeks to get ready, suppliers are coordinated one by one, and owners are waiting for news. To prove a visit was made, someone has to find the right photo on the right phone.',
  },
  builds: [
    { title: { fr: 'Les interventions', en: 'Jobs' }, text: { fr: 'Planifiées, attribuées, suivies et prouvées en photo, maison par maison.', en: 'Scheduled, assigned, tracked and proven with photos, house by house.' } },
    { title: { fr: 'Les tâches récurrentes', en: 'Recurring tasks' }, text: { fr: 'Chaque jour, chaque semaine ou tel jour : elles se créent seules et se cochent sur place.', en: 'Daily, weekly or on a set day: they create themselves and get ticked off on site.' } },
    { title: { fr: 'Le compte rendu du propriétaire', en: 'The owner report' }, text: { fr: 'Préparé depuis le terrain, avec ce qui a été fait et ce qui a été dépensé, envoyé à temps.', en: 'Prepared from the field, with what was done and what was spent, sent on time.' } },
    { title: { fr: 'Forfaits, extras et refacturation', en: 'Packages, extras and recharges' }, text: { fr: 'Ce qui est compris, ce qui est en plus, et les dépenses refacturées au prix coûtant ou avec votre commission.', en: 'What is included, what is extra, and expenses recharged at cost or with your commission.' } },
    { title: { fr: 'La mise en route d’un nouveau bien', en: 'Onboarding a new property' }, text: { fr: 'Chaque étape suivie jusqu’à ce que la maison soit prête.', en: 'Every step followed until the house is ready.' } },
    { title: { fr: 'Les prestataires et le personnel', en: 'Suppliers and staff' }, text: { fr: 'Qui intervient où et quand, et le pointage du personnel, photo comprise.', en: 'Who works where and when, and staff clock-in, photo included.' } },
    { title: { fr: 'Le linge et les stocks', en: 'Linen and stock' }, text: { fr: 'Ce qui sort, ce qui revient et ce qu’il faut racheter, maison par maison.', en: 'What goes out, what comes back and what to reorder, house by house.' } },
    { title: { fr: 'Les espaces propriétaires', en: 'Owner spaces' }, text: { fr: 'Chaque propriétaire voit sa maison, ses comptes rendus et ses documents.', en: 'Each owner sees their house, their reports and their documents.' } },
  ],
  compare: {
    intro: {
      fr: 'Les logiciels de location saisonnière du marché sont faits pour les réservations et les annonces. Si votre activité, c’est surtout ça, prenez-en un : l’audit vous le dira. Le sur mesure se justifie quand le cœur du métier, c’est l’entretien, les prestataires et des propriétaires exigeants.',
      en: 'Short-term rental software is built for bookings and listings. If that is most of what you do, take one: the audit will tell you so. Custom makes sense when the heart of the job is upkeep, suppliers and demanding owners.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      { criterion: { fr: 'Ce que voient vos propriétaires', en: 'What your owners see' }, market: { fr: 'Le portail d’un éditeur', en: 'A vendor’s portal' }, custom: { fr: 'Votre portail, à vos couleurs', en: 'Your portal, in your colours' } },
      ROW_CHANGE,
      { criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when' }, market: { fr: 'Vous louez surtout à la nuitée sur les plateformes', en: 'You mostly rent by the night on platforms' }, custom: { fr: 'Vous entretenez des maisons pour leurs propriétaires, toute l’année', en: 'You look after homes for their owners, all year round' } },
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner notre outil de réservation ?', en: 'Do we have to drop our booking tool?' },
      a: {
        fr: 'Non. Si vous louez aussi à la nuitée, votre outil de réservation peut rester. L’outil sur mesure prend l’entretien, les prestataires et la relation avec les propriétaires. L’audit décide de ce qu’on garde.',
        en: 'No. If you also rent by the night, your booking tool can stay. The custom tool takes care of upkeep, suppliers and owner relations. The audit decides what stays.',
      },
    },
    /* Questions longues de la niche (05/12/2026), dans le périmètre livré. */
    {
      q: { fr: 'Comment le propriétaire sait-il que le travail a été fait ?', en: 'How does the owner know the work was done?' },
      a: {
        fr: 'Chaque intervention est prouvée en photo sur place. Le compte rendu propriétaire en part, avec ce qui a été fait et ce qui a été dépensé, et le propriétaire le retrouve dans son espace.',
        en: 'Each job is proven with photos on site. The owner report is prepared from them, with what was done and what was spent, and the owner finds it in their own space.',
      },
    },
    {
      q: { fr: 'Peut-on refacturer les dépenses et les extras au propriétaire ?', en: 'Can we recharge expenses and extras to the owner?' },
      a: {
        fr: 'Oui. L’outil sépare ce que comprend le forfait de ce qui est en plus, et refacture les dépenses au prix coûtant ou avec votre commission.',
        en: 'Yes. The tool separates what the package includes from what is extra, and recharges expenses at cost or with your commission.',
      },
    },
    {
      q: { fr: 'Peut-il suivre le linge et les stocks maison par maison ?', en: 'Can it track linen and stock house by house?' },
      a: {
        fr: 'Oui. Ce qui part, ce qui revient et ce qu’il faut recommander, pour chaque maison.',
        en: 'Yes. What goes out, what comes back and what to reorder, for each house.',
      },
    },
    FAQ_OWN,
    {
      q: { fr: 'Les équipes peuvent-elles l’utiliser sur place ?', en: 'Can the team use it on site?' },
      a: {
        fr: 'Oui. Les interventions se cochent depuis un téléphone, photos comprises, dans chaque maison.',
        en: 'Yes. Jobs are ticked off from a phone, photos included, in every house.',
      },
    },
    FAQ_WHERE,
    FAQ_WHO,
    FAQ_START,
  ],
}

/* ——— Hôtels de luxe ———
   Capacités : la douleur et les trois réponses publiées en octobre 2026
   (groupes, planning unique, détails) ; planning des équipes avec coupures et
   absences, pointage sur tablette avec photo et hors ligne, linge et stocks
   (un établissement lyonnais, depuis avril 2026) ; plusieurs établissements
   (démo de groupe, octobre 2026). Le PMS n'est jamais remplacé. */
export const HOTELS: Pillar = {
  key: 'hotels',
  glyph: 6,
  /* Maquette de démo (01/12/2026), données fictives : aucune information client. */
  mock: {
    kind: 'phone',
    src: { fr: '/showcase/hotel-fr.jpg', en: '/showcase/hotel-en.jpg' },
    alt: { fr: 'Application de l’équipe d’étage : la journée d’une gouvernante, démo', en: 'Housekeeping app: a housekeeper’s day, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    ratio: '390 / 760',
  },
  path: { fr: '/fr/logiciel-hotel-de-luxe-sur-mesure', en: '/luxury-hotel-software' },
  meta: {
    title: { fr: 'Logiciel sur mesure pour hôtels de luxe | NateSystem', en: 'Custom Software for Luxury Hotels | NateSystem' },
    description: {
      fr: 'Groupes, séminaires, planning des équipes, ménage, linge et stocks : un logiciel construit autour de votre hôtel, à côté de votre PMS. Le code vous appartient.',
      en: 'Groups, events, staff rota, housekeeping, linen and stock: software built around your hotel, alongside your PMS. You own the code.',
    },
  },
  serviceType: { fr: 'Logiciel sur mesure pour hôtels de luxe', en: 'Custom software for luxury hotels' },
  label: { fr: 'Hôtels de luxe · Boutique hôtels · Maisons de réception', en: 'Luxury hotels · Boutique hotels · Event venues' },
  h1: {
    fr: ['Ce que votre PMS ne fait pas, ', 'construit pour votre hôtel.'],
    en: ['What your PMS doesn’t do, ', 'built for your hotel.'],
  },
  sub: {
    fr: 'Le logiciel hôtelier garde les réservations. Les groupes, le planning des équipes, le ménage, le linge et les stocks vivent souvent dans des Word et des Excel : on les réunit dans un outil construit pour votre maison. Le code et les données vous appartiennent.',
    en: 'Your PMS keeps the bookings. Groups, the staff rota, housekeeping, linen and stock often live in Word and Excel files: we bring them together in a tool built for your house. You own the code and the data.',
  },
  answer: {
    fr: 'Un logiciel sur mesure pour un hôtel de luxe couvre ce que le PMS laisse aux Word et aux Excel : les groupes et les événements, le planning des équipes, le pointage, le ménage, le linge et les stocks. Il travaille à côté du PMS, qui garde les réservations. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les hôtels de luxe et de charme, les lieux d’événements et les groupes hôteliers, et l’hôtel possède le code et les données.',
    en: 'Custom software for a luxury hotel covers what the PMS leaves to Word and Excel: groups and events, the staff rota, clock-in, housekeeping, linen and stock. It works alongside the PMS, which keeps the bookings. NateSystem designs and codes it in Tivat, Montenegro, for luxury and boutique hotels, event venues and hotel groups, and the hotel owns the code and the data.',
  },
  updated: '2026-12-05',
  whoTitle: { fr: ['Pour les hôtels ', 'et les maisons de réception.'], en: ['For hotels ', 'and event venues.'] },
  buildsTitle: { fr: ['Un seul planning, ', 'qui suit chaque changement.'], en: ['One planner ', 'that follows every change.'] },
  forWho: [
    {
      title: { fr: 'Hôtels de luxe et boutique hôtels', en: 'Luxury and boutique hotels' },
      text: { fr: 'Les demandes des clients, le ménage et les équipes sur un seul planning.', en: 'Guest requests, housekeeping and staff on one planner.' },
    },
    {
      title: { fr: 'Maisons de réception', en: 'Event venues' },
      text: { fr: 'Les groupes, les salles, les repas et le personnel, ajustés ensemble.', en: 'Groups, rooms, meals and staff, adjusted together.' },
    },
    {
      title: { fr: 'Groupes hôteliers', en: 'Hotel groups' },
      text: { fr: 'Plusieurs établissements, une même façon de travailler.', en: 'Several properties, one way of working.' },
    },
  ],
  pain: {
    fr: 'Un groupe passe de 40 à 20 la veille, et il faut tout refaire à la main : les repas, le planning des équipes, le ménage, la facture. Le logiciel hôtelier garde les réservations, le reste vit dans des Word et des Excel.',
    en: 'A group drops from 40 to 20 the day before, and everything has to be redone by hand: meals, staff rota, housekeeping, invoice. The hotel software keeps the bookings, the rest lives in Word and Excel files.',
  },
  builds: [
    { title: { fr: 'Les groupes et les séminaires', en: 'Groups and events' }, text: { fr: 'Un changement d’effectif qui se répercute partout, tout seul : repas, chambres, salles, facture.', en: 'A change in numbers that ripples everywhere on its own: meals, rooms, function rooms, invoice.' } },
    { title: { fr: 'Chambres, salles et ménage', en: 'Rooms, function rooms and housekeeping' }, text: { fr: 'Sur un seul planning.', en: 'On one planner.' } },
    { title: { fr: 'Le planning des équipes', en: 'The staff rota' }, text: { fr: 'Les horaires, les coupures et les absences, partagés avec chaque équipe.', en: 'Hours, split shifts and absences, shared with each team.' } },
    { title: { fr: 'Le pointage', en: 'Clock-in' }, text: { fr: 'Sur tablette, avec photo, même sans réseau.', en: 'On a tablet, with a photo, even offline.' } },
    { title: { fr: 'Le linge et les stocks', en: 'Linen and stock' }, text: { fr: 'Ce qui sort, ce qui revient et ce qu’il faut commander.', en: 'What goes out, what comes back and what to order.' } },
    { title: { fr: 'Les demandes des clients', en: 'Guest requests' }, text: { fr: 'Notées, attribuées et suivies jusqu’au bout, avec les préférences de chaque client.', en: 'Logged, assigned and followed through, with each guest’s preferences.' } },
    { title: { fr: 'Les détails de chaque séjour', en: 'The details of each stay' }, text: { fr: 'Plan de table, chambre calme, exception : vous gardez la main sur chaque détail.', en: 'Table plan, quiet room, exception: you stay in control of every detail.' } },
    { title: { fr: 'À côté de votre PMS', en: 'Alongside your PMS' }, text: { fr: 'L’outil travaille à côté de votre logiciel hôtelier, sans le remplacer.', en: 'The tool works alongside your hotel software, without replacing it.' } },
  ],
  compare: {
    intro: {
      fr: 'Votre PMS fait bien les réservations, et vous n’avez pas à en changer. Si un module du marché couvre le reste, prenez-le : l’audit vous le dira. Le sur mesure se justifie pour ce qui vit encore dans des tableurs.',
      en: 'Your PMS handles bookings well, and you do not have to change it. If a module on the market covers the rest, take it: the audit will tell you so. Custom makes sense for what still lives in spreadsheets.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      { criterion: { fr: 'Ce que voient vos équipes', en: 'What your teams see' }, market: { fr: 'Un écran de plus, pensé pour tous les hôtels', en: 'One more screen, designed for every hotel' }, custom: { fr: 'Leur planning et leurs tâches, rien de plus', en: 'Their rota and their tasks, nothing more' } },
      ROW_CHANGE,
      { criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when' }, market: { fr: 'Un module de votre PMS couvre déjà le besoin', en: 'A module of your PMS already covers the need' }, custom: { fr: 'Groupes, équipes, linge et stocks vivent dans des tableurs', en: 'Groups, teams, linen and stock live in spreadsheets' } },
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il changer de PMS ?', en: 'Do we have to change our PMS?' },
      a: {
        fr: 'Non. Votre PMS garde les réservations. L’outil prend ce qui vit aujourd’hui dans des Word et des Excel.',
        en: 'No. Your PMS keeps the bookings. The tool takes over what lives in Word and Excel files today.',
      },
    },
    /* Questions longues de la niche (05/12/2026), dans le périmètre livré. */
    {
      q: { fr: 'Que se passe-t-il quand un groupe change ses effectifs ?', en: 'What happens when a group changes its numbers?' },
      a: {
        fr: 'Le changement se répercute tout seul : repas, chambres, salles et facture suivent, sans le ressaisir dans chaque fichier.',
        en: 'The change carries through on its own: meals, rooms, function rooms and the invoice follow, with nothing retyped in each file.',
      },
    },
    {
      q: { fr: 'Le planning des équipes gère-t-il les coupures et les absences ?', en: 'Does the staff rota handle split shifts and absences?' },
      a: {
        fr: 'Oui. Heures, coupures et absences tiennent sur un seul planning, partagé avec chaque équipe.',
        en: 'Yes. Hours, split shifts and absences sit on one rota, shared with each team.',
      },
    },
    FAQ_OWN,
    {
      q: { fr: 'Et si le réseau tombe ?', en: 'What if the network goes down?' },
      a: {
        fr: 'Le pointage sur tablette continue sans réseau, et tout se synchronise quand il revient.',
        en: 'Clock-in on the tablet keeps working offline, and everything syncs when the network comes back.',
      },
    },
    FAQ_WHERE,
    FAQ_WHO,
    FAQ_START,
  ],
}

/* ——— Promoteurs immobiliers (4 décembre 2026) ———
   Décision de Nathan : apps 3D interactives pour les promoteurs, Monténégro
   d'abord (natesystem-os/brain/decisions/2026-12-04-3d-apps-real-estate-developers.md).
   ⚠︎ Aucun promoteur n'est encore client : la page dit ce qu'on construit pour
   un programme, sans référence, sans chiffre, sans prix ni délai. La démo
   du haut de page est un programme fictif (« Résidence Vela »). */
export const DEVELOPERS: Pillar = {
  key: 'promoteurs',
  glyph: 12,
  scene3d: { caption: { fr: 'Démo interactive · programme fictif, images générées par IA', en: 'Interactive demo · fictional development, AI-generated imagery' } },
  path: { fr: '/fr/logiciel-promoteur-immobilier', en: '/real-estate-developer-software' },
  meta: {
    title: {
      fr: 'Maquette 3D interactive pour promoteurs | NateSystem',
      en: 'Real Estate Developer Software: 3D Sales Tool | NateSystem',
    },
    description: {
      fr: 'Votre programme immobilier en 3D interactive : choix du lot, vue, disponibilités en direct, demandes de visite. Pour les promoteurs au Monténégro.',
      en: 'Your development in interactive 3D: unit selection, views, live availability, viewing requests. For real estate developers in Montenegro.',
    },
  },
  serviceType: { fr: 'Outil de vente 3D pour promoteurs immobiliers', en: '3D sales software for real estate developers' },
  label: { fr: 'Promoteurs immobiliers · Monténégro', en: 'Real estate developers · Montenegro' },
  h1: {
    fr: ['Votre programme en 3D, ', 'avant la première pierre.'],
    en: ['Your development in 3D, ', 'before the first stone is laid.'],
  },
  sub: {
    fr: 'Vos rendus, devenus interactifs : l’acheteur survole un étage, entre dans l’appartement, visite chaque pièce et voit ce qui reste disponible. Sur votre site, en salle de vente et sur téléphone. Codé à Tivat, et le code vous appartient.',
    en: 'Your renders, made interactive: buyers hover a floor, step into the apartment, walk through each room and see what is still available. On your website, in the sales gallery and on phones. Coded in Tivat, and you own the code.',
  },
  answer: {
    fr: 'Une maquette 3D interactive transforme les rendus d’un programme en visite : l’acheteur survole un étage, ouvre un appartement, passe d’une pièce à l’autre et voit les lots encore disponibles, sur le site du promoteur, en salle de vente et sur téléphone. NateSystem la conçoit et la code à Tivat, au Monténégro, pour les promoteurs immobiliers et leurs équipes de vente. Le promoteur possède le code.',
    en: 'An interactive 3D sales tool turns a development’s renders into a visit: buyers hover a floor, open an apartment, move from room to room and see which units are still available, on the developer’s website, in the sales gallery and on a phone. NateSystem designs and codes it in Tivat, Montenegro, for real estate developers and their sales teams. The developer owns the code.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Pour ceux qui vendent ', 'un programme sur plan.'],
    en: ['For those selling ', 'a development off-plan.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit ', 'pour un programme.'],
    en: ['What we build ', 'for a development.'],
  },
  forWho: [
    {
      title: { fr: 'Promoteurs', en: 'Developers' },
      text: {
        fr: 'Résidences, villas, programmes en bord de mer : montrer le projet avant qu’il existe, et ce qui reste à vendre.',
        en: 'Residences, villas, seafront developments: show the project before it exists, and what is left to sell.',
      },
    },
    {
      title: { fr: 'Équipes de vente et agences', en: 'Sales teams and agencies' },
      text: {
        fr: 'Un seul outil pour présenter le programme, filtrer les lots et noter les demandes, au bureau comme en visite.',
        en: 'One tool to present the development, filter units and log enquiries, in the office or on a site visit.',
      },
    },
    {
      title: { fr: 'Acheteurs à distance', en: 'Remote buyers' },
      text: {
        fr: 'Pour les acheteurs qui ne peuvent pas venir : ils explorent la résidence dans leur langue, depuis leur téléphone.',
        en: 'For buyers who cannot come: they explore the residence in their language, from their phone.',
      },
    },
  ],
  pain: {
    fr: 'Sur plan, l’acheteur doit imaginer. Les plans en PDF et quelques images ne disent pas si le salon voit la mer, ni ce qui reste au troisième étage. Et le tableau des disponibilités, envoyé par e-mail, n’est déjà plus à jour.',
    en: 'Off-plan, buyers have to imagine. PDF plans and a few images do not say whether the living room sees the sea, or what is left on the third floor. And the availability sheet sent by email is already out of date.',
  },
  builds: [
    {
      title: { fr: 'La façade qui s’éclaire', en: 'A facade that lights up' },
      text: {
        fr: 'Sur le rendu de votre résidence, chaque étage s’éclaire au passage de la souris ou du doigt, avec ses lots, leur statut et leur prix.',
        en: 'On the render of your residence, each floor lights up under the cursor or a finger, with its units, their status and their price.',
      },
    },
    {
      title: { fr: 'Le choix du lot', en: 'Choosing a unit' },
      text: {
        fr: 'Chaque appartement est cliquable : chambres, surface, terrasse, étage, vue, prix. Des filtres pour ne voir que ce qui correspond.',
        en: 'Every apartment is clickable: bedrooms, area, terrace, floor, view, price. Filters to see only what fits.',
      },
    },
    {
      title: { fr: 'De l’étage à la pièce', en: 'From floor to room' },
      text: {
        fr: 'La coupe 3D de l’appartement, puis chaque pièce à 360°, et la vue depuis la terrasse, qui change avec l’étage.',
        en: 'A 3D cutaway of the apartment, then each room in 360°, and the view from the terrace, which changes with the floor.',
      },
    },
    {
      title: { fr: 'Les disponibilités en direct', en: 'Live availability' },
      text: {
        fr: 'Disponible, réservé, vendu : votre équipe met à jour un seul endroit, et la façade suit.',
        en: 'Available, reserved, sold: your team updates one place, and the facade follows.',
      },
    },
    {
      title: { fr: 'Les demandes de visite', en: 'Viewing requests' },
      text: {
        fr: 'Une demande arrive avec le lot que l’acheteur regardait, et part à la bonne personne de l’équipe.',
        en: 'An enquiry arrives with the unit the buyer was looking at, and goes to the right person on the team.',
      },
    },
    {
      title: { fr: 'Après la vente', en: 'After the sale' },
      text: {
        fr: 'Si vous le souhaitez, un espace acquéreur pour suivre l’avancement du chantier, les documents et les échéances.',
        en: 'If you want one, a buyer space to follow construction progress, documents and the payment schedule.',
      },
    },
  ],
  compare: {
    title: {
      fr: ['Des images à regarder, ', 'ou à explorer ?'],
      en: ['Images to look at, ', 'or to explore?'],
    },
    marketLabel: { fr: 'Plans, images et films', en: 'Plans, images and films' },
    intro: {
      fr: 'Des rendus et un film donnent l’ambiance d’un programme, mais l’acheteur les regarde sans pouvoir choisir. Les mêmes rendus, devenus interactifs, le laissent choisir son étage, comparer les lots et voir ce qui est encore libre.',
      en: 'Renders and a film convey the feel of a development, but buyers can only look at them. The same renders, made interactive, let them choose a floor, compare units and see what is still free.',
    },
    rows: [
      {
        criterion: { fr: 'Ce que voit l’acheteur', en: 'What buyers see' },
        market: { fr: 'Des images et des plans en PDF', en: 'Images and PDF plans' },
        custom: { fr: 'La résidence étage par étage, puis pièce par pièce', en: 'The residence floor by floor, then room by room' },
      },
      {
        criterion: { fr: 'Les disponibilités', en: 'Availability' },
        market: { fr: 'Un tableau envoyé par e-mail', en: 'A spreadsheet sent by email' },
        custom: { fr: 'À jour en direct, au même endroit', en: 'Live, in one place' },
      },
      ROW_OWN,
      ROW_CHANGE,
    ],
  },
  faq: [
    {
      q: { fr: 'Que faut-il pour commencer ?', en: 'What do you need to start?' },
      a: {
        fr: 'Les rendus et les plans de votre architecte. S’il manque des vues, on en parle pendant l’audit.',
        en: 'Your architect’s renders and plans. If some views are missing, we talk about it during the audit.',
      },
    },
    {
      q: { fr: 'Ça marche sur téléphone ?', en: 'Does it work on phones?' },
      a: {
        fr: 'Oui. Tout se passe dans le navigateur, sur ordinateur, tablette et téléphone, sans rien installer.',
        en: 'Yes. Everything runs in the browser, on desktop, tablet and phone, with nothing to install.',
      },
    },
    {
      q: { fr: 'Et les rendus photo-réalistes ?', en: 'What about photoreal renders?' },
      a: {
        fr: 'Ils sont la base de l’outil : chaque étage, chaque lot et chaque pièce de vos rendus devient cliquable. La démo ci-dessus utilise des images générées par IA pour un programme fictif.',
        en: 'They are the base of the tool: every floor, unit and room in your renders becomes clickable. The demo above uses AI-generated images for a fictional development.',
      },
    },
    FAQ_WHERE,
    FAQ_OWN,
    FAQ_START,
  ],
}

/* HOTELS reste écrit plus haut mais n'est plus publié : les hôtels sont hors métier (07/12/2026), sa page est redirigée. */
export const PILLARS: Pillar[] = [YACHTING, CHARTER, CONCIERGE, PROPERTIES, DEVELOPERS]

/** Les paires français ↔ anglais, pour le drapeau de langue et le sitemap. */
export const PILLAR_PAIRS: { fr: string; en: string }[] = PILLARS.map((p) => p.path)
