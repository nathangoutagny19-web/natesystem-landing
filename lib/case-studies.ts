// Études de cas écrites (SEO + preuve). Structure façon OpsKings :
// titre → sous-titre → métriques → Problème → Solution → Résultats + citation → CTA.
// Règle d'or : uniquement des faits/chiffres validés (ici, tirés du podcast avec
// Catherine Fazand, vice-présidente de Chromosome, voir project_case_study).

import type { Lang } from './i18n'

export type CaseMetric = { value: string; label: string }

export type CaseStudy = {
  slug: string
  sector: string
  location: string
  title: string
  subtitle: string
  videoId?: string
  /** Seconde de départ de la vidéo. Sert à sauter l'intro. */
  videoStart?: number
  /** Vidéo servie par le site plutôt que par YouTube (le témoignage de l'IUT). */
  localVideo?: { src: string; poster: string }
  /** Titre de la vidéo, quand ce n'est pas un témoignage (la vidéo de Nathan sur les Chartreux). */
  videoTitle?: string
  /** Une photo prise sur place, sous la vidéo. */
  photo?: { src: string; alt: string; caption: string }
  /** Une maquette de démo, pour les cas sans vidéo ni photo publiable. Données fictives. */
  mock?: { kind: 'browser' | 'phone'; src: string; alt: string; caption: string; host?: string; ratio: string }
  /** Le titre de l'onglet, quand le titre construit depuis le titre, le secteur et le lieu ne va pas. */
  metaTitle?: string
  /** Client réel présenté sans son nom (01/12/2026 : Nathan ne veut pas partager les infos de ses clients). */
  anonymous?: boolean
  /** Citation sans nom de personne : pas de balisage Review (schema.org attend une personne). */
  quoteUnnamed?: boolean
  /** Peut être vide : jamais de chiffre inventé pour remplir la grille. */
  metrics: CaseMetric[]
  problemTitle: string
  problem: string[]
  solutionTitle: string
  solution: string[]
  resultsTitle: string
  results: string[]
  quote?: string
  quoteAuthor?: string
  quoteRole?: string
  /** D'autres phrases du même témoin, mot pour mot (traduites s'il a écrit dans une autre langue). */
  quoteMore?: string[]
  metaDescription: string
}

