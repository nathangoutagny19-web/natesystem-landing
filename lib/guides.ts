/**
 * LES GUIDES « PROBLÈMES » (stratégie SEO du 19 novembre 2026).
 *
 * Une page par question précise que se pose la cible, dans la langue où elle
 * la cherche. Ils répondent dès les premières lignes (c'est ce que reprennent
 * Google et les moteurs de réponse), puis renvoient vers la page pilier du
 * métier et l'audit.
 *
 * ⚠︎ Mêmes règles que les pages piliers : aucun chiffre, aucun client, aucune
 * capacité qui n'a pas été livrée ; les usages du métier sont décrits sans
 * pourcentage ni montant ; aucune promesse de résultat.
 */

export type GuideSection = { h2: string; paras: string[]; list?: string[] }

export type Guide = {
  key: string
  lang: 'fr' | 'en'
  /** Chemin complet, préfixe de langue compris. */
  path: string
  /** L'autre version, si elle existe. */
  alternate?: string
  title: string
  description: string
  label: string
  h1: [string, string]
  /** La réponse, d'emblée : deux ou trois phrases. */
  answer: string
  sections: GuideSection[]
  /** La page pilier du métier. */
  pillar: { href: string; label: string }
  faq: { q: string; a: string }[]
  /** Date de publication (AAAA-MM-JJ). */
  date: string
  /** Dernière mise à jour, si le guide a été repris depuis : affichée et déclarée en dateModified. */
  updated?: string
  /** Un lexique (05/12/2026) : chaque section est un terme (h2) et sa définition
   *  (premier paragraphe). Données structurées DefinedTermSet en plus. */
  glossary?: boolean
}