const caseStudiesFr: CaseStudy[] = [
  {
    slug: 'chromosome',
    sector: 'Restaurant inclusif & association',
    location: 'Saint-Étienne',
    title: 'Chromosome',
    subtitle:
      'Deux logiciels sur-mesure pour un restaurant tenu par des équipiers en situation de handicap, et une gestion enfin sereine.',
    videoId: 'aMIjJbzuhDc',
    metrics: [
      { value: '+50 %', label: 'des réservations passent désormais par le site' },
      { value: '−30 min/j', label: 'fini le copier-coller des résas, chaque soir' },
      { value: '~15 jours', label: 'pour que les 35 bénévoles prennent l’outil en main' },
      { value: 'Temps réel', label: 'réservations & planning, plus d’Excel ni de papier' },
    ],
    problemTitle: 'Là où Chromosome perdait du temps',
    problem: [
      'Chromosome, c’est un restaurant inclusif à Saint-Étienne : une association qui emploie des jeunes en situation de handicap comme équipiers, entourés d’une trentaine de bénévoles et d’un chef. Une belle mécanique humaine, mais derrière la salle, deux chantiers de gestion mangeaient un temps fou.',
      'Les réservations, d’abord. Chaque soir, la vice-présidente récupérait les demandes du site et les recopiait à la main dans un Excel partagé. Une demi-heure par jour, et un risque d’erreur à chaque copier-coller, une résa dans la mauvaise semaine, un client compté deux fois.',
      'Le planning des bénévoles, ensuite. Tout sur papier. Il fallait se déplacer au restaurant pour savoir qui venait, et quand. Résultat : des jours à 7 bénévoles, d’autres à 3, alors qu’il en faut 5 à chaque service. Un bénévole qui se décommande la veille, et personne n’était prévenu à temps.',
    ],
    solutionTitle: 'Ce qu’on a construit',
    solution: [
      'Deux logiciels sur-mesure, taillés pour leur fonctionnement réel, pas un SaaS générique où l’on rentre au chausse-pied.',
      'Une plateforme de réservation : les demandes du site et du téléphone tombent au même endroit, en temps réel. 30 couverts, et ça bloque tout seul quand c’est complet. Blocage des soirs, week-ends et vacances en deux clics. Confirmation automatique au client par mail. Et derrière, les statistiques, réservations par jour, tables, clients fidèles, allergies, de quoi croiser avec la caisse et décider juste. Un formulaire s’intègre même à un site existant ou à une fiche Google.',
      'Simple Team, pour le planning des bénévoles : chacun s’inscrit depuis son téléphone en un clic, et tout le monde voit le planning en temps réel. Un bénévole se désinscrit ? Une alerte part à toute l’équipe avec le lien pour reprendre le créneau, le service est sauvé. L’administrateur garde la main pour équilibrer les présences.',
      'Et surtout : deux semaines de formation sur place, avec l’équipe et les bénévoles. Parce qu’un outil, ça ne se livre pas, ça s’adopte.',
    ],
    resultsTitle: 'Ce qui a changé',
    results: [
      'La demi-heure de saisie du soir a disparu, et avec elle les erreurs de copier-coller. Tout est en temps réel, consultable depuis le téléphone.',
      'Aujourd’hui, plus de la moitié des clients réservent en ligne, l’outil tourne 24h/24, même le dimanche soir pour le lendemain midi. Fini les clients perdus faute d’avoir décroché entre 10h et 15h.',
      'Côté équipe, les 35 bénévoles ont pris l’outil en main en une quinzaine de jours. Le chef voit les réservations en direct et ajuste ses préparations, moins de gaspillage, donc moins de coûts.',
    ],
    /* 8 novembre 2026 : verbatim noté du podcast (aMIjJbzuhDc), à vérifier sur
       la vidéo. L'ancienne citation n'était dans aucune source. Rôle retiré
       tant qu'il n'est pas tranché (General Manager / Vice-présidente). */
    quote:
      'C’est indispensable maintenant. Si on devait faire toutes les réservations à la main, on perdrait un temps fou.',
    quoteAuthor: 'Catherine F.',
    quoteRole: 'Chromosome Saint-Étienne',
    metaDescription:
      'Deux logiciels sur-mesure, réservations et planning des bénévoles, pour un restaurant inclusif à Saint-Étienne. +50 % de réservations en ligne.',
  },
  {
    /* 13/12/2026 : le cas revient sur /case-studies, à la demande de Nathan.
       Réécrit depuis le témoignage écrit de Kis Zoltán (e-mail du 28/10/2026,
       ~/Business/Clients/Vendeglatas-Management/temoignage-ecrit-zoltan-kis-2026-10-28.md).
       Chaque fait vient de ce texte ; les citations reprennent les traductions
       déjà publiées dans la bande des citations de l'accueil. Le slug garde
       son ancien nom, pour les liens déjà indexés. */
    slug: 'conseil-b2b-budapest',
    sector: 'Cabinet de conseil',
    location: 'Budapest',
    title: 'Vendéglátás Menedzsment',
    subtitle:
      'Kis Zoltán conseille et audite des établissements à Budapest. Ses audits passaient par des mois de tableurs Excel. Sa méthode tient aujourd’hui dans un seul système, construit sur sa façon de travailler.',
    videoId: 'VCqXWRz68_4',
    videoStart: 27,
    photo: {
      src: '/realisations/zoltan-budapest.webp',
      alt: 'Nathan Goutagny serre la main de Kis Zoltán, à Budapest',
      caption: 'Avec Kis Zoltán, à Budapest.',
    },
    metrics: [
      { value: '280', label: 'indicateurs évalués pour chaque établissement' },
      { value: '700+', label: 'points d’audit, croisés avec ces indicateurs' },
      { value: '1', label: 'plateforme pour tous ses clients, une base séparée par établissement' },
    ],
    problemTitle: 'Là où partait son temps',
    problem: [
      'Kis Zoltán a fondé Vendéglátás Menedzsment en 2014, un cabinet de conseil et d’audit à Budapest. Il est aussi formateur et directeur d’établissement.',
      'Ses audits suivent une logique qu’il a construite au fil des années. Mais pour chaque client, l’analyse passait par des tableurs Excel complexes, et un rapport d’audit détaillé demandait des mois de travail.',
      'En relançant son activité de conseil, il voulait un vrai système derrière ses audits, plutôt que de nouveaux tableurs.',
    ],
    solutionTitle: 'Ce qu’on a construit',
    solution: [
      'Tout a commencé par une conversation : comment il travaillait, quels tableurs il utilisait, la logique de sa grille d’audit. Le système est construit sur cette logique, pas sur un modèle standard.',
      'Une seule plateforme pour tous ses clients, avec une base séparée par établissement. Le système évalue environ 280 indicateurs et plus de 700 points d’audit, et croise les deux pour poser un diagnostic détaillé.',
      'Le rapport se prépare à partir de ces données, avec une IA qui rédige un premier jet des commentaires. Zoltán le relit, puis le reprend avec chaque client.',
    ],
    resultsTitle: 'Ce qui a changé',
    results: [
      'Les données d’audit de tous ses clients sont au même endroit. Quelques clics suffisent pour retrouver une information, sans rouvrir un tableur.',
      'Il peut montrer tout de suite à un client où en est son établissement, domaine par domaine.',
      'Ce qu’il retient lui-même : une analyse qui lui prenait un temps considérable est devenue plus rapide et plus claire.',
    ],
    quote: 'Il n’a pas seulement construit ce que je lui avais demandé, il est allé au-delà de mes attentes.',
    quoteMore: [
      'Nathan a écouté très attentivement, et j’ai senti qu’il comprenait vraiment ce que je décrivais.',
      'Je n’ai plus à fouiller dans des fichiers Excel interminables.',
      'C’est un développeur très compétent, créatif et fiable, et c’est un vrai plaisir de travailler avec lui.',
    ],
    quoteAuthor: 'Kis Zoltán',
    quoteRole: 'Vendéglátás Menedzsment, Budapest',
    metaDescription:
      'Kis Zoltán, Vendéglátás Menedzsment à Budapest : ses audits sur 280 indicateurs et plus de 700 points de contrôle, dans un seul système construit sur sa méthode.',
  },
  /* LES PAGES PAR RÉALISATION (02/12/2026, plan validé par Nathan : « oui »).
     Chartreux et IUT nommés, faits tirés de ce qui est déjà publié (vidéo de
     Nathan, témoignage IUT accordé sans nom). Les deux cas anonymes sont réels
     et en production depuis novembre 2026 : aucun nom, aucun écran ni donnée du
     client, illustration = démo à données fictives, aucun chiffre de résultat
     (rien de mesuré à ce jour). */
  {
    slug: "institut-des-chartreux",
    sector: "Groupe scolaire privé",
    location: "Lyon",
    title: "Institut des Chartreux",
    subtitle: "Neuf établissements comptaient les heures de leurs équipes dans neuf tableurs. Un logiciel sur mesure les a remplacés en 63 jours, et rend 40 h par mois à l’équipe.",
    videoId: "pfkWU9IDeGE",
    videoStart: 34,
    videoTitle: "Le comptage des heures des Chartreux, de neuf tableurs à un logiciel sur mesure",
    photo: { src: "/realisations/chartreux-terrasse.webp", alt: "Nathan Goutagny sur la terrasse des Chartreux, à Lyon, avec Fourvière en arrière-plan", caption: "Sur la terrasse des Chartreux, à Lyon." },
    metrics: [
      { value: "40 h", label: "par mois rendues à l’équipe" },
      { value: "9", label: "établissements équipés, de la maternelle au supérieur" },
      { value: "9 tableurs", label: "remplacés par un seul outil" },
      { value: "63 jours", label: "de développement et de mise en production" },
    ],
    problemTitle: "Là où les heures se perdaient",
    problem: [
      "L’Institut des Chartreux, à Lyon, regroupe neuf établissements, de la maternelle au supérieur : 4 700 élèves, 300 enseignants et 300 salariés. Dans chaque établissement, des équipes de restauration dont il faut compter les heures pour la paie.",
      "Ces heures vivaient dans neuf tableurs, un par établissement. Entre le badge et la fiche de paie, il y avait quinze étapes, et six personnes y passaient du temps chaque mois. Quand deux chiffres ne collaient pas, rien ne permettait de dire lequel était juste, et la paie prenait du retard.",
    ],
    solutionTitle: "Ce qu’on a construit",
    solution: [
      "Un logiciel de gestion des heures construit sur leur façon de travailler. Dans chaque établissement, une tablette sert de borne : chacun pointe avec son code, une photo est prise à chaque passage, et la borne continue de fonctionner quand le réseau tombe.",
      "Côté direction : le planning de la semaine, les journées coupées en deux services, le compteur de congés, une alerte quand une semaine dépasse 48 heures, et l’export des heures par période de paie, prêt pour le comptable.",
      "Deux passages sur place pour installer les tablettes et former les équipes, jusqu’à ce qu’elles s’en servent seules.",
    ],
    resultsTitle: "Ce qui a changé",
    results: [
      "Un seul outil à la place des neuf tableurs, utilisé chaque jour depuis la rentrée de septembre 2026.",
      "Chaque heure a sa trace : un pointage, un horaire, une photo. La direction, les équipes et le comptable voient les mêmes heures.",
      "40 heures par mois rendues à l’équipe, qui les passe ailleurs que dans les tableurs.",
    ],
    metaDescription: "Institut des Chartreux, Lyon : neuf tableurs d’heures remplacés par un logiciel sur mesure en 63 jours. 40 h par mois rendues à l’équipe.",
  },
  {
    slug: "iut-saint-etienne",
    sector: "Enseignement supérieur",
    location: "Saint-Étienne",
    title: "IUT de Saint-Étienne",
    metaTitle: "CRM de l’IUT de Saint-Étienne : étude de cas | NateSystem",
    subtitle: "Un CRM construit sur le cahier des charges du département Techniques de commercialisation, pour que les étudiants apprennent à prospecter sur un vrai outil.",
    localVideo: { src: "/realisations/iut-temoignage.mp4", poster: "/realisations/iut-temoignage-poster.jpg" },
    videoTitle: "Témoignage de l’IUT de Saint-Étienne sur le CRM du département TC",
    metrics: [],
    problemTitle: "Ce que le département voulait",
    problem: [
      "Le département Techniques de commercialisation de l’IUT de Saint-Étienne forme de futurs commerciaux. Il voulait deux choses : que les étudiants comprennent ce qu’est un CRM et pourquoi il compte, et qu’ils s’en servent vraiment quand ils prospectent, en cours comme en évaluation.",
      "L’outil devait donc être simple à prendre en main pour un étudiant, et assez complet pour ressembler au travail d’un vrai commercial.",
    ],
    solutionTitle: "Ce qu’on a construit",
    solution: [
      "Un CRM en ligne, construit à partir du cahier des charges listé avec l’équipe pédagogique.",
      "En route, des fonctions ajoutées pour chacun de ceux qui s’en servent : l’étudiant qui prospecte, le commercial, et l’enseignant, qui suit le travail comme le ferait un directeur commercial.",
      "Les e-mails de prospection personnalisés partent directement du CRM.",
    ],
    resultsTitle: "Ce qu’ils en disent",
    results: [
      "Le département a son propre CRM, construit pour ses cours et ses évaluations. Le témoignage ci-dessus vient de l’IUT, et il parle du travail fait pour lui.",
    ],
    quote: "Ce que je peux dire au niveau de Nathan, c’est qu’effectivement il est hyper sérieux, hyper réactif et force de proposition, et vous pouvez faire appel à lui en toute confiance.",
    quoteAuthor: "Interlocuteur IUT de Saint-Étienne",
    quoteRole: "Département Techniques de commercialisation",
    quoteUnnamed: true,
    metaDescription: "Un CRM sur mesure pour le département Techniques de commercialisation de l’IUT de Saint-Étienne : les étudiants prospectent sur un vrai outil.",
  },
  {
    slug: "yacht-management-company-tivat",
    sector: "Charter et gestion de yachts",
    location: "Tivat",
    title: "Une société de yachting à Tivat",
    metaTitle: "Logiciel de yachting à Tivat : étude de cas | NateSystem",
    anonymous: true,
    subtitle: "Une société de charter et de gestion de yachts basée à Tivat : un nouveau site, et un logiciel qui suit chaque bateau, de son entrée en gestion au rapport mensuel pour le propriétaire.",
    mock: { kind: "browser", src: "/showcase/yachting-fr.jpg", alt: "Yachts : prochain embarquement, avitaillement et brief d’équipage, démo", caption: "Démo · données fictives", host: "app.demeures-cimes.demo", ratio: "1440 / 820" },
    metrics: [],
    problemTitle: "Le point de départ",
    problem: [
      "Une société de charter et de gestion de yachts, installée à Tivat, au Monténégro. Gérer un yacht pour son propriétaire, c’est suivre beaucoup de choses à la fois : l’entrée du bateau en gestion, les documents de douane, l’équipage, l’entretien, les dépenses, et un compte rendu à envoyer chaque mois.",
      "Tout passait par des fichiers Excel et des messages. La direction voulait voir où en était chaque bateau, en temps réel, sans avoir à le demander.",
    ],
    solutionTitle: "Ce qu’on a construit",
    solution: [
      "Un nouveau site, en plusieurs langues, dont les demandes arrivent directement dans le logiciel.",
      "Un logiciel de gestion où chaque bateau a sa page. L’entrée en gestion suit des étapes claires : l’évaluation, l’accord du propriétaire et celui de la direction, l’accès de l’équipage, puis les documents de douane avec leur statut.",
      "Sur le téléphone du capitaine, les contrôles du bateau, avec photos quand quelque chose ne va pas. Au bureau, les tâches d’entretien, le calendrier partagé de l’équipe, et un espace client qui montre ce qui est payé et ce qui reste à payer.",
      "Chaque mois, un rapport par yacht se prépare à partir de ce que l’équipe a déjà saisi : travaux faits, état du bateau, photos, recommandations. Il reste un brouillon tant que la direction ne décide pas de l’envoyer au propriétaire.",
    ],
    resultsTitle: "Où on en est",
    results: [
      "Le site est en ligne, et le logiciel est en production depuis novembre 2026.",
      "On avance mois par mois, sur des objectifs fixés par écrit au début de chaque mois.",
    ],
    metaDescription: "Une société de charter et de gestion de yachts à Tivat : nouveau site et logiciel sur mesure, de l’entrée d’un yacht en gestion au rapport mensuel.",
  },
  {
    slug: "concierge-company-switzerland",
    sector: "Conciergerie et entretien de propriétés",
    location: "Suisse",
    title: "Une conciergerie en Suisse",
    metaTitle: "Logiciel de conciergerie, Suisse : étude de cas | NateSystem",
    anonymous: true,
    subtitle: "Une conciergerie familiale qui entretient chalets et immeubles dans une station de montagne : un logiciel pour le bureau, une appli pour l’équipe, de la tournée de neige à la facture.",
    mock: { kind: "browser", src: "/showcase/concierge-fr.jpg", alt: "Conciergerie : les demandes à traiter, démo", caption: "Démo · données fictives", host: "app.demeures-cimes.demo", ratio: "1440 / 820" },
    metrics: [],
    problemTitle: "Le point de départ",
    problem: [
      "Une entreprise familiale de conciergerie et d’entretien de propriétés, dans une station de montagne en Suisse : chalets, immeubles, espaces verts, déneigement. Une petite équipe sur le terrain, et le fondateur au bureau.",
      "Les tâches, le planning, les clés et les factures se suivaient dans des fichiers séparés. Le fondateur voulait un outil fait pour son métier, et ne plus s’occuper lui-même de l’informatique.",
    ],
    solutionTitle: "Ce qu’on a construit",
    solution: [
      "Un logiciel pour le bureau. Chaque immeuble et chaque propriété a son adresse et son payeur, les tâches qui reviennent ont leur rythme, et le planning se génère deux semaines à l’avance.",
      "La facturation suisse, à sa façon : ses numéros de facture, la QR-facture, l’arrondi aux 5 centimes. En fin de mois, tout ce qui sort du forfait se prépare en facture, sans risque de facturer deux fois.",
      "Une appli sur le téléphone de chaque collaborateur : la journée, l’arrivée sur place, les photos, les passages de déneigement. Elle marche sans réseau et se synchronise au retour, et le bureau voit tout dans la minute.",
      "Le reste du quotidien est dans le même outil : la tournée de neige lancée en un clic, l’historique des clés, les demandes de congés, un compte rendu de visite par lieu.",
    ],
    resultsTitle: "Où on en est",
    results: [
      "En production depuis novembre 2026. Le fondateur s’en sert depuis le bureau comme depuis son téléphone, et il a lancé la première tournée de neige de la saison depuis l’appli.",
      "Le code et les données lui appartiennent : c’est écrit dans le contrat.",
    ],
    metaDescription: "Une conciergerie familiale en Suisse : logiciel de bureau et appli terrain sur mesure, du planning et de la tournée de neige à la QR-facture.",
  },
]