export const GUIDES: Guide[] = [
  {
    key: 'apa',
    lang: 'en',
    path: '/en/guides/yacht-charter-apa-tracking',
    title: 'Yacht Charter APA: How to Track It Without Spreadsheets',
    description: 'What the APA is on a yacht charter, why tracking it gets messy, and what a good APA tracking system does, from receipts on board to the final statement.',
    label: 'Guide · Yacht charter',
    h1: ['Yacht charter APA: ', 'how to track it without spreadsheets.'],
    answer:
      'The APA (Advance Provisioning Allowance) is money the charter client pays in advance, on top of the charter fee, to cover the running costs of the trip: fuel, food and drinks, port fees and the like. The captain spends it during the charter and accounts for it at the end. Tracking it well means every expense recorded with its receipt as it happens, a running balance everyone can see, and a final statement ready the day the guests leave.',
    sections: [
      {
        h2: 'What the APA covers',
        paras: [
          'The charter fee pays for the yacht and its crew. The APA pays for what the trip consumes. The amount is agreed in the charter contract and paid before boarding, with the balance of the charter fee.',
          'During the charter, the captain draws on it for the costs of the trip. At the end, the client receives an account of every expense. Money left over goes back to the client; if the APA runs short, the client tops it up.',
        ],
        list: ['Fuel', 'Food and drinks ordered for the guests', 'Port and marina fees', 'Other costs agreed with the client during the trip'],
      },
      {
        h2: 'Why it gets messy',
        paras: [
          'Expenses happen fast, in several places, paid by card or cash, sometimes by different crew members. Receipts end up in pockets, photos in phones, totals in a spreadsheet updated at night.',
          'On the last day, the captain has to reconcile everything, show the guests a clear account and send the figures to the office, which then has to match them against the bank and, for a managed yacht, carry them into the owner’s books.',
        ],
      },
      {
        h2: 'What a good APA tracking system does',
        paras: ['Whether you build it, buy it or keep a spreadsheet, the same points matter:'],
        list: [
          'Each expense recorded on the spot, from a phone, with a photo of the receipt',
          'A category per expense, so the final account reads clearly',
          'A running balance against the APA received, visible to the captain and the office',
          'A top-up request ready to send when the balance gets low',
          'The final statement for the guests, generated from the expenses already recorded',
          'The link with the booking: deposit, balance and APA, what is paid and what is due',
        ],
      },
      {
        h2: 'Spreadsheet, ready-made software or custom',
        paras: [
          'A spreadsheet works for a single boat and a careful captain. Ready-made yacht software covers the APA if your process matches theirs. A custom tool makes sense when the APA is one part of a wider way of working: charter, management and owner statements that have to fit together.',
          'If a ready-made tool covers what you do, take it. That is the first thing a free audit checks.',
        ],
      },
    ],
    pillar: { href: '/en/yacht-management-software', label: 'Custom yacht management software' },
    faq: [
      { q: 'Who manages the APA during a charter?', a: 'The captain, who spends it on the costs of the trip and accounts for it to the client at the end.' },
      { q: 'What happens if the APA runs out?', a: 'The client tops it up during the charter, so the trip can go on as planned.' },
      { q: 'What happens to unspent APA?', a: 'It goes back to the client, with the final account of every expense.' },
      { q: 'Can the crew record expenses from a phone?', a: 'In the tools we build, yes: each expense is recorded on the spot with a photo of the receipt.' },
    ],
    date: '2026-11-19',
  },
  {
    key: 'owner-statement-fr',
    lang: 'fr',
    path: '/guides/releve-proprietaire',
    alternate: '/en/guides/owner-statement',
    title: 'Relevé propriétaire : que doit-il contenir ? | NateSystem',
    description: 'Pour une villa, un chalet ou un yacht en gestion : ce que le relevé mensuel du propriétaire doit contenir, et comment le préparer sans tout ressaisir.',
    label: 'Guide · Gestion de villas et de yachts',
    h1: ['Le relevé propriétaire : ', 'ce qu’il doit contenir, et comment le préparer.'],
    answer:
      'Le relevé propriétaire dit au propriétaire, chaque mois, ce qui a été fait pour son bien et ce que ça a coûté : les interventions, les dépenses avec leurs factures, votre commission, et le solde. Il se prépare bien quand chaque dépense est rattachée au bien au moment où elle est faite, et pas reconstituée à la fin du mois.',
    sections: [
      {
        h2: 'Ce qu’un bon relevé contient',
        paras: ['Que le bien soit une villa, un chalet ou un yacht, le propriétaire attend les mêmes réponses :'],
        list: [
          'Ce qui a été fait ce mois-ci, intervention par intervention, avec des photos quand il y en a',
          'Chaque dépense, avec sa facture',
          'Ce qui est compris dans le forfait, et ce qui est facturé en plus',
          'Votre commission ou vos honoraires',
          'Les revenus du mois, s’il y en a (locations, charters)',
          'Le solde : ce que le propriétaire doit, ou ce qui lui revient',
        ],
      },
      {
        h2: 'Pourquoi il prend autant de temps',
        paras: [
          'Les dépenses arrivent de partout : des prestataires, de l’équipe, de cartes différentes. À la fin du mois, il faut retrouver chaque facture, la rattacher au bon bien, vérifier ce qui était compris et ce qui ne l’était pas, puis tout remettre en forme pour chaque propriétaire.',
          'Plus vous gérez de biens, plus ce travail grandit, et c’est souvent la même personne qui le fait, le soir.',
        ],
      },
      {
        h2: 'Le préparer sans tout ressaisir',
        paras: ['La règle tient en une phrase : chaque dépense et chaque intervention sont rattachées au bien au moment où elles ont lieu. Ensuite, le relevé se prépare presque seul :'],
        list: [
          'La dépense est notée sur place, avec la photo de la facture',
          'L’intervention est cochée depuis un téléphone, photos à l’appui',
          'Le relevé du mois se monte à partir de ce qui a déjà été saisi',
          'Vous le relisez et le validez avant qu’il parte',
          'Le propriétaire le retrouve dans son espace, avec ses documents',
        ],
      },
      {
        h2: 'Tableur, logiciel du marché ou sur mesure',
        paras: [
          'Un tableur suffit pour quelques biens et une personne rigoureuse. Les logiciels de location saisonnière font des relevés pensés pour les réservations à la nuitée. Le sur mesure se justifie quand le relevé raconte surtout de l’entretien, des prestataires et des extras, pour des propriétaires exigeants.',
        ],
      },
    ],
    pillar: { href: '/logiciel-gestion-villas-de-luxe', label: 'Logiciel de gestion de villas et domaines de luxe' },
    faq: [
      { q: 'À quelle fréquence envoyer le relevé ?', a: 'Le plus souvent chaque mois. L’important est la régularité : le propriétaire sait quand l’attendre.' },
      { q: 'Faut-il joindre les factures ?', a: 'Oui. Chaque dépense avec sa facture évite les questions et les allers-retours.' },
      { q: 'Le relevé d’un yacht est-il différent ?', a: 'Le principe est le même : chaque dépense rattachée au bateau, refacturée avec votre commission, puis validée avant l’envoi au propriétaire.' },
    ],
    date: '2026-11-19',
  },
  {
    key: 'owner-statement-en',
    lang: 'en',
    path: '/en/guides/owner-statement',
    alternate: '/guides/releve-proprietaire',
    title: 'Owner Statements for Villa and Yacht Management | NateSystem',
    description: 'For a managed villa, chalet or yacht: what the monthly owner statement should contain, and how to prepare it without retyping everything.',
    label: 'Guide · Villa and yacht management',
    h1: ['Owner statements: ', 'what they should contain, and how to prepare them.'],
    answer:
      'The owner statement tells the owner, every month, what was done for their property and what it cost: the jobs, the expenses with their invoices, your commission and the balance. It is easy to prepare when each expense is tied to the property when it happens, not rebuilt at the end of the month.',
    sections: [
      {
        h2: 'What a good statement contains',
        paras: ['Whether the property is a villa, a chalet or a yacht, the owner expects the same answers:'],
        list: [
          'What was done this month, job by job, with photos when there are some',
          'Every expense, with its invoice',
          'What the package includes, and what is billed on top',
          'Your commission or fees',
          'The month’s income, if any (rentals, charters)',
          'The balance: what the owner owes, or what comes back to them',
        ],
      },
      {
        h2: 'Why it takes so long',
        paras: [
          'Expenses come from everywhere: suppliers, the team, different cards. At month end, someone has to find each invoice, tie it to the right property, check what was included and what was not, then format everything for each owner.',
          'The more properties you manage, the bigger this job gets, and it is often the same person doing it, in the evening.',
        ],
      },
      {
        h2: 'Preparing it without retyping',
        paras: ['The rule fits in one sentence: every expense and every job is tied to the property when it happens. Then the statement almost prepares itself:'],
        list: [
          'The expense is logged on the spot, with a photo of the invoice',
          'The job is ticked off from a phone, with photos',
          'The monthly statement is built from what was already logged',
          'You review and approve it before it goes out',
          'The owner finds it in their own space, with their documents',
        ],
      },
      {
        h2: 'Spreadsheet, ready-made software or custom',
        paras: [
          'A spreadsheet is enough for a few properties and one careful person. Short-term rental software produces statements built around nightly bookings. Custom makes sense when the statement is mostly about upkeep, suppliers and extras, for demanding owners.',
        ],
      },
    ],
    pillar: { href: '/en/luxury-villa-management-software', label: 'Luxury villa and estate management software' },
    faq: [
      { q: 'How often should owners get a statement?', a: 'Most often every month. What matters is regularity: the owner knows when to expect it.' },
      { q: 'Should invoices be attached?', a: 'Yes. Every expense with its invoice avoids questions and back-and-forth.' },
      { q: 'Is a yacht owner statement different?', a: 'The principle is the same: every expense tied to the boat, recharged with your commission, then approved before it goes to the owner.' },
    ],
    date: '2026-11-19',
  },
  {
    key: 'whatsapp-concierge',
    lang: 'fr',
    path: '/guides/conciergerie-demandes-whatsapp',
    title: 'Conciergerie de luxe : gérer les demandes WhatsApp',
    description: 'Vos clients écrivent sur WhatsApp à toute heure. Gardez ce canal sans rien perdre : une liste unique, un responsable par demande, la fiche client, la facture.',
    label: 'Guide · Conciergerie de luxe',
    h1: ['Les demandes WhatsApp d’une conciergerie : ', 'comment ne plus rien perdre.'],
    answer:
      'Vos clients continueront d’écrire sur WhatsApp, et c’est très bien. Ce qui se perd, c’est ce qui vient après le message : qui s’en occupe, quel partenaire a confirmé, ce qu’il reste à facturer. La solution est de noter chaque demande à un seul endroit, avec un responsable et un statut, dès qu’elle arrive.',
    sections: [
      {
        h2: 'Ce qui se perd vraiment',
        paras: [
          'Une demande arrive à 23 h. Quelqu’un la lit, répond « c’est noté », puis la conversation descend sous dix autres. Le lendemain, personne ne sait si le chauffeur a confirmé, si le client voulait la même table que la dernière fois, ni si l’extra a été ajouté à la facture.',
          'Le problème n’est pas WhatsApp. C’est que la demande vit dans une conversation, et pas dans un dossier.',
        ],
      },
      {
        h2: 'Une méthode simple',
        paras: ['Que vous utilisiez un tableur, un logiciel du marché ou un outil sur mesure, la méthode est la même :'],
        list: [
          'Chaque demande est notée à un seul endroit dès qu’elle arrive, d’où qu’elle vienne',
          'Elle a un responsable et un statut : à faire, en cours, confirmée, facturée',
          'Les partenaires sollicités sont suivis : qui a accepté, qui a refusé, qui relancer',
          'La fiche du client garde ses préférences, pour la prochaine fois',
          'Chaque extra est retrouvé sur la facture',
        ],
      },
      {
        h2: 'Garder WhatsApp, sans dépendre d’un téléphone',
        paras: [
          'Vos clients choisissent leur canal, vous ne le changez pas. Ce qui change, c’est que la demande ne reste plus dans le téléphone de la personne qui l’a lue : elle est dans l’outil, visible de toute l’équipe, y compris quand cette personne est en congé.',
        ],
      },
      {
        h2: 'Tableur, logiciel du marché ou sur mesure',
        paras: [
          'Un tableur partagé tient tant que l’équipe est petite et disciplinée. Les logiciels de conciergerie du marché sont souvent pensés pour la location saisonnière ou l’hôtellerie. Le sur mesure se justifie quand chaque client a ses habitudes et que vos services changent d’une demande à l’autre.',
        ],
      },
    ],
    pillar: { href: '/logiciel-conciergerie-de-luxe', label: 'Logiciel sur mesure pour conciergerie de luxe' },
    faq: [
      { q: 'Faut-il demander aux clients de changer de canal ?', a: 'Non. Ils écrivent où ils veulent. C’est le suivi de la demande qui change, pas le canal.' },
      { q: 'Qui note la demande dans l’outil ?', a: 'La personne qui la reçoit, dès qu’elle arrive. C’est ce geste qui évite qu’elle se perde.' },
      { q: 'Comment ne plus oublier un extra ?', a: 'En le notant sur la demande dès qu’il est confirmé : il se retrouve ensuite sur la facture.' },
    ],
    date: '2026-11-19',
  },

  /* ——— 5 décembre 2026 : guides « comment choisir » et lexique du métier ———
     Mêmes règles que plus haut : aucun chiffre, aucun prix, aucune durée,
     aucun éditeur nommé, aucun client. Le lexique ne définit que des usages
     courants du métier, sans pourcentage ni délai. */
  {
    key: 'yacht-choose-en',
    lang: 'en',
    path: '/en/guides/yacht-management-software-custom-or-off-the-shelf',
    alternate: '/guides/logiciel-gestion-yacht-sur-mesure-ou-du-marche',
    title: 'Yacht Management Software: Custom or Off-the-Shelf?',
    description: 'How to choose yacht management software: when a ready-made tool is enough, when custom makes sense, and the questions to ask before you decide.',
    label: 'Guide · Yachting',
    h1: ['Yacht management software: ', 'custom or off-the-shelf?'],
    answer:
      'Take a ready-made tool if your company works the way it was designed: it starts faster and costs less at the outset. Custom software makes sense when your way of working is what sets you apart, when charter, management and owner statements have to fit together, or when your team already juggles several tools that do not talk to each other. Either way, write down how a charter really runs in your company before you look at any software.',
    sections: [
      {
        h2: 'Start from the way you work',
        paras: [
          'Before comparing tools, follow one charter from the first enquiry to the owner statement: who receives the enquiry, who builds the quote, where the deposit and the APA are recorded, how expenses come back from the boat, who prepares the statement and who approves it.',
          'Every place where someone retypes information, or where it only lives in one person’s phone, is what the software has to fix. That list is worth more than any feature comparison.',
        ],
      },
      {
        h2: 'When a ready-made tool is enough',
        paras: ['Off-the-shelf yacht software is built for the most common way of working. If your company runs close to it, it is often the better choice: it is ready now, other companies already use it, and its publisher keeps improving it.'],
        list: [
          'Your process matches the way the tool is designed',
          'You run one activity: charter only, or management only',
          'You are willing to change a few habits to fit the software',
          'A monthly subscription suits you better than owning the tool',
        ],
      },
      {
        h2: 'When custom makes sense',
        paras: ['Custom software is built around the way your company already works. It makes sense in a few situations:'],
        list: [
          'Your way of working is part of what clients pay for, and you do not want a tool to flatten it',
          'Charter, yacht management and owner statements have to fit together in one place',
          'Your team already juggles spreadsheets, WhatsApp and several tools that do not talk to each other',
          'You want to own the code and the data, and decide when the tool changes',
        ],
      },
      {
        h2: 'The questions to ask, whichever you choose',
        paras: ['Put them to every option, a ready-made tool and a custom build alike:'],
        list: [
          'Who owns the data, and can you export all of it at any time?',
          'Does the crew use it from a phone on board, or does everything go back through the office?',
          'How are the deposit, the balance and the APA followed for each booking?',
          'Can owners see their statements and documents without asking for them?',
          'Who do you talk to when something needs to change, and how long does it wait?',
        ],
      },
      {
        h2: 'Keep what already works',
        paras: [
          'The choice is rarely all or nothing. Many companies keep their accounting software and their booking tool, and only replace the spreadsheets and message threads around them. A good audit starts by deciding what stays.',
        ],
      },
    ],
    pillar: { href: '/en/yacht-management-software', label: 'Custom yacht management software' },
    faq: [
      { q: 'Is custom yacht software more expensive than a subscription?', a: 'It costs more at the outset, since it is built for you, and then it is yours instead of being paid for every month. Which works out cheaper depends on your fleet, your team and how long you plan to use it.' },
      { q: 'Can we start with a ready-made tool and switch later?', a: 'Yes, as long as you can export your data. Check that before you sign: it is what keeps the choice open.' },
      { q: 'Does custom software replace our accounting software?', a: 'Not necessarily. Your accountant can keep their software and work from documents that are already sorted: expenses per yacht with their receipts, invoices and statements.' },
      { q: 'How do we know which option fits us?', a: 'Write down how one charter runs from enquiry to owner statement, then put the questions above to each option. The free audit does this with you.' },
    ],
    date: '2026-12-05',
  },
  {
    key: 'yacht-choose-fr',
    lang: 'fr',
    path: '/guides/logiciel-gestion-yacht-sur-mesure-ou-du-marche',
    alternate: '/en/guides/yacht-management-software-custom-or-off-the-shelf',
    title: 'Logiciel de gestion de yacht : sur mesure ou du marché ?',
    description: 'Comment choisir un logiciel de gestion de yacht : quand un outil du marché suffit, quand le sur mesure se justifie, et les questions à poser avant de décider.',
    label: 'Guide · Yachting',
    h1: ['Logiciel de gestion de yacht : ', 'sur mesure ou du marché ?'],
    answer:
      'Prenez un outil du marché si votre société travaille comme il a été pensé : il démarre plus vite et coûte moins cher au départ. Le sur mesure se justifie quand votre façon de faire est ce qui vous distingue, quand charter, gestion et relevés propriétaires doivent tenir ensemble, ou quand l’équipe jongle déjà entre plusieurs outils qui ne se parlent pas. Dans tous les cas, écrivez comment un charter se déroule vraiment chez vous avant de regarder un logiciel.',
    sections: [
      {
        h2: 'Partir de votre façon de travailler',
        paras: [
          'Avant de comparer des logiciels, suivez un charter de la première demande au relevé propriétaire : qui reçoit la demande, qui monte le devis, où sont notés l’acompte et l’APA, comment les dépenses reviennent du bateau, qui prépare le relevé et qui le valide.',
          'Chaque endroit où quelqu’un ressaisit une information, ou où elle ne vit que dans le téléphone d’une personne, c’est ce que le logiciel doit régler. Cette liste vaut plus que n’importe quel comparatif de fonctionnalités.',
        ],
      },
      {
        h2: 'Quand un outil du marché suffit',
        paras: ['Un logiciel de yachting du marché est pensé pour la façon de travailler la plus courante. Si votre société en est proche, c’est souvent le bon choix : il est prêt tout de suite, d’autres sociétés l’utilisent déjà et son éditeur continue de l’améliorer.'],
        list: [
          'Votre façon de faire correspond à celle prévue par l’outil',
          'Vous avez une seule activité : le charter, ou la gestion',
          'Vous acceptez de changer quelques habitudes pour le logiciel',
          'Un abonnement mensuel vous convient mieux que posséder l’outil',
        ],
      },
      {
        h2: 'Quand le sur mesure se justifie',
        paras: ['Un logiciel sur mesure est construit sur la façon dont votre société travaille déjà. Il se justifie dans quelques cas :'],
        list: [
          'Votre façon de travailler fait partie de ce que vos clients paient, et vous ne voulez pas qu’un outil l’aplatisse',
          'Charter, gestion de yachts et relevés propriétaires doivent tenir au même endroit',
          'L’équipe jongle déjà entre tableurs, WhatsApp et plusieurs logiciels qui ne se parlent pas',
          'Vous voulez posséder le code et les données, et décider quand l’outil évolue',
        ],
      },
      {
        h2: 'Les questions à poser, quel que soit le choix',
        paras: ['Posez-les à chaque option, outil du marché comme développement sur mesure :'],
        list: [
          'À qui appartiennent les données, et pouvez-vous tout exporter à tout moment ?',
          'L’équipage s’en sert-il depuis un téléphone à bord, ou tout repasse-t-il par le bureau ?',
          'Comment l’acompte, le solde et l’APA sont-ils suivis pour chaque réservation ?',
          'Les propriétaires voient-ils leurs relevés et leurs documents sans les demander ?',
          'À qui parlez-vous quand quelque chose doit changer, et combien de temps cela attend-il ?',
        ],
      },
      {
        h2: 'Garder ce qui marche déjà',
        paras: [
          'Le choix se fait rarement en tout ou rien. Beaucoup de sociétés gardent leur logiciel de comptabilité et leur outil de réservation, et ne remplacent que les tableurs et les fils de messages autour. Un bon audit commence par décider de ce qu’on garde.',
        ],
      },
    ],
    pillar: { href: '/logiciel-gestion-yacht-sur-mesure', label: 'Logiciel de gestion de yachts sur mesure' },
    faq: [
      { q: 'Un logiciel sur mesure coûte-t-il plus cher qu’un abonnement ?', a: 'Il coûte plus cher au départ, puisqu’il est construit pour vous, puis il vous appartient au lieu d’être payé chaque mois. Ce qui revient le moins cher dépend de votre flotte, de votre équipe et du temps pendant lequel vous comptez l’utiliser.' },
      { q: 'Peut-on commencer avec un outil du marché et changer plus tard ?', a: 'Oui, à condition de pouvoir exporter vos données. Vérifiez-le avant de signer : c’est ce qui garde le choix ouvert.' },
      { q: 'Le sur mesure remplace-t-il notre logiciel de comptabilité ?', a: 'Pas forcément. Votre comptable peut garder son logiciel et partir de documents déjà classés : dépenses par yacht avec leurs justificatifs, factures et relevés.' },
      { q: 'Comment savoir quelle option nous convient ?', a: 'Écrivez comment un charter se déroule de la demande au relevé propriétaire, puis posez les questions ci-dessus à chaque option. L’audit gratuit le fait avec vous.' },
    ],
    date: '2026-12-05',
  },
  {
    key: 'concierge-choose-en',
    lang: 'en',
    path: '/en/guides/luxury-concierge-software-custom-or-off-the-shelf',
    alternate: '/guides/logiciel-conciergerie-sur-mesure-ou-du-marche',
    title: 'Luxury Concierge Software: Custom or Off-the-Shelf?',
    description: 'How to choose software for a luxury concierge or a travel designer: when a ready-made tool is enough, when custom makes sense, and what to check first.',
    label: 'Guide · Luxury concierge',
    h1: ['Luxury concierge software: ', 'custom or off-the-shelf?'],
    answer:
      'A ready-made tool is enough if your services repeat from one client to the next and your team is small. Custom software makes sense when each client has their own habits, your services change from one request to the next, and partners, quotes and invoices have to follow each request without being retyped. Before choosing, list what gets lost today between the client’s message and the invoice.',
    sections: [
      {
        h2: 'Start from what gets lost',
        paras: [
          'Take last month’s requests and look at what happened after the message: who handled it, which partner confirmed, whether the extra made it onto the invoice, whether the client’s preferences were noted for next time.',
          'What gets lost between the message and the invoice is what the software has to fix.',
        ],
      },
      {
        h2: 'When a ready-made tool is enough',
        paras: ['Many concierge tools on the market were first designed for holiday rentals or hotels. They suit you if your work looks like theirs:'],
        list: [
          'Your services are the same from one client to the next',
          'A small team that shares one inbox',
          'A few partners, always the same ones',
          'You are willing to adapt your way of working to the tool',
        ],
      },
      {
        h2: 'When custom makes sense',
        paras: ['Custom software follows the way your house already works. It makes sense above all in these cases:'],
        list: [
          'Each client has their own habits, and remembering them is part of your service',
          'One request can involve several partners, each with their own answer',
          'Packages, extras and invoices change from one client to another',
          'Partners must see their mission without seeing your clients',
          'You want to own the code and your client file',
        ],
      },
      {
        h2: 'The questions to ask',
        paras: ['Put them to every option, a ready-made tool and a custom build alike:'],
        list: [
          'Can each request be logged wherever it comes from, WhatsApp included?',
          'Does each client’s profile keep their preferences, addresses and history?',
          'Can quotes come from your own price grid, in your colours?',
          'Do partners see their mission without your clients’ contact details?',
          'Who owns the client file, and can you export it at any time?',
        ],
      },
      {
        h2: 'Keep WhatsApp',
        paras: ['Whatever you choose, your clients keep writing where they like. The software changes what happens after the message, not the channel.'],
      },
    ],
    pillar: { href: '/en/luxury-concierge-software', label: 'Custom luxury concierge software' },
    faq: [
      { q: 'Can a CRM do the job for a concierge?', a: 'A standard CRM follows contacts and sales. A concierge also needs requests, partners, quotes and extras on the invoice, and that is usually where a CRM on its own stops.' },
      { q: 'Who owns the client file?', a: 'With a subscription, it sits on the publisher’s servers and you export it if the tool allows it. With custom software, the code and the data are yours.' },
      { q: 'How do we choose?', a: 'List what gets lost between the message and the invoice, then put the questions above to each option. The free audit does this with you.' },
    ],
    date: '2026-12-05',
  },
  {
    key: 'concierge-choose-fr',
    lang: 'fr',
    path: '/guides/logiciel-conciergerie-sur-mesure-ou-du-marche',
    alternate: '/en/guides/luxury-concierge-software-custom-or-off-the-shelf',
    title: 'Logiciel de conciergerie : sur mesure ou du marché ?',
    description: 'Comment choisir le logiciel d’une conciergerie de luxe ou d’un travel designer : quand un outil du marché suffit, quand le sur mesure se justifie.',
    label: 'Guide · Conciergerie de luxe',
    h1: ['Logiciel de conciergerie : ', 'sur mesure ou du marché ?'],
    answer:
      'Un outil du marché suffit si vos services se répètent d’un client à l’autre et que l’équipe est petite. Le sur mesure se justifie quand chaque client a ses habitudes, que vos services changent d’une demande à l’autre, et que prestataires, devis et factures doivent suivre chaque demande sans être ressaisis. Avant de choisir, listez ce qui se perd aujourd’hui entre le message du client et la facture.',
    sections: [
      {
        h2: 'Partir de ce qui se perd',
        paras: [
          'Reprenez les demandes du mois dernier et regardez ce qui s’est passé après le message : qui s’en est occupé, quel partenaire a confirmé, si l’extra est arrivé sur la facture, si les préférences du client ont été notées pour la prochaine fois.',
          'Ce qui se perd entre le message et la facture, c’est ce que le logiciel doit régler.',
        ],
      },
      {
        h2: 'Quand un outil du marché suffit',
        paras: ['Beaucoup de logiciels de conciergerie du marché ont d’abord été pensés pour la location saisonnière ou l’hôtellerie. Ils vous conviennent si votre travail ressemble au leur :'],
        list: [
          'Vos services sont les mêmes d’un client à l’autre',
          'Une petite équipe qui partage une seule boîte de réception',
          'Peu de partenaires, toujours les mêmes',
          'Vous acceptez d’adapter votre façon de faire à l’outil',
        ],
      },
      {
        h2: 'Quand le sur mesure se justifie',
        paras: ['Un logiciel sur mesure suit la façon dont votre maison travaille déjà. Il se justifie surtout dans ces cas :'],
        list: [
          'Chaque client a ses habitudes, et s’en souvenir fait partie de votre service',
          'Une demande peut mobiliser plusieurs partenaires, chacun avec sa réponse',
          'Forfaits, extras et factures changent d’un client à l’autre',
          'Les partenaires doivent voir leur mission sans voir vos clients',
          'Vous voulez posséder le code et votre fichier clients',
        ],
      },
      {
        h2: 'Les questions à poser',
        paras: ['Posez-les à chaque option, outil du marché comme développement sur mesure :'],
        list: [
          'Chaque demande peut-elle être notée d’où qu’elle vienne, WhatsApp compris ?',
          'La fiche de chaque client garde-t-elle ses préférences, ses adresses et son historique ?',
          'Les devis partent-ils de votre propre grille de prix, à vos couleurs ?',
          'Les partenaires voient-ils leur mission sans les coordonnées de vos clients ?',
          'À qui appartient le fichier clients, et pouvez-vous l’exporter à tout moment ?',
        ],
      },
      {
        h2: 'Garder WhatsApp',
        paras: ['Quel que soit le choix, vos clients continuent d’écrire où ils veulent. Le logiciel change ce qui se passe après le message, pas le canal.'],
      },
    ],
    pillar: { href: '/logiciel-conciergerie-de-luxe', label: 'Logiciel sur mesure pour conciergerie de luxe' },
    faq: [
      { q: 'Un CRM suffit-il pour une conciergerie ?', a: 'Un CRM classique suit des contacts et des ventes. Une conciergerie a aussi besoin des demandes, des partenaires, des devis et des extras sur la facture, et c’est souvent là qu’un CRM seul s’arrête.' },
      { q: 'À qui appartient le fichier clients ?', a: 'Avec un abonnement, il est sur les serveurs de l’éditeur et vous l’exportez si l’outil le permet. Avec un logiciel sur mesure, le code et les données sont à vous.' },
      { q: 'Comment choisir ?', a: 'Listez ce qui se perd entre le message et la facture, puis posez les questions ci-dessus à chaque option. L’audit gratuit le fait avec vous.' },
    ],
    date: '2026-12-05',
  },
  {
    key: 'glossary-en',
    lang: 'en',
    path: '/en/guides/yachting-concierge-villa-glossary',
    alternate: '/guides/lexique-yachting-conciergerie-villas',
    title: 'Yachting, Concierge and Villa Management Glossary',
    description: 'The words of yacht charter and management, luxury concierge services and villa management, defined plainly: APA, MYBA, central agent, owner statement.',
    label: 'Glossary',
    h1: ['The words of the trade: ', 'yachting, concierge and villas.'],
    answer:
      'A plain glossary of the terms used every day in yacht charter and yacht management, luxury concierge services and villa management: what the APA is, what the MYBA agreement covers, what a central agent does, what goes into an owner statement. Each definition is short and written for the people who run these businesses and those who work with them.',
    glossary: true,
    sections: [
      { h2: 'APA (Advance Provisioning Allowance)', paras: ['Money the charter client pays in advance, on top of the charter fee, to cover the running costs of the trip: fuel, food and drinks, port and marina fees. The captain spends it during the charter and accounts for every expense at the end. What is left goes back to the client; if it runs short, the client tops it up.'] },
      { h2: 'Charter fee', paras: ['The price of the yacht and its crew for the period of the charter. On the usual terms, the running costs of the trip are paid on top, through the APA.'] },
      { h2: 'MYBA charter agreement', paras: ['A standard contract widely used for crewed yacht charters, published by MYBA, the Worldwide Yachting Association, formerly the Mediterranean Yacht Brokers Association. It sets out the charter fee, the APA, the payment schedule, cancellation and the duties of each party.'] },
      { h2: 'Central agent', paras: ['The broker appointed by the owner to market a yacht for charter and manage its bookings. Other brokers who find a client for that yacht book it through the central agent.'] },
      { h2: 'Charter broker', paras: ['The broker who works for the client: finds the right yacht, negotiates the terms and follows the booking until the trip. Also called a retail broker.'] },
      { h2: 'Preference sheet', paras: ['The form charter guests fill in before boarding: food and drinks, allergies, activities, special occasions. The crew prepares the trip from it, provisioning included.'] },
      { h2: 'Provisioning', paras: ['Ordering and loading the food, drinks and supplies a yacht needs before or during a charter. On a charter, it is usually paid from the APA.'] },
      { h2: 'Delivery and redelivery', paras: ['Taking the yacht from its base to the port where a charter starts, and back from the port where it ends. When a charter starts or ends away from the base, these costs are usually charged to the client.'] },
      { h2: 'Turnaround', paras: ['The time between two charters to clean, restock and prepare the yacht for the next guests.'] },
      { h2: 'Check-in and check-out', paras: ['The inspection of a yacht when it is handed over and handed back, with an inventory and photos, so any damage or missing item is on record.'] },
      { h2: 'Yacht management company', paras: ['The company that runs a yacht on the owner’s behalf: crew, maintenance, suppliers, paperwork, accounts and, often, charter.'] },
      { h2: 'Owner statement', paras: ['The regular account a manager sends the owner: income, expenses with their invoices, the manager’s fees and commission, and the balance. Used in yacht management and villa management alike.'] },
      { h2: 'Recharge', paras: ['An expense the manager pays on the owner’s behalf and bills back to them, at cost or with a commission.'] },
      { h2: 'Private concierge', paras: ['A service that handles requests for individuals and families: tables, travel, events, transport, gifts, often at short notice. Also called a lifestyle concierge.'] },
      { h2: 'Destination concierge', paras: ['A concierge based in one place, a coast, a resort or a city, who arranges what visitors need while they are there.'] },
      { h2: 'Travel designer', paras: ['A specialist who designs tailor-made trips, day by day, and books every part of them with partners.'] },
      { h2: 'DMC (Destination Management Company)', paras: ['A local company that organises ground services, such as transfers, excursions, guides and events, for travel agencies, groups and companies visiting a destination.'] },
      { h2: 'Partner', paras: ['The chauffeur, chef, boat, restaurant or venue a concierge books for a client. A partner needs their mission, not the client’s contact details.'] },
      { h2: 'Villa management', paras: ['Running a house on the owner’s behalf: upkeep, staff and suppliers, guests when it is rented, and the report to the owner.'] },
      { h2: 'Property concierge', paras: ['A concierge that looks after houses rather than people: checks, upkeep, deliveries, opening and closing the house, sometimes services for guests.'] },
      { h2: 'Package and extras', paras: ['What the monthly or seasonal fee covers, and what is billed on top. Keeping the two apart is what makes the invoice clear.'] },
      { h2: 'PMS (Property Management System)', paras: ['The software a hotel uses for bookings, rooms, check-in and check-out, and the guest bill. Groups, the staff rota, linen and stock often live outside it.'] },
      { h2: 'Housekeeping', paras: ['Cleaning and preparing rooms or houses before and during stays, with the linen and supplies that go with it.'] },
    ],
    pillar: { href: '/en/yacht-management-software', label: 'Custom yacht management software' },
    faq: [],
    date: '2026-12-05',
  },
  {
    key: 'glossary-fr',
    lang: 'fr',
    path: '/guides/lexique-yachting-conciergerie-villas',
    alternate: '/en/guides/yachting-concierge-villa-glossary',
    title: 'Lexique du yachting, de la conciergerie et des villas',
    description: 'Les mots du charter et de la gestion de yachts, de la conciergerie de luxe et de la gestion de villas, expliqués simplement : APA, MYBA, relevé propriétaire.',
    label: 'Lexique',
    h1: ['Les mots du métier : ', 'yachting, conciergerie et villas.'],
    answer:
      'Un lexique simple des termes employés tous les jours dans le charter et la gestion de yachts, la conciergerie de luxe et la gestion de villas : ce qu’est l’APA, ce que couvre le contrat MYBA, ce que fait un central agent, ce que contient un relevé propriétaire. Chaque définition est courte, écrite pour ceux qui dirigent ces maisons et pour ceux qui travaillent avec elles.',
    glossary: true,
    sections: [
      { h2: 'APA (Advance Provisioning Allowance)', paras: ['La somme que le client du charter verse d’avance, en plus du prix de location, pour couvrir les frais du voyage : carburant, nourriture et boissons, frais de port et de marina. Le capitaine la dépense pendant le charter et rend compte de chaque dépense à la fin. Le reste revient au client ; si elle ne suffit pas, le client la complète.'] },
      { h2: 'Prix de location (charter fee)', paras: ['Le prix du yacht et de son équipage pour la durée du charter. Dans les conditions habituelles, les frais du voyage se paient en plus, par l’APA.'] },
      { h2: 'Contrat MYBA', paras: ['Un contrat type très utilisé pour les charters de yachts avec équipage, publié par MYBA, l’association mondiale du yachting, autrefois Mediterranean Yacht Brokers Association. Il fixe le prix de location, l’APA, l’échéancier des paiements, l’annulation et les obligations de chacun.'] },
      { h2: 'Central agent', paras: ['Le broker choisi par le propriétaire pour commercialiser un yacht en charter et gérer ses réservations. Les autres brokers qui trouvent un client pour ce yacht passent par lui.'] },
      { h2: 'Broker de charter', paras: ['Le broker qui travaille pour le client : il trouve le bon yacht, négocie les conditions et suit la réservation jusqu’au départ. On parle aussi de retail broker.'] },
      { h2: 'Fiche de préférences (preference sheet)', paras: ['Le formulaire que les invités remplissent avant d’embarquer : nourriture et boissons, allergies, activités, occasions particulières. L’équipage prépare le voyage à partir d’elle, avitaillement compris.'] },
      { h2: 'Avitaillement (provisioning)', paras: ['La commande et le chargement de la nourriture, des boissons et des fournitures dont un yacht a besoin avant ou pendant un charter. En charter, il est le plus souvent payé sur l’APA.'] },
      { h2: 'Delivery et redelivery', paras: ['Le trajet du yacht entre sa base et le port où commence le charter, puis le retour depuis le port où il se termine. Quand le charter commence ou finit loin de la base, ces frais sont en général à la charge du client.'] },
      { h2: 'Turnaround', paras: ['Le temps entre deux charters pour nettoyer, réapprovisionner et préparer le yacht pour les invités suivants.'] },
      { h2: 'Check-in et check-out', paras: ['L’inspection du yacht à la remise et au retour, avec un inventaire et des photos, pour que tout dommage ou objet manquant soit noté.'] },
      { h2: 'Société de gestion de yachts', paras: ['La société qui fait tourner un yacht pour le compte du propriétaire : équipage, entretien, fournisseurs, documents, comptes et, souvent, charter.'] },
      { h2: 'Relevé propriétaire', paras: ['Le compte régulier que le gestionnaire envoie au propriétaire : recettes, dépenses avec leurs factures, honoraires et commission du gestionnaire, et solde. On le trouve en gestion de yachts comme en gestion de villas.'] },
      { h2: 'Refacturation', paras: ['Une dépense que le gestionnaire paie pour le compte du propriétaire et lui refacture, au prix coûtant ou avec une commission.'] },
      { h2: 'Conciergerie privée', paras: ['Un service qui répond aux demandes de particuliers et de familles : tables, voyages, événements, transports, cadeaux, souvent à la dernière minute. On parle aussi de conciergerie de style de vie.'] },
      { h2: 'Conciergerie de destination', paras: ['Une conciergerie installée dans un lieu, une côte, une station ou une ville, qui organise ce dont les visiteurs ont besoin sur place.'] },
      { h2: 'Travel designer', paras: ['Un spécialiste qui conçoit des voyages sur mesure, jour par jour, et en réserve chaque étape auprès de partenaires.'] },
      { h2: 'DMC (Destination Management Company)', paras: ['Une société locale qui organise les services sur place, transferts, excursions, guides et événements, pour les agences de voyage, les groupes et les entreprises en visite.'] },
      { h2: 'Prestataire', paras: ['Le chauffeur, le chef, le bateau, le restaurant ou le lieu qu’une conciergerie réserve pour un client. Le prestataire a besoin de sa mission, pas des coordonnées du client.'] },
      { h2: 'Gestion de villas', paras: ['Faire tourner une maison pour le compte de son propriétaire : entretien, personnel et prestataires, locataires quand elle est louée, et compte rendu au propriétaire.'] },
      { h2: 'Conciergerie de propriétés', paras: ['Une conciergerie qui s’occupe des maisons plutôt que des personnes : contrôles, entretien, livraisons, ouverture et fermeture de la maison, parfois services aux occupants.'] },
      { h2: 'Forfait et extras', paras: ['Ce que couvre l’honoraire mensuel ou saisonnier, et ce qui est facturé en plus. Séparer les deux, c’est ce qui rend la facture claire.'] },
      { h2: 'PMS (Property Management System)', paras: ['Le logiciel hôtelier qui gère les réservations, les chambres, les arrivées et les départs, et la note du client. Les groupes, le planning des équipes, le linge et les stocks vivent souvent à côté.'] },
      { h2: 'Ménage et gouvernance (housekeeping)', paras: ['Le nettoyage et la préparation des chambres ou des maisons avant et pendant les séjours, avec le linge et les fournitures qui vont avec.'] },
    ],
    pillar: { href: '/logiciel-gestion-yacht-sur-mesure', label: 'Logiciel de gestion de yachts sur mesure' },
    faq: [],
    date: '2026-12-05',
  },
]