/**
 * LA VERSION ANGLAISE.
 *
 * Traduction, pas réécriture : chaque chiffre est celui du cas français, et
 * `project_case_study` fixe ce qui est publiable. Catherine F. est le témoin
 * confirmé de Chromosome. Le cabinet de Budapest N'EST PLUS ANONYME depuis le
 * 3 octobre 2026 : Nathan a vu Kis Zoltán ce jour-là et l'accord est donné.
 */
const caseStudiesEn: CaseStudy[] = [
  {
    slug: 'chromosome',
    sector: 'Inclusive restaurant & charity',
    location: 'Saint-Étienne',
    title: 'Chromosome',
    subtitle:
      'Two pieces of custom software for a restaurant run by team members with disabilities, and management that finally runs calmly.',
    videoId: 'aMIjJbzuhDc',
    metrics: [
      { value: '+50 %', label: 'of bookings now come through the website' },
      { value: '−30 min/day', label: 'no more copying bookings across, every evening' },
      { value: '~15 days', label: 'for the 35 volunteers to take the tool in hand' },
      { value: 'Real time', label: 'bookings & rota, no more spreadsheets or paper' },
    ],
    problemTitle: 'Where Chromosome was losing time',
    problem: [
      'Chromosome is an inclusive restaurant in Saint-Étienne: a charity that employs young people with disabilities as team members, supported by around thirty volunteers and a head chef. A fine piece of human machinery, but behind the dining room two administrative jobs were eating an enormous amount of time.',
      'Bookings first. Every evening the vice-president collected the requests from the website and retyped them by hand into a shared spreadsheet. Half an hour a day, and a chance of error at every copy and paste: a booking in the wrong week, a guest counted twice.',
      'Then the volunteer rota. All on paper. You had to go to the restaurant to find out who was coming, and when. The result: days with 7 volunteers and days with 3, when every service needs 5. A volunteer cancelling the night before, and nobody told in time.',
    ],
    solutionTitle: 'What we built',
    solution: [
      'Two pieces of custom software, cut to how they actually work, not a generic SaaS they would have had to squeeze themselves into.',
      'A booking platform: requests from the website and the phone land in the same place, in real time. 30 covers, and it closes itself when the room is full. Evenings, weekends and holidays blocked in two clicks. Automatic confirmation by email to the guest. And behind it, the statistics: bookings by day, tables, regulars, allergies, enough to cross with the till and decide well. A form can even be embedded in an existing site or a Google listing.',
      'Simple Team, for the volunteer rota: everyone signs up from their phone in one tap, and the whole team sees the rota in real time. A volunteer drops out? An alert goes to the whole team with the link to take the slot, and the service is saved. The administrator keeps control to balance who is on.',
      'And above all: two weeks of training on site, with the team and the volunteers. Because a tool is not delivered, it is adopted.',
    ],
    resultsTitle: 'What changed',
    results: [
      'The half hour of evening data entry is gone, and with it the copy-and-paste errors. Everything is live, and readable from a phone.',
      'Today more than half of guests book online. The tool runs around the clock, including Sunday evening for Monday lunch. No more guests lost because nobody could pick up the phone between 10am and 3pm.',
      'On the team side, the 35 volunteers took the tool in hand in about a fortnight. The chef sees bookings live and adjusts his preparation, so less waste and lower costs.',
    ],
    quote:
      'It’s indispensable now. If we had to take every booking by hand, we’d lose a huge amount of time. (Translated from French.)',
    quoteAuthor: 'Catherine F.',
    quoteRole: 'Chromosome Saint-Étienne',
    metaDescription:
      'Two pieces of custom software, bookings and volunteer rota, for an inclusive restaurant in Saint-Étienne. +50 % of bookings now made online.',
  },
  {
    /* 13/12/2026 : rewritten from Kis Zoltán's written testimonial (e-mail of
       28/10/2026). The quotes are his own words, in the English he wrote. */
    slug: 'conseil-b2b-budapest',
    sector: 'Consulting firm',
    location: 'Budapest',
    title: 'Vendéglátás Menedzsment',
    subtitle:
      'Kis Zoltán advises and audits businesses in Budapest. His audits used to take months of Excel spreadsheets. Today his method lives in a single system, built on the way he works.',
    videoId: 'VCqXWRz68_4',
    videoStart: 27,
    photo: {
      src: '/realisations/zoltan-budapest.webp',
      alt: 'Nathan Goutagny shaking hands with Kis Zoltán, in Budapest',
      caption: 'With Kis Zoltán, in Budapest.',
    },
    metrics: [
      { value: '280', label: 'indicators evaluated for each business' },
      { value: '700+', label: 'audit points, combined with those indicators' },
      { value: '1', label: 'platform for all his clients, with a separate database for each business' },
    ],
    problemTitle: 'Where his time went',
    problem: [
      'Kis Zoltán founded Vendéglátás Menedzsment in 2014, a consulting and auditing firm in Budapest. He is also a trainer and the head of a school.',
      'His audits follow a logic he built over the years. But for each client, the analysis went through complex Excel spreadsheets, and a detailed audit report took months of work.',
      'When he relaunched his consulting work, he wanted a real system behind his audits, not more spreadsheets.',
    ],
    solutionTitle: 'What we built',
    solution: [
      'It started with a conversation: how he worked, which spreadsheets he relied on, the logic behind his audit grid. The system is built on that logic, not on a standard template.',
      'A single platform for all his clients, with a separate database for each business. The system evaluates around 280 indicators and more than 700 audit points, and combines the two into a detailed diagnosis.',
      'The report is prepared from that data, with AI drafting a first version of the comments. Zoltán reads it, then goes through it with each client.',
    ],
    resultsTitle: 'What changed',
    results: [
      'Every client’s audit data is in one place. A couple of clicks bring up what he needs, without reopening a spreadsheet.',
      'He can show a client straight away how their business is doing, area by area.',
      'What he says himself: an analysis that used to take a great deal of time is now faster and clearer.',
    ],
    quote: 'He didn’t just build what I had asked for, he actually went beyond my expectations.',
    quoteMore: [
      'Nathan listened very carefully, and I could tell he genuinely understood what I was describing.',
      'I no longer have to dig through endless Excel spreadsheets.',
      'He is a highly skilled, creative, and reliable developer, and an absolute pleasure to work with.',
    ],
    quoteAuthor: 'Kis Zoltán',
    quoteRole: 'Vendéglátás Menedzsment, Budapest',
    metaDescription:
      'Kis Zoltán, Vendéglátás Menedzsment in Budapest: his audits across 280 indicators and 700+ audit points, in one system built on his method.',
  },
  {
    slug: "institut-des-chartreux",
    sector: "Private school group",
    location: "Lyon",
    title: "Institut des Chartreux",
    subtitle: "Nine schools counted their staff hours in nine spreadsheets. Custom software replaced them in 63 days, and gives the team 40 hours a month back.",
    videoId: "pfkWU9IDeGE",
    videoStart: 34,
    videoTitle: "Time tracking at Les Chartreux, from nine spreadsheets to custom software",
    photo: { src: "/realisations/chartreux-terrasse.webp", alt: "Nathan Goutagny on the Les Chartreux terrace in Lyon, with Fourvière behind", caption: "On the Les Chartreux terrace, in Lyon." },
    metrics: [
      { value: "40 h", label: "a month given back to the team" },
      { value: "9", label: "schools equipped, from nursery to higher education" },
      { value: "9 spreadsheets", label: "replaced by one tool" },
      { value: "63 days", label: "of development and go-live" },
    ],
    problemTitle: "Where the hours were going",
    problem: [
      "Institut des Chartreux, in Lyon, runs nine schools, from nursery to higher education: 4,700 students, 300 teachers and 300 staff. Each school has catering teams whose hours have to be counted for payroll.",
      "Those hours lived in nine spreadsheets, one per school. Between the badge and the payslip there were fifteen steps, and six people spent time on them every month. When two figures disagreed, nothing showed which one was right, and payroll ran late.",
    ],
    solutionTitle: "What we built",
    solution: [
      "Time-tracking software built around the way they already work. In each school a tablet is the time clock: everyone clocks in with their code, a photo is taken each time, and the clock keeps working when the network drops.",
      "For management: the weekly rota, split shifts, the leave counter, an alert when a week goes over 48 hours, and an export of hours per pay period, ready for the accountant.",
      "Two visits on site to set up the tablets and train the teams until they used it on their own.",
    ],
    resultsTitle: "What changed",
    results: [
      "One tool instead of nine spreadsheets, used every day since the school year started in September 2026.",
      "Every hour has a record: a clock-in, a time, a photo. Management, the teams and the accountant all see the same hours.",
      "40 hours a month given back to the team, spent somewhere other than in spreadsheets.",
    ],
    metaDescription: "Institut des Chartreux, Lyon: nine time-tracking spreadsheets replaced by custom software in 63 days. 40 hours a month given back to the team.",
  },
  {
    slug: "iut-saint-etienne",
    sector: "Higher education",
    location: "Saint-Étienne",
    title: "IUT de Saint-Étienne",
    metaTitle: "IUT de Saint-Étienne CRM: Case Study | NateSystem",
    subtitle: "A CRM built on the Sales & Marketing department’s own specification, so students learn to prospect with a real tool.",
    localVideo: { src: "/realisations/iut-temoignage.mp4", poster: "/realisations/iut-temoignage-poster.jpg" },
    videoTitle: "IUT de Saint-Étienne testimonial on the Sales & Marketing department CRM",
    metrics: [],
    problemTitle: "What the department wanted",
    problem: [
      "The Sales & Marketing department (Techniques de commercialisation) of IUT de Saint-Étienne trains future salespeople. It wanted two things: students who understand what a CRM is and why it matters, and who actually use one when they prospect, in class and in assessments.",
      "So the tool had to be easy for a student to pick up, and complete enough to feel like a real salesperson’s work.",
    ],
    solutionTitle: "What we built",
    solution: [
      "A web-based CRM, built from the specification drawn up with the teaching team.",
      "Along the way, features added for each person who uses it: the student prospecting, the salesperson, and the teacher, who follows the work the way a sales director would.",
      "Personalised prospecting emails go out straight from the CRM.",
    ],
    resultsTitle: "What they say",
    results: [
      "The department has its own CRM, built for its classes and assessments. The testimonial above comes from the IUT, and it is about the work done for them.",
    ],
    quote: "What I can say about Nathan is that he is extremely serious, extremely responsive and full of ideas, and you can call on him with complete confidence.",
    quoteAuthor: "Contact at IUT de Saint-Étienne",
    quoteRole: "Sales & Marketing department",
    quoteUnnamed: true,
    metaDescription: "A custom CRM for the Sales & Marketing department of IUT de Saint-Étienne, so students prospect with a real tool. A NateSystem case study.",
  },
  {
    slug: "yacht-management-company-tivat",
    sector: "Yacht charter & management",
    location: "Tivat",
    title: "A yachting company in Tivat",
    metaTitle: "Yacht Management Software in Tivat: Case Study | NateSystem",
    anonymous: true,
    subtitle: "A yacht charter and management company based in Tivat: a new website, and software that follows every yacht, from the day it comes into management to the owner’s monthly report.",
    mock: { kind: "browser", src: "/showcase/yachting-en.jpg", alt: "Yachts: next boarding, provisioning and crew brief, demo", caption: "Demo · sample data", host: "app.demeures-cimes.demo", ratio: "1440 / 820" },
    metrics: [],
    problemTitle: "Where they started",
    problem: [
      "A yacht charter and management company in Tivat, Montenegro. Managing a yacht for its owner means tracking a lot at once: bringing the boat into management, customs documents, crew, maintenance, expenses, and a report to send every month.",
      "All of it ran through Excel files and messages. Management wanted to see where each yacht stood, in real time, without having to ask.",
    ],
    solutionTitle: "What we built",
    solution: [
      "A new multilingual website whose enquiries land straight in the software.",
      "Management software where every yacht has its own page. Bringing a yacht into management follows clear steps: the assessment, the owner’s approval and management’s approval, crew access, then customs documents with their status.",
      "On the captain’s phone, yacht checks, with photos when something is wrong. In the office, maintenance tasks, the team’s shared calendar, and a client space that shows what is paid and what is still due.",
      "Every month, a report per yacht is prepared from what the team has already entered: work done, condition, photos, recommendations. It stays a draft until management decides to send it to the owner.",
    ],
    resultsTitle: "Where it stands",
    results: [
      "The website is live, and the software has been in production since November 2026.",
      "We move forward month by month, on goals agreed in writing at the start of each month.",
    ],
    metaDescription: "A yacht charter and management company in Tivat: a new website and custom software, from onboarding a yacht to the owner’s monthly report.",
  },
  {
    slug: "concierge-company-switzerland",
    sector: "Concierge & property care",
    location: "Switzerland",
    title: "A concierge company in Switzerland",
    metaTitle: "Concierge Software in Switzerland: Case Study | NateSystem",
    anonymous: true,
    subtitle: "A family concierge business that looks after chalets and apartment buildings in a mountain resort: software for the office, an app for the team, from the snow round to the invoice.",
    mock: { kind: "browser", src: "/showcase/concierge-en.jpg", alt: "Concierge: the requests to handle, demo", caption: "Demo · sample data", host: "app.demeures-cimes.demo", ratio: "1440 / 820" },
    metrics: [],
    problemTitle: "Where they started",
    problem: [
      "A family concierge and property care business in a Swiss mountain resort: chalets, apartment buildings, gardens, snow clearing. A small team in the field, and the founder in the office.",
      "Tasks, schedules, keys and invoices were tracked in separate files. The founder wanted a tool made for his trade, and to stop handling the IT himself.",
    ],
    solutionTitle: "What we built",
    solution: [
      "Software for the office. Every building and property has its address and its payer, recurring tasks have their rhythm, and the schedule is generated two weeks ahead.",
      "Swiss invoicing, his way: his invoice numbers, the QR-bill, rounding to 5 centimes. At the end of the month, everything outside the flat fee is prepared as an invoice, with no risk of billing twice.",
      "An app on every team member’s phone: the day’s work, arrival on site, photos, snow-clearing passes. It works without a network and syncs when it is back, and the office sees everything within a minute.",
      "The rest of the day-to-day lives in the same tool: the snow round launched in one click, the history of who holds which key, leave requests, a visit report per site.",
    ],
    resultsTitle: "Where it stands",
    results: [
      "In production since November 2026. The founder uses it from the office and from his phone, and launched the season’s first snow round from the app.",
      "The code and the data belong to him: it is written in the contract.",
    ],
    metaDescription: "A family concierge business in Switzerland: custom office software and a field app, from schedules and snow rounds to the Swiss QR-bill.",
  },
]

/** LA VERSION HONGROISE. Mêmes chiffres, même témoin, mêmes limites. */
const caseStudiesHu: CaseStudy[] = [
  {
    slug: 'chromosome',
    sector: 'Inkluzív étterem és egyesület',
    location: 'Saint-Étienne',
    title: 'Chromosome',
    subtitle:
      'Két egyedi szoftver egy étteremnek, amelyet fogyatékossággal élő csapattagok visznek, és egy végre nyugodt működés.',
    videoId: 'aMIjJbzuhDc',
    metrics: [
      { value: '+50%', label: 'a foglalásoké ma már a weboldalon érkezik' },
      { value: '−30 perc/nap', label: 'vége a foglalások esti átmásolásának' },
      { value: '~15 nap', label: 'ennyi kellett a 35 önkéntesnek az eszköz megtanulásához' },
      { value: 'Valós idő', label: 'foglalás és beosztás, se táblázat, se papír' },
    ],
    problemTitle: 'Hol veszített időt a Chromosome',
    problem: [
      'A Chromosome egy inkluzív étterem Saint-Étienne-ben: egyesület, amely fogyatékossággal élő fiatalokat foglalkoztat csapattagként, mintegy harminc önkéntes és egy séf támogatásával. Szép emberi gépezet, de az étterem mögött két adminisztratív munka rengeteg időt vitt el.',
      'Először a foglalások. A weboldalról érkező kéréseket az alelnök minden este kézzel másolta át egy megosztott táblázatba. Napi fél óra, és minden másolásnál hibalehetőség: egy foglalás rossz hétre, egy vendég kétszer számolva.',
      'Aztán az önkéntesek beosztása. Minden papíron. El kellett menni az étterembe ahhoz, hogy kiderüljön, ki és mikor jön. Az eredmény: 7 önkéntessel teli napok és 3 fővel működő napok, miközben szolgálatonként 5 kell. Egy önkéntes előző este lemond, és senki nem tudja meg időben.',
    ],
    solutionTitle: 'Amit megépítettünk',
    solution: [
      'Két egyedi szoftver, a valódi működésükre szabva, nem egy általános SaaS, amelybe be kellett volna préselniük magukat.',
      'Egy foglalási platform: a weboldalról és a telefonon érkező kérések ugyanoda futnak be, valós időben. 30 teríték, és magától zár, amikor megtelt. Esték, hétvégék és ünnepnapok két kattintással lezárva. Automatikus visszaigazolás e-mailben a vendégnek. Mögötte pedig a statisztikák: foglalások naponként, asztalok, törzsvendégek, allergiák, elég ahhoz, hogy a kasszával összevetve jól döntsenek. Egy űrlap akár meglévő oldalba vagy Google-adatlapba is beilleszthető.',
      'A Simple Team az önkéntesek beosztásához: mindenki egy érintéssel jelentkezik a telefonjáról, és az egész csapat valós időben látja a beosztást. Lemond egy önkéntes? Riasztás megy az egész csapatnak a linkkel, amellyel átvehető a műszak, és a szolgálat meg van mentve. Az egyensúlyozás joga az adminisztrátoré marad.',
      'És mindenekelőtt: két hét helyszíni képzés a csapattal és az önkéntesekkel. Mert egy eszközt nem átadni kell, hanem használatba venni.',
    ],
    resultsTitle: 'Mi változott',
    results: [
      'Az esti fél óra adatbevitel eltűnt, és vele a másolási hibák. Minden valós időben van, és telefonról is olvasható.',
      'Ma a vendégek több mint fele online foglal. Az eszköz éjjel-nappal fut, vasárnap este is a hétfői ebédre. Nincs több elvesztett vendég azért, mert 10 és 15 óra között nem tudták felvenni a telefont.',
      'A csapat oldalán a 35 önkéntes nagyjából két hét alatt vette kézbe az eszközt. A séf élőben látja a foglalásokat, és ehhez igazítja az előkészületeket, így kevesebb a kidobott étel és alacsonyabbak a költségek.',
    ],
    quote:
      'Ma már nélkülözhetetlen. Ha minden foglalást kézzel kellene intézni, rengeteg időt veszítenénk. (Franciából fordítva.)',
    quoteAuthor: 'Catherine F.',
    quoteRole: 'Chromosome Saint-Étienne',
    metaDescription:
      'Chromosome esettanulmány (Saint-Étienne): két egyedi szoftver, foglalás és önkéntes-beosztás egy inkluzív étteremnek.',
  },
  {
    /* 13/12/2026 : Kis Zoltán írásos ajánlásából (2026.10.28-i e-mail) újraírva. */
    slug: 'conseil-b2b-budapest',
    sector: 'Tanácsadó cég',
    location: 'Budapest',
    title: 'Vendéglátás Menedzsment',
    subtitle:
      'Kis Zoltán vállalkozásoknak ad tanácsot és végez auditot Budapesten. Az auditjai korábban hónapokig tartó Excel-munkát jelentettek. Ma a módszere egyetlen rendszerben él, amely az ő munkamódjára épül.',
    videoId: 'VCqXWRz68_4',
    videoStart: 27,
    photo: {
      src: '/realisations/zoltan-budapest.webp',
      alt: 'Nathan Goutagny kezet fog Kis Zoltánnal, Budapesten',
      caption: 'Kis Zoltánnal, Budapesten.',
    },
    metrics: [
      { value: '280', label: 'mutató értékelve minden egységnél' },
      { value: '700+', label: 'auditpont, ezekkel a mutatókkal összevetve' },
      { value: '1', label: 'platform az összes ügyfelének, egységenként külön adatbázissal' },
    ],
    problemTitle: 'Hová ment el az ideje',
    problem: [
      'Kis Zoltán 2014-ben alapította a Vendéglátás Menedzsmentet, egy budapesti tanácsadó és auditáló céget. Emellett oktató és intézményvezető.',
      'Az auditjai egy évek alatt felépített logikát követnek. Ügyfelenként azonban az elemzés bonyolult Excel-táblázatokon ment keresztül, és egy részletes auditjelentés hónapokig tartott.',
      'Amikor újraindította a tanácsadói munkáját, valódi rendszert akart az auditjai mögé, nem újabb táblázatokat.',
    ],
    solutionTitle: 'Amit megépítettünk',
    solution: [
      'Egy beszélgetéssel kezdődött: hogyan dolgozott, milyen táblázatokat használt, mi az auditrendszere mögötti logika. A rendszer erre a logikára épül, nem egy általános sablonra.',
      'Egyetlen platform az összes ügyfelének, egységenként külön adatbázissal. A rendszer nagyjából 280 mutatót és több mint 700 auditpontot értékel, és a kettőt részletes diagnózissá kapcsolja össze.',
      'A jelentés ezekből az adatokból készül, egy MI írja meg a megjegyzések első változatát. Zoltán átolvassa, majd minden ügyféllel együtt átnézi.',
    ],
    resultsTitle: 'Mi változott',
    results: [
      'Az összes ügyfél auditadatai egy helyen vannak. Néhány kattintás, és megvan, amire szüksége van, táblázat megnyitása nélkül.',
      'Azonnal meg tudja mutatni egy ügyfélnek, hol tart az egysége, területenként.',
      'Ahogy ő maga mondja: egy elemzés, amely rengeteg időt vett el, gyorsabb és átláthatóbb lett.',
    ],
    quote: 'Nem csak azt építette meg, amit kértem, hanem felül is múlta a várakozásaimat.',
    quoteMore: [
      'Nathan nagyon figyelmesen meghallgatott, és éreztem, hogy valóban érti, amit elmondok.',
      'Már nem kell végtelen Excel-táblázatokban keresgélnem.',
      'Rendkívül képzett, kreatív és megbízható fejlesztő, és igazi öröm vele dolgozni.',
    ],
    quoteAuthor: 'Kis Zoltán',
    quoteRole: 'Vendéglátás Menedzsment, Budapest',
    metaDescription:
      'Kis Zoltán, Vendéglátás Menedzsment, Budapest: auditok 280 mutatón és több mint 700 auditponton, egyetlen, az ő módszerére épülő rendszerben.',
  },
  {
    slug: "institut-des-chartreux",
    sector: "Magán iskolacsoport",
    location: "Lyon",
    title: "Institut des Chartreux",
    subtitle: "Kilenc intézmény kilenc táblázatban számolta a dolgozók óráit. Egy egyedi szoftver 63 nap alatt váltotta ki őket, és havi 40 órát ad vissza a csapatnak.",
    videoId: "pfkWU9IDeGE",
    videoStart: 34,
    videoTitle: "A Chartreux óranyilvántartása, kilenc táblázattól az egyedi szoftverig",
    photo: { src: "/realisations/chartreux-terrasse.webp", alt: "Nathan Goutagny a lyoni Chartreux teraszán, háttérben a Fourvière-rel", caption: "A Chartreux teraszán, Lyonban." },
    metrics: [
      { value: "40 óra", label: "havonta visszaadva a csapatnak" },
      { value: "9", label: "intézmény, az óvodától a felsőoktatásig" },
      { value: "9 táblázat", label: "helyett egyetlen eszköz" },
      { value: "63 nap", label: "fejlesztés és éles indulás" },
    ],
    problemTitle: "Ahol az órák elvesztek",
    problem: [
      "A lyoni Institut des Chartreux kilenc intézményt fog össze az óvodától a felsőoktatásig: 4700 diák, 300 tanár és 300 alkalmazott. Minden intézményben vannak étkeztetési csapatok, akiknek az óráit a bérszámfejtéshez számolni kell.",
      "Ezek az órák kilenc táblázatban éltek, intézményenként egyben. A beléptetőkártyától a bérpapírig tizenöt lépés vezetett, és hat ember foglalkozott vele minden hónapban. Ha két szám nem egyezett, semmi sem mutatta meg, melyik a helyes, és a bérszámfejtés csúszott.",
    ],
    solutionTitle: "Amit építettünk",
    solution: [
      "Óranyilvántartó szoftver, az ő működésükre szabva. Minden intézményben egy tablet a beléptető: mindenki a saját kódjával jelentkezik be, minden alkalommal fotó készül, és a terminál akkor is működik, ha nincs hálózat.",
      "A vezetésnek: heti beosztás, osztott műszakok, szabadságszámláló, figyelmeztetés, ha egy hét átlépi a 48 órát, és az órák exportja bérszámfejtési időszakonként, a könyvelőnek előkészítve.",
      "Két helyszíni látogatás a tabletek telepítésére és a csapatok betanítására, amíg önállóan nem használták.",
    ],
    resultsTitle: "Ami megváltozott",
    results: [
      "Egyetlen eszköz kilenc táblázat helyett, minden nap használatban a 2026 szeptemberi tanévkezdés óta.",
      "Minden órának nyoma van: egy bejelentkezés, egy időpont, egy fotó. A vezetés, a csapatok és a könyvelő ugyanazokat az órákat látják.",
      "Havi 40 óra visszaadva a csapatnak, amit már nem táblázatokra fordít.",
    ],
    metaDescription: "Institut des Chartreux, Lyon: kilenc óranyilvántartó táblázatot egyedi szoftver váltott ki 63 nap alatt. Havi 40 óra visszaadva a csapatnak.",
  },
  {
    slug: "iut-saint-etienne",
    sector: "Felsőoktatás",
    location: "Saint-Étienne",
    title: "IUT de Saint-Étienne",
    metaTitle: "Az IUT de Saint-Étienne CRM-je: esettanulmány | NateSystem",
    subtitle: "A kereskedelmi tanszék saját követelményeire épített CRM, hogy a hallgatók valódi eszközön tanulják az ügyfélszerzést.",
    localVideo: { src: "/realisations/iut-temoignage.mp4", poster: "/realisations/iut-temoignage-poster.jpg" },
    videoTitle: "A Saint-Étienne-i IUT ajánlása a kereskedelmi tanszék CRM-jéről",
    metrics: [],
    problemTitle: "Amit a tanszék szeretett volna",
    problem: [
      "A Saint-Étienne-i IUT kereskedelmi tanszéke (Techniques de commercialisation) leendő értékesítőket képez. Két dolgot akart: hogy a hallgatók értsék, mi a CRM és miért fontos, és hogy valóban használják is, amikor ügyfeleket keresnek, órán és vizsgán egyaránt.",
      "Az eszköznek tehát egy hallgató számára is könnyen kezelhetőnek kellett lennie, és elég teljesnek ahhoz, hogy valódi értékesítői munkát idézzen.",
    ],
    solutionTitle: "Amit építettünk",
    solution: [
      "Webes CRM, az oktatókkal közösen összeállított követelmények alapján.",
      "Menet közben új funkciók mindenkinek, aki használja: az ügyfeleket kereső hallgatónak, az értékesítőnek és az oktatónak, aki úgy követi a munkát, mint egy kereskedelmi igazgató.",
      "A személyre szabott megkereső e-mailek közvetlenül a CRM-ből mennek ki.",
    ],
    resultsTitle: "Amit mondanak",
    results: [
      "A tanszéknek saját CRM-je van, az óráihoz és a vizsgáihoz építve. A fenti ajánlás az IUT-tól származik, és a nekik végzett munkáról szól.",
    ],
    quote: "Nathanről annyit mondhatok, hogy rendkívül megbízható, rendkívül gyorsan reagál és tele van javaslatokkal, teljes bizalommal fordulhat hozzá.",
    quoteAuthor: "Kapcsolattartó, IUT de Saint-Étienne",
    quoteRole: "Kereskedelmi tanszék",
    quoteUnnamed: true,
    metaDescription: "Egyedi CRM a Saint-Étienne-i IUT kereskedelmi tanszékének: a hallgatók valódi eszközön tanulják az ügyfélszerzést. NateSystem esettanulmány.",
  },
  {
    slug: "yacht-management-company-tivat",
    sector: "Jachtbérlés és -kezelés",
    location: "Tivat",
    title: "Egy tivati jachtcég",
    metaTitle: "Jachtkezelő szoftver Tivatban: esettanulmány | NateSystem",
    anonymous: true,
    subtitle: "Tivati jachtbérlő és -kezelő cég: új weboldal, és egy szoftver, amely minden jachtot követ, a kezelésbe vételtől a tulajdonos havi jelentéséig.",
    mock: { kind: "browser", src: "/showcase/yachting-en.jpg", alt: "Jachtok: következő beszállás, ellátmány és legénységi eligazítás, demó", caption: "Demó · fiktív adatok", host: "app.demeures-cimes.demo", ratio: "1440 / 820" },
    metrics: [],
    problemTitle: "A kiindulópont",
    problem: [
      "Jachtbérléssel és jachtkezeléssel foglalkozó cég a montenegrói Tivatban. Egy jacht kezelése a tulajdonos nevében sok mindent jelent egyszerre: a hajó kezelésbe vételét, a vámdokumentumokat, a legénységet, a karbantartást, a költségeket és egy havi jelentést.",
      "Mindez Excel-fájlokon és üzeneteken keresztül ment. A vezetés valós időben akarta látni, hol tart az egyes jachtok ügye, kérdezés nélkül.",
    ],
    solutionTitle: "Amit építettünk",
    solution: [
      "Új, többnyelvű weboldal, amelynek megkeresései egyenesen a szoftverbe érkeznek.",
      "Kezelőszoftver, amelyben minden jachtnak saját oldala van. A kezelésbe vétel világos lépéseken megy végig: felmérés, a tulajdonos és a vezetés jóváhagyása, a legénység hozzáférése, majd a vámdokumentumok az állapotukkal.",
      "A kapitány telefonján a hajó ellenőrzései, fotókkal, ha valami nincs rendben. Az irodában a karbantartási feladatok, a csapat közös naptára, és egy ügyfélfelület, amely mutatja, mi van kifizetve és mi van még hátra.",
      "Minden hónapban jachtonként jelentés készül abból, amit a csapat már rögzített: elvégzett munka, állapot, fotók, javaslatok. Piszkozat marad, amíg a vezetés úgy nem dönt, hogy elküldi a tulajdonosnak.",
    ],
    resultsTitle: "Hol tartunk",
    results: [
      "A weboldal él, a szoftver 2026 novembere óta éles üzemben van.",
      "Hónapról hónapra haladunk, minden hónap elején írásban rögzített célokkal.",
    ],
    metaDescription: "Tivati jachtbérlő és -kezelő cég: új weboldal és egyedi kezelőszoftver, a jacht kezelésbe vételétől a tulajdonos havi jelentéséig.",
  },
  {
    slug: "concierge-company-switzerland",
    sector: "Concierge és ingatlangondozás",
    location: "Svájc",
    title: "Egy svájci concierge-cég",
    metaTitle: "Concierge szoftver Svájcban: esettanulmány | NateSystem",
    anonymous: true,
    subtitle: "Családi concierge-vállalkozás, amely faházakat és társasházakat gondoz egy hegyi üdülőhelyen: szoftver az irodának, alkalmazás a csapatnak, a hókotrási körtől a számláig.",
    mock: { kind: "browser", src: "/showcase/concierge-en.jpg", alt: "Concierge: a kezelendő kérések, demó", caption: "Demó · fiktív adatok", host: "app.demeures-cimes.demo", ratio: "1440 / 820" },
    metrics: [],
    problemTitle: "A kiindulópont",
    problem: [
      "Családi concierge- és ingatlangondozó vállalkozás egy svájci hegyi üdülőhelyen: faházak, társasházak, kertek, hóeltakarítás. Kis csapat a terepen, az alapító az irodában.",
      "A feladatokat, a beosztást, a kulcsokat és a számlákat külön fájlokban követték. Az alapító a szakmájára szabott eszközt akart, és nem akart többé maga foglalkozni az informatikával.",
    ],
    solutionTitle: "Amit építettünk",
    solution: [
      "Szoftver az irodának. Minden épületnek és ingatlannak megvan a címe és a fizetője, az ismétlődő feladatoknak a ritmusa, és a beosztás két héttel előre elkészül.",
      "Svájci számlázás, az ő módján: a saját számlaszámai, QR-számla, 5 centes kerekítés. A hónap végén minden, ami az átalánydíjon kívül esik, számlává áll össze, kettős számlázás veszélye nélkül.",
      "Alkalmazás minden munkatárs telefonján: a napi munka, a helyszínre érkezés, fotók, hóeltakarítási menetek. Hálózat nélkül is működik, és visszatéréskor szinkronizál; az iroda egy percen belül mindent lát.",
      "A mindennapok többi része ugyanabban az eszközben van: egy kattintással indított hókotrási kör, a kulcsok története, szabadságkérések, látogatási jelentés helyszínenként.",
    ],
    resultsTitle: "Hol tartunk",
    results: [
      "2026 novembere óta éles üzemben. Az alapító az irodából és a telefonjáról is használja, és az alkalmazásból indította a szezon első hókotrási körét.",
      "A forráskód és az adatok az övéi: ez a szerződésben áll.",
    ],
    metaDescription: "Családi concierge-vállalkozás Svájcban: egyedi irodai szoftver és terepi alkalmazás, a beosztástól és a hókotrástól a svájci QR-számláig.",
  },
]

export const caseStudies: Record<Lang, CaseStudy[]> = { fr: caseStudiesFr, en: caseStudiesEn, hu: caseStudiesHu }

export function getCaseStudy(slug: string, lang: Lang = 'fr'): CaseStudy | undefined {
  return caseStudies[lang].find((c) => c.slug === slug)
}

/** Les slugs sont communs aux deux langues : une seule adresse par cas. */
export function allCaseSlugs(): string[] {
  return caseStudiesFr.map((c) => c.slug)
}
