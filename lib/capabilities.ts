import type { Pillar } from './pillars'
import { ROW_WAY, ROW_OWN, ROW_CHANGE, FAQ_OWN, FAQ_WHERE, FAQ_WHO, FAQ_START } from './pillars'

/**
 * « CE QU'ON CONSTRUIT » : LES PAGES DU STUDIO (1er décembre 2026 ; la 3D le
 * 4 décembre, le branding le 13 décembre).
 *
 * Décision de Nathan : NateSystem se présente comme un studio de
 * développement sur mesure, à Tivat (natesystem-os/brain/decisions/
 * 2026-12-01-studio-developpement-tivat.md). Ces pages disent ce qu'on
 * construit ; les pages piliers (lib/pillars.ts) disent les secteurs où on
 * est spécialisé. Même gabarit (components/sector/SectorPillar.tsx).
 *
 * Règle de vérité : n'est écrit que ce qui a été livré (application utilisée
 * sur téléphone à bord, espaces propriétaires et clients, prestataires qui
 * voient leur mission sans le client, site en plusieurs langues relié aux
 * demandes, logiciel interne des Chartreux). Aucun délai, aucun prix. La
 * seule preuve chiffrée : les Chartreux, citables depuis le 3 octobre 2026,
 * 40 h par mois rapportées par le client.
 *
 * Deux adresses françaises existaient déjà, écrites pour les PME :
 * /application-web-sur-mesure et /logiciel-gestion-sur-mesure. Elles sont
 * reprises ici, pour garder leur historique dans Google.
 */

const ROW_BEST = (market: { fr: string; en: string }, custom: { fr: string; en: string }) => ({
  criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when' },
  market,
  custom,
})

const FAQ_DIFF = {
  q: {
    fr: 'Application, logiciel, plateforme : quelle différence ?',
    en: 'App, software, platform: what is the difference?',
  },
  a: {
    fr: 'Un logiciel métier sert d’abord votre équipe, en interne. Une application est souvent utilisée par vos clients ou sur le terrain. Une plateforme réunit plusieurs parties : clients, équipes et partenaires. Dans les faits, on construit souvent un peu des trois, et l’audit dit par où commencer.',
    en: 'Business software serves your team first, internally. An app is often used by your clients or in the field. A platform brings several parties together: clients, team and partners. In practice we often build a bit of all three, and the audit tells you where to start.',
  },
}

export const APPS: Pillar = {
  key: 'apps',
  glyph: 7,
  mock: {
    kind: 'phone',
    src: { fr: '/showcase/app-team-fr.jpg', en: '/showcase/app-team-en.jpg' },
    alt: { fr: 'Application mobile : le tableau de bord du jour, démo', en: 'Mobile app: today’s dashboard, demo' },
    caption: { fr: 'Démo interactive · données fictives', en: 'Interactive demo · sample data' },
    ratio: '390 / 760',
    /* Nathan, 02/12/2026 : « que les visiteurs puissent jouer avec l'application ». */
    live: true,
  },
  path: { fr: '/fr/application-web-sur-mesure', en: '/app-development' },
  meta: {
    title: {
      fr: 'Développement d’application sur mesure | NateSystem',
      en: 'Custom App Development Studio in Tivat | NateSystem',
    },
    description: {
      fr: 'Applications sur mesure pour vos clients, vos équipes et vos partenaires, sur ordinateur et sur téléphone. Studio de développement à Tivat. Le code est à vous.',
      en: 'Custom apps for your clients, your team and your partners, on desktop and on mobile. A development studio in Tivat, Montenegro. You own the code.',
    },
  },
  serviceType: { fr: 'Développement d’application sur mesure', en: 'Custom app development' },
  label: { fr: 'Applications · Ordinateur · Téléphone', en: 'Apps · Desktop · Mobile' },
  h1: {
    fr: ['Une application sur mesure, ', 'pensée pour ceux qui l’utilisent.'],
    en: ['A custom app, ', 'built for the people who use it.'],
  },
  sub: {
    fr: 'Une application pour vos clients, vos équipes sur le terrain ou vos partenaires. Elle suit votre façon de travailler au lieu de vous imposer la sienne. Codée à Tivat, et le code vous appartient.',
    en: 'An app for your clients, your field team or your partners. It follows the way you work instead of imposing its own. Coded in Tivat, and you own the code.',
  },
  answer: {
    fr: 'Une application sur mesure est construite pour ceux qui l’utilisent, clients, équipe sur le terrain ou partenaires, sur ordinateur et sur téléphone, et elle suit la façon dont l’entreprise travaille déjà. NateSystem conçoit et code des applications sur mesure à Tivat, au Monténégro, avec une spécialité : le yachting, la conciergerie de luxe, la gestion de villas et l’hôtellerie. Le code appartient au client.',
    en: 'A custom app is built for the people who use it, whether clients, a field team or partners, on desktop and on mobile, and it follows the way the business already works. NateSystem designs and codes custom apps in Tivat, Montenegro, with a speciality in yachting, luxury concierge, villa management and hospitality. The client owns the code.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Une application ', 'pour chacun de vos publics.'],
    en: ['An app ', 'for each of your audiences.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'de l’idée à la mise en ligne.'],
    en: ['What we build, ', 'from idea to launch.'],
  },
  forWho: [
    {
      title: { fr: 'Vos clients', en: 'Your clients' },
      text: {
        fr: 'Réserver, suivre une demande, voir ce qu’ils ont payé : une application à votre nom, qui prolonge le service que vous leur offrez.',
        en: 'Book, follow a request, see what they have paid: an app in your name that extends the service you give them.',
      },
    },
    {
      title: { fr: 'Vos équipes', en: 'Your team' },
      text: {
        fr: 'Les tâches du jour, les check-in avec photos, les validations : depuis le téléphone, sur le terrain ou à bord.',
        en: 'Today’s tasks, check-ins with photos, approvals: from a phone, in the field or on board.',
      },
    },
    {
      title: { fr: 'Vos partenaires', en: 'Your partners' },
      text: {
        fr: 'Prestataires, chauffeurs, propriétaires : chacun voit ce qui le concerne, et rien d’autre.',
        en: 'Suppliers, drivers, owners: each sees what concerns them, and nothing else.',
      },
    },
  ],
  pain: {
    fr: 'Une application achetée toute faite vous oblige à travailler comme elle. Une application montée avec trois outils no-code finit souvent par casser au moment où l’activité décolle. Entre les deux, il y a l’application construite pour votre façon de faire, qui grandit avec vous.',
    en: 'An off-the-shelf app makes you work its way. An app assembled from three no-code tools often breaks just as the business takes off. In between, there is the app built for the way you work, which grows with you.',
  },
  builds: [
    {
      title: { fr: 'Le cadrage', en: 'Scoping' },
      text: {
        fr: 'On part de vos utilisateurs : qui ouvre l’application, pour faire quoi, à quel moment. On l’écrit avant de coder.',
        en: 'We start from your users: who opens the app, to do what, and when. We write it down before coding.',
      },
    },
    {
      title: { fr: 'Les écrans', en: 'The screens' },
      text: {
        fr: 'Des écrans simples, à vos couleurs, montrés aux personnes qui s’en serviront avant d’être finis.',
        en: 'Simple screens, in your colours, shown to the people who will use them before they are finished.',
      },
    },
    {
      title: { fr: 'Ordinateur et téléphone', en: 'Desktop and mobile' },
      text: {
        fr: 'La même application sur ordinateur, tablette et téléphone, pour le bureau comme pour le terrain.',
        en: 'The same app on desktop, tablet and phone, for the office and for the field.',
      },
    },
    {
      title: { fr: 'Les comptes et les accès', en: 'Accounts and access' },
      text: {
        fr: 'Chaque personne a son compte et voit ce qui la concerne : client, équipe, partenaire, direction.',
        en: 'Everyone has an account and sees what concerns them: client, team, partner, management.',
      },
    },
    {
      title: { fr: 'Les notifications', en: 'Notifications' },
      text: {
        fr: 'Un e-mail ou un message au bon moment : une demande reçue, une tâche à faire, un paiement attendu.',
        en: 'An email or a message at the right time: a request received, a task to do, a payment due.',
      },
    },
    {
      title: { fr: 'Après la mise en ligne', en: 'After launch' },
      text: {
        fr: 'On reste là : corrections, évolutions et nouvelles fonctions, au rythme de votre activité.',
        en: 'We stay on: fixes, changes and new features, at the pace of your business.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Une application toute faite ou un outil no-code peuvent suffire, et l’audit vous le dira. Le sur mesure se justifie quand l’application fait partie de l’expérience que vous offrez.',
      en: 'An off-the-shelf app or a no-code tool may be enough, and the audit will tell you so. Custom makes sense when the app is part of the experience you offer.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      ROW_CHANGE,
      ROW_BEST(
        { fr: 'Votre besoin est standard', en: 'Your need is standard' },
        { fr: 'L’application fait partie de votre service', en: 'The app is part of your service' }
      ),
    ],
  },
  faq: [FAQ_DIFF, FAQ_OWN, FAQ_WHO, FAQ_WHERE, FAQ_START],
}

export const PLATFORMS: Pillar = {
  key: 'platforms',
  glyph: 8,
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/platform-fr.jpg', en: '/showcase/platform-en.jpg' },
    alt: { fr: 'Espace propriétaire d’une conciergerie de villas, démo', en: 'Owner space of a villa concierge company, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    host: 'owners.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/plateforme-sur-mesure', en: '/platform-development' },
  meta: {
    title: {
      fr: 'Développement de plateforme sur mesure | NateSystem',
      en: 'Custom Platform Development in Tivat | NateSystem',
    },
    description: {
      fr: 'Portails clients, espaces propriétaires, plateformes de réservation ou de partenaires, codés sur mesure à Tivat. Le code vous appartient.',
      en: 'Client portals, owner spaces, booking and partner platforms, coded to measure in Tivat, Montenegro. You own the code.',
    },
  },
  serviceType: { fr: 'Développement de plateforme sur mesure', en: 'Custom platform development' },
  label: { fr: 'Portails · Réservation · Partenaires', en: 'Portals · Booking · Partners' },
  h1: {
    fr: ['Une plateforme sur mesure, ', 'qui réunit clients, équipes et partenaires.'],
    en: ['A custom platform ', 'that brings clients, team and partners together.'],
  },
  sub: {
    fr: 'Quand plusieurs personnes travaillent sur la même demande, la même réservation ou le même bien, chacune a sa porte d’entrée et voit ce qui la concerne. Codée à Tivat, et elle vous appartient.',
    en: 'When several people work on the same request, booking or property, each has their own way in and sees what concerns them. Coded in Tivat, and it is yours.',
  },
  answer: {
    fr: 'Une plateforme sur mesure donne à chaque personne qui travaille sur la même demande, la même réservation ou le même bien sa propre porte d’entrée : clients, propriétaires, partenaires et équipe voient chacun ce qui les concerne. NateSystem conçoit et code des espaces clients, des espaces propriétaires et des plateformes partenaires à Tivat, au Monténégro, aux couleurs et au nom du client. Le code et les données lui appartiennent.',
    en: 'A custom platform gives each person working on the same request, booking or property their own way in: clients, owners, partners and the team each see what concerns them. NateSystem designs and codes client portals, owner spaces and partner platforms in Tivat, Montenegro, in the client’s colours and name. The client owns the code and the data.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Chacun sa porte d’entrée, ', 'une seule plateforme.'],
    en: ['Everyone has their own way in, ', 'one platform.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'pièce par pièce.'],
    en: ['What we build, ', 'piece by piece.'],
  },
  forWho: [
    {
      title: { fr: 'Les portails clients', en: 'Client portals' },
      text: {
        fr: 'Le client suit sa demande, voit ses documents et ce qu’il a payé, sans écrire pour savoir où ça en est.',
        en: 'The client follows their request and sees their documents and what they have paid, without writing to ask where things stand.',
      },
    },
    {
      title: { fr: 'Les espaces propriétaires', en: 'Owner spaces' },
      text: {
        fr: 'Le propriétaire d’un bien ou d’un yacht voit ses relevés et ses documents, et valide ce qui doit l’être.',
        en: 'The owner of a property or a yacht sees their statements and documents, and approves what needs approving.',
      },
    },
    {
      title: { fr: 'Les plateformes de partenaires', en: 'Partner platforms' },
      text: {
        fr: 'Prestataires et partenaires reçoivent leur mission sans voir vos clients ni vos marges.',
        en: 'Suppliers and partners receive their assignment without seeing your clients or your margins.',
      },
    },
  ],
  pain: {
    fr: 'Une plateforme du marché affiche sa marque, applique ses règles et facture chaque utilisateur. Vos clients passent par chez elle, et la relation avec eux aussi. Une plateforme à vous garde votre nom, vos règles et vos clients.',
    en: 'A marketplace platform shows its own brand, applies its own rules and charges for every user. Your clients go through it, and so does your relationship with them. A platform of your own keeps your name, your rules and your clients.',
  },
  builds: [
    {
      title: { fr: 'Les rôles et les accès', en: 'Roles and access' },
      text: {
        fr: 'Client, équipe, propriétaire, partenaire : chacun a ses droits, et rien ne fuit d’un espace à l’autre.',
        en: 'Client, team, owner, partner: each has their own rights, and nothing leaks from one space to another.',
      },
    },
    {
      title: { fr: 'Vos couleurs, votre nom', en: 'Your colours, your name' },
      text: {
        fr: 'Chaque espace est à votre marque. Vos clients restent chez vous.',
        en: 'Every space carries your brand. Your clients stay with you.',
      },
    },
    {
      title: { fr: 'Les demandes et les réservations', en: 'Requests and bookings' },
      text: {
        fr: 'Une demande entre une fois et suit son chemin : devis, validation, réalisation, facture.',
        en: 'A request comes in once and follows its path: quote, approval, delivery, invoice.',
      },
    },
    {
      title: { fr: 'Le suivi des paiements', en: 'Payment tracking' },
      text: {
        fr: 'Ce qui est payé, ce qui reste dû et pour quand, visible par ceux qui doivent le voir.',
        en: 'What is paid, what is still due and by when, visible to those who need to see it.',
      },
    },
    {
      title: { fr: 'Les documents', en: 'Documents' },
      text: {
        fr: 'Contrats, relevés et factures rangés au bon endroit, avec leur statut.',
        en: 'Contracts, statements and invoices filed in the right place, with their status.',
      },
    },
    {
      title: { fr: 'Les messages et les notifications', en: 'Messages and notifications' },
      text: {
        fr: 'Chacun est prévenu de ce qui le concerne, sans fil WhatsApp à suivre.',
        en: 'Everyone is told what concerns them, with no WhatsApp thread to follow.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Pour beaucoup d’activités, une plateforme du marché fait le travail, et l’audit vous le dira. La vôtre se justifie quand la relation avec vos clients est ce que vous vendez.',
      en: 'For many businesses a marketplace platform does the job, and the audit will tell you so. Your own makes sense when the relationship with your clients is what you sell.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      {
        criterion: { fr: 'La marque que voient vos clients', en: 'The brand your clients see' },
        market: { fr: 'La leur', en: 'Theirs' },
        custom: { fr: 'La vôtre', en: 'Yours' },
      },
      ROW_CHANGE,
    ],
  },
  faq: [FAQ_DIFF, FAQ_OWN, FAQ_WHO, FAQ_WHERE, FAQ_START],
}

export const SOFTWARE: Pillar = {
  key: 'software',
  glyph: 9,
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/software-fr.jpg', en: '/showcase/software-en.jpg' },
    alt: { fr: 'Logiciel métier : le tableau de bord du jour, démo', en: 'Business software: today’s dashboard, demo' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-gestion-sur-mesure', en: '/custom-software-development' },
  meta: {
    title: {
      fr: 'Développement de logiciel métier sur mesure | NateSystem',
      en: 'Custom Software Development Studio in Tivat | NateSystem',
    },
    description: {
      fr: 'Le logiciel qui fait tourner votre maison : demandes, plannings, stocks et facturation au même endroit. Codé sur mesure à Tivat. Le code vous appartient.',
      en: 'The software that runs your business: requests, rotas, stock and invoicing in one place. Coded to measure in Tivat, Montenegro. You own the code.',
    },
  },
  serviceType: { fr: 'Développement de logiciel métier sur mesure', en: 'Custom software development' },
  label: { fr: 'Logiciel métier · Outils internes · Données', en: 'Business software · Internal tools · Data' },
  h1: {
    fr: ['Le logiciel métier ', 'qui suit votre façon de travailler.'],
    en: ['Business software ', 'that follows the way you work.'],
  },
  sub: {
    fr: 'Tableurs, fils WhatsApp, logiciels qui ne se parlent pas : on réunit ce qui fait tourner votre maison dans un seul outil, construit pour elle. Vous saisissez une fois, toute l’équipe suit.',
    en: 'Spreadsheets, WhatsApp threads, tools that don’t talk to each other: we bring what runs your business into one tool, built for it. Enter it once, the whole team follows.',
  },
  answer: {
    fr: 'Un logiciel métier sur mesure réunit ce qui fait tourner une entreprise, souvent des tableurs, des fils WhatsApp et des logiciels qui ne se parlent pas, dans un seul outil construit pour elle : demandes, plannings, pointage, stocks, facturation et tableaux de bord. NateSystem le conçoit et le code à Tivat, au Monténégro. L’information est saisie une fois et toute l’équipe travaille à partir d’elle ; le code et les données appartiennent à l’entreprise.',
    en: 'Custom business software brings what runs a company, often spreadsheets, WhatsApp threads and tools that don’t talk to each other, into one tool built for it: requests, rotas, clock-in, stock, invoicing and dashboards. NateSystem designs and codes it in Tivat, Montenegro. Information is entered once and the whole team works from it, and the company owns the code and the data.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Un seul outil, ', 'pour toute la maison.'],
    en: ['One tool ', 'for the whole business.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'autour de votre activité.'],
    en: ['What we build, ', 'around your business.'],
  },
  forWho: [
    {
      title: { fr: 'La direction', en: 'Management' },
      text: {
        fr: 'Les chiffres et l’état du jour sans avoir à les demander à trois personnes.',
        en: 'Today’s figures and status without asking three people for them.',
      },
    },
    {
      title: { fr: 'Les équipes', en: 'The team' },
      text: {
        fr: 'Les tâches, les plannings et les check-in au même endroit, sur ordinateur ou sur téléphone.',
        en: 'Tasks, rotas and check-ins in one place, on a computer or a phone.',
      },
    },
    {
      title: { fr: 'La comptabilité', en: 'Accounting' },
      text: {
        fr: 'Factures et dépenses classées au fil de l’eau, plutôt que reconstruites en fin de mois.',
        en: 'Invoices and expenses filed as they happen, rather than rebuilt at month end.',
      },
    },
  ],
  pain: {
    fr: 'Dans la plupart des maisons, l’essentiel vit dans des tableurs, des fils WhatsApp et la mémoire d’une ou deux personnes. À l’Institut des Chartreux, à Lyon, neuf tableurs ont été remplacés par un seul outil, et l’équipe rapporte 40 heures par mois rendues.',
    en: 'In most businesses, what matters lives in spreadsheets, WhatsApp threads and the memory of one or two people. At the Institut des Chartreux in Lyon, nine spreadsheets were replaced by a single tool, and the team reports 40 hours a month given back.',
  },
  builds: [
    {
      title: { fr: 'Les demandes et le suivi', en: 'Requests and follow-up' },
      text: {
        fr: 'Toutes les demandes dans une liste, chacune avec un responsable et son statut.',
        en: 'Every request in one list, each with an owner and a status.',
      },
    },
    {
      title: { fr: 'Les plannings et le pointage', en: 'Rotas and clock-in' },
      text: {
        fr: 'Qui travaille quand, qui est arrivé, sur un seul planning qui suit chaque changement.',
        en: 'Who works when and who has arrived, on one rota that follows every change.',
      },
    },
    {
      title: { fr: 'Les stocks', en: 'Stock' },
      text: {
        fr: 'Ce qui entre, ce qui sort, ce qui manque, sans inventaire refait à la main.',
        en: 'What comes in, what goes out, what is missing, with no inventory redone by hand.',
      },
    },
    {
      title: { fr: 'La facturation', en: 'Invoicing' },
      text: {
        fr: 'Les factures partent de l’outil, avec votre numérotation, sans ressaisie.',
        en: 'Invoices go out from the tool, with your numbering, with nothing retyped.',
      },
    },
    {
      title: { fr: 'Les tableaux de bord', en: 'Dashboards' },
      text: {
        fr: 'Les chiffres qui comptent pour vous, à jour, sans export vers un tableur.',
        en: 'The figures that matter to you, up to date, with no export to a spreadsheet.',
      },
    },
    {
      title: { fr: 'Les tâches qui se font seules', en: 'Tasks that run themselves' },
      text: {
        fr: 'Relances, rappels et comptes rendus partent au bon moment. Une personne valide.',
        en: 'Reminders, follow-ups and reports go out at the right time. A person approves.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Il existe de bons logiciels prêts à l’emploi. Si l’un d’eux couvre ce que vous faites, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand votre façon de travailler ne rentre pas dans leurs cases.',
      en: 'There are good ready-made software packages. If one of them covers what you do, take it: the audit will tell you so. Custom makes sense when the way you work does not fit their boxes.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      ROW_CHANGE,
      ROW_BEST(
        { fr: 'Votre activité suit le modèle standard', en: 'Your business follows the standard model' },
        { fr: 'Votre service est ce qui vous distingue', en: 'Your service is what sets you apart' }
      ),
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner les logiciels que nous utilisons déjà ?', en: 'Do we have to drop the software we already use?' },
      a: {
        fr: 'Non. On part de ce que vous avez : certaines maisons gardent leur comptabilité ou leur outil de réservation, d’autres remplacent des tableurs et des fils WhatsApp. L’audit décide de ce qu’on garde.',
        en: 'No. We start from what you have. Some businesses keep their accounting or booking tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
      },
    },
    FAQ_DIFF,
    FAQ_OWN,
    FAQ_WHO,
    FAQ_WHERE,
    FAQ_START,
  ],
}

export const WEBSITES: Pillar = {
  key: 'websites',
  glyph: 10,
  /* Le site montré est natesystem.com lui-même : un vrai site codé par le
     studio, sans aucune information de client (Nathan, 01/12/2026 : « pas
     envie de partager les infos de mes clients »). */
  mock: {
    kind: 'browser',
    src: { fr: '/showcase/site-natesystem-fr.jpg', en: '/showcase/site-natesystem-en.jpg' },
    alt: { fr: 'Le site natesystem.com, codé par le studio', en: 'The natesystem.com website, coded by the studio' },
    caption: { fr: 'Ce site, codé par le studio', en: 'This website, coded by the studio' },
    host: 'natesystem.com',
    ratio: '1440 / 900',
  },
  path: { fr: '/fr/creation-site-internet-sur-mesure', en: '/web-design-development' },
  meta: {
    title: {
      fr: 'Création de site internet sur mesure | NateSystem',
      en: 'Web Design & Development Studio in Tivat | NateSystem',
    },
    description: {
      fr: 'Un site rapide, en plusieurs langues, à la hauteur de votre service et relié à vos demandes. Créé sur mesure à Tivat. Le site et son code vous appartiennent.',
      en: 'A fast, multilingual website that matches your level of service, connected to your enquiries. Built in Tivat, Montenegro. You own the site and its code.',
    },
  },
  serviceType: { fr: 'Création de site internet sur mesure', en: 'Web design and development' },
  label: { fr: 'Sites internet · Plusieurs langues · Référencement', en: 'Websites · Multilingual · SEO' },
  h1: {
    fr: ['Un site internet ', 'à la hauteur de votre service.'],
    en: ['A website ', 'that matches your level of service.'],
  },
  sub: {
    fr: 'Vos clients décident en quelques secondes si votre site leur ressemble. On le dessine et on le code sur mesure, en plusieurs langues, relié à vos demandes pour qu’aucune ne se perde.',
    en: 'Your clients decide in a few seconds whether your website feels right. We design and code it to measure, in several languages, connected to your enquiries so none of them gets lost.',
  },
  answer: {
    fr: 'Un site internet sur mesure est dessiné et codé pour une seule entreprise, sans modèle tout fait : en plusieurs langues, rapide, pensé pour être trouvé sur Google, avec chaque formulaire relié aux demandes pour qu’aucune ne se perde. NateSystem conçoit et code des sites à Tivat, au Monténégro, pour les maisons qui vendent un service haut de gamme, souvent à une clientèle internationale. Le code appartient au client.',
    en: 'A custom website is designed and coded for one business, with no ready-made template: in several languages, fast, built to be found on Google, with every form connected to your enquiries so none gets lost. NateSystem designs and codes websites in Tivat, Montenegro, for businesses that sell a high-end service, often to international clients. The client owns the code.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Un site qui travaille, ', 'pas seulement une vitrine.'],
    en: ['A website that works, ', 'not just a shop window.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'du premier écran au référencement.'],
    en: ['What we build, ', 'from the first screen to search.'],
  },
  forWho: [
    {
      title: { fr: 'Ceux qui reçoivent des demandes', en: 'If you receive enquiries' },
      text: {
        fr: 'Chaque demande arrive au bon endroit, avec ce qu’il faut pour y répondre vite.',
        en: 'Every enquiry lands in the right place, with what you need to answer it fast.',
      },
    },
    {
      title: { fr: 'Ceux qui vendent à l’international', en: 'If you sell internationally' },
      text: {
        fr: 'Le site parle la langue de vos clients, chaque version avec ses propres adresses pour Google.',
        en: 'The site speaks your clients’ language, each version with its own addresses for Google.',
      },
    },
    {
      title: { fr: 'Ceux qui veulent être trouvés', en: 'If you want to be found' },
      text: {
        fr: 'Rapide, bien construit, bien référencé : un site que Google comprend et que vos clients trouvent.',
        en: 'Fast, well built, well indexed: a site Google understands and your clients find.',
      },
    },
  ],
  pain: {
    fr: 'Beaucoup de sites sont beaux, mais leurs demandes arrivent dans une boîte mail que personne ne suit, ou dans un formulaire qui ne dit pas d’où vient le client. Le site fait partie du service : il doit répondre aussi bien que vous.',
    en: 'Many websites look good, but their enquiries land in an inbox nobody follows, or in a form that does not say where the client came from. The website is part of the service: it should respond as well as you do.',
  },
  builds: [
    {
      title: { fr: 'Le design', en: 'Design' },
      text: {
        fr: 'Un site à votre image, pensé pour vos clients, sur ordinateur comme sur téléphone.',
        en: 'A site that looks like you, designed for your clients, on desktop and on mobile.',
      },
    },
    {
      title: { fr: 'Plusieurs langues', en: 'Several languages' },
      text: {
        fr: 'Chaque langue a ses pages et ses adresses, pour que Google montre la bonne version au bon client.',
        en: 'Each language has its own pages and addresses, so Google shows the right version to the right client.',
      },
    },
    {
      title: { fr: 'La vitesse', en: 'Speed' },
      text: {
        fr: 'Des pages qui s’affichent vite, même sur un téléphone en 4G, parce que Google le mesure.',
        en: 'Pages that load fast, even on a phone over 4G, because Google measures it.',
      },
    },
    {
      title: { fr: 'Le référencement', en: 'Search (SEO)' },
      text: {
        fr: 'Titres, adresses, données structurées et pages pensées pour ce que vos clients cherchent.',
        en: 'Titles, addresses, structured data and pages built around what your clients search for.',
      },
    },
    {
      title: { fr: 'Les formulaires reliés', en: 'Connected forms' },
      text: {
        fr: 'Une demande envoyée depuis le site arrive dans votre outil, pas seulement dans une boîte mail.',
        en: 'An enquiry sent from the site lands in your tool, not just in an inbox.',
      },
    },
    {
      title: { fr: 'Les mises à jour', en: 'Updates' },
      text: {
        fr: 'Un texte, une page, une langue de plus : le site évolue avec votre activité.',
        en: 'A new text, a new page, one more language: the site evolves with your business.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Un site monté sur un outil grand public peut suffire, et l’audit vous le dira. Le sur mesure se justifie quand le site doit être aussi soigné que votre service et relié à votre façon de travailler.',
      en: 'A site built on a mainstream website builder may be enough, and the audit will tell you so. Custom makes sense when the site must be as polished as your service and connected to the way you work.',
    },
    rows: [
      {
        criterion: { fr: 'Le design', en: 'Design' },
        market: { fr: 'Un modèle, adapté', en: 'A template, adapted' },
        custom: { fr: 'Dessiné pour vous', en: 'Designed for you' },
      },
      ROW_OWN,
      {
        criterion: { fr: 'Les demandes reçues', en: 'Enquiries received' },
        market: { fr: 'Dans une boîte mail', en: 'In an inbox' },
        custom: { fr: 'Dans votre outil, suivies', en: 'In your tool, followed up' },
      },
      ROW_CHANGE,
    ],
  },
  faq: [
    {
      q: { fr: 'Pouvez-vous refaire notre site actuel ?', en: 'Can you rebuild our current website?' },
      a: {
        fr: 'Oui. On garde ce qui marche, on reprend les textes et les adresses pour ne pas perdre votre place dans Google, et on relie le nouveau site à vos demandes.',
        en: 'Yes. We keep what works, carry over the texts and addresses so you do not lose your place in Google, and connect the new site to your enquiries.',
      },
    },
    FAQ_OWN,
    FAQ_WHO,
    FAQ_WHERE,
    FAQ_START,
  ],
}

/* ——— Visualisation 3D interactive (4 décembre 2026) ———
   Décision de Nathan : apps 3D interactives, pas de rendus ni de films
   (natesystem-os/brain/decisions/2026-12-04-3d-apps-real-estate-developers.md).
   Ce qui est réellement livré en 3D : le port de Tivat en 3D dans une appli
   en production (yachting, novembre 2026 : vue du ciel, navigation, un bateau
   touché ouvre sa fiche), le relief d'une baie en 3D dans un prototype. Rien
   n'a encore été livré à un promoteur : la page décrit ce qu'on construit,
   sans référence ni chiffre. La démo du haut de page est fictive. */
export const VIZ3D: Pillar = {
  key: '3d',
  glyph: 11,
  scene3d: { caption: { fr: 'Démo interactive · programme fictif, images générées par IA', en: 'Interactive demo · fictional development, AI-generated imagery' } },
  path: { fr: '/fr/visualisation-3d-interactive', en: '/interactive-3d-visualization' },
  meta: {
    title: {
      fr: 'Visualisation 3D interactive sur mesure | NateSystem',
      en: 'Interactive 3D Apps & Visualization Studio | NateSystem',
    },
    description: {
      fr: 'Applications 3D interactives : un programme immobilier, un port ou un domaine en 3D dans le navigateur, sur ordinateur et téléphone. Studio à Tivat.',
      en: 'Interactive 3D apps: a development, a marina or an estate in 3D in the browser, on desktop and mobile. A custom development studio in Tivat, Montenegro.',
    },
  },
  serviceType: { fr: 'Développement d’applications 3D interactives', en: 'Interactive 3D app development' },
  label: { fr: 'Visualisation 3D · Navigateur · Téléphone', en: '3D visualization · Browser · Mobile' },
  h1: {
    fr: ['Votre projet en 3D, ', 'à explorer du bout du doigt.'],
    en: ['Your project in 3D, ', 'to explore with a fingertip.'],
  },
  sub: {
    fr: 'Une résidence, un port, un domaine : des rendus 3D qu’on explore dans le navigateur, sur ordinateur, tablette et téléphone. On survole un étage, on ouvre un appartement, on visite chaque pièce. Codé à Tivat, et le code vous appartient.',
    en: 'A residence, a marina, an estate: 3D renders people explore in the browser, on desktop, tablet and phone. Hover a floor, open an apartment, walk through each room. Coded in Tivat, and you own the code.',
  },
  answer: {
    fr: 'Une application 3D interactive permet d’explorer une résidence, un port ou un domaine dans le navigateur, sur ordinateur, tablette et téléphone, sans rien installer : survoler un étage, ouvrir un appartement, visiter chaque pièce, voir des données à jour comme les disponibilités. NateSystem conçoit et code ces applications à Tivat, au Monténégro, pour les promoteurs immobiliers, les ports et marinas, les domaines et les resorts. Le code appartient au client.',
    en: 'An interactive 3D app lets people explore a residence, a marina or an estate in the browser, on desktop, tablet and phone, with nothing to install: hover a floor, open an apartment, walk through each room, see live data such as availability. NateSystem designs and codes these apps in Tivat, Montenegro, for real estate developers, ports and marinas, estates and resorts. The client owns the code.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['La 3D, ', 'là où elle aide à décider.'],
    en: ['3D, ', 'where it helps people decide.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'des rendus à la mise en ligne.'],
    en: ['What we build, ', 'from renders to launch.'],
  },
  forWho: [
    {
      title: { fr: 'Promoteurs immobiliers', en: 'Real estate developers' },
      text: {
        fr: 'Le programme en 3D, lot par lot, avec la vue et ce qui reste à vendre. Pour le site, la salle de vente et les acheteurs à distance.',
        en: 'The development in 3D, unit by unit, with the view and what is left to sell. For the website, the sales gallery and remote buyers.',
      },
    },
    {
      title: { fr: 'Ports et marinas', en: 'Ports and marinas' },
      text: {
        fr: 'Le port en 3D : les quais, les bateaux et les services à leur place. On touche un bateau, on voit sa fiche.',
        en: 'The marina in 3D: quays, boats and services in their place. Tap a boat, see its record.',
      },
    },
    {
      title: { fr: 'Domaines et resorts', en: 'Estates and resorts' },
      text: {
        fr: 'Villas, hôtels, domaines : le lieu en 3D pour situer chaque maison, chaque service, chaque accès.',
        en: 'Villas, hotels, estates: the place in 3D, to locate every house, every service, every access.',
      },
    },
  ],
  pain: {
    fr: 'Un plan en PDF et quelques images ne répondent pas aux vraies questions : est-ce que le salon voit la mer, qu’est-ce qui reste au troisième étage, à quoi ressemble la chambre. Des rendus interactifs y répondent, et ils se mettent à jour avec vos données.',
    en: 'A PDF plan and a few images do not answer the real questions: does the living room see the sea, what is left on the third floor, what does the bedroom look like. Interactive renders answer them, and they update with your data.',
  },
  builds: [
    {
      title: { fr: 'Vos rendus, interactifs', en: 'Your renders, interactive' },
      text: {
        fr: 'Les rendus de votre architecte deviennent une interface : chaque étage, chaque lot, chaque pièce se touche et ouvre sa fiche.',
        en: 'Your architect’s renders become an interface: every floor, unit and room can be touched and opens its record.',
      },
    },
    {
      title: { fr: 'Toucher pour voir', en: 'Tap to see' },
      text: {
        fr: 'Chaque élément est cliquable : un appartement, un bateau, une villa ouvre sa fiche, avec ce qui compte pour vous.',
        en: 'Every element is clickable: an apartment, a boat, a villa opens its record, with what matters to you.',
      },
    },
    {
      title: { fr: 'La visite à 360°, porte après porte', en: 'A 360° walk-through, door by door' },
      text: {
        fr: 'La façade de jour et de nuit, la coupe 3D de l’appartement, puis chaque pièce à 360° : on regarde autour de soi et on passe d’une pièce à l’autre par les portes.',
        en: 'The facade by day and by night, a 3D cutaway of the apartment, then each room in 360°: look around, and walk from room to room through the doors.',
      },
    },
    {
      title: { fr: 'Vos données en direct', en: 'Your data, live' },
      text: {
        fr: 'Disponibilités, statuts, réservations : reliés à votre logiciel et mis à jour par votre équipe, sans retoucher la 3D.',
        en: 'Availability, statuses, bookings: connected to your software and updated by your team, without touching the 3D.',
      },
    },
    {
      title: { fr: 'Partout, sans installation', en: 'Everywhere, nothing to install' },
      text: {
        fr: 'Dans le navigateur : sur votre site, sur un écran en salle de vente, sur téléphone. En plusieurs langues.',
        en: 'In the browser: on your website, on a screen in the sales gallery, on a phone. In several languages.',
      },
    },
    {
      title: { fr: 'Un site qui reste rapide', en: 'A website that stays fast' },
      text: {
        fr: 'Les images se chargent quand le visiteur arrive dessus, pas avant. Le reste de la page s’affiche tout de suite.',
        en: 'The images load when the visitor reaches them, not before. The rest of the page shows straight away.',
      },
    },
  ],
  compare: {
    title: {
      fr: ['Images et films, ', 'ou 3D interactive ?'],
      en: ['Images and films, ', 'or interactive 3D?'],
    },
    marketLabel: { fr: 'Images, PDF et films', en: 'Images, PDFs and films' },
    intro: {
      fr: 'Des rendus et un film montrent l’ambiance, mais on les regarde sans pouvoir choisir. Les mêmes images, rendues interactives, laissent chacun chercher sa réponse, à son rythme.',
      en: 'Renders and a film show the atmosphere, but people can only look at them. The same images, made interactive, let each person look for their own answer, at their own pace.',
    },
    rows: [
      {
        criterion: { fr: 'Ce que voit le visiteur', en: 'What visitors see' },
        market: { fr: 'Des vues choisies pour lui', en: 'Views chosen for them' },
        custom: { fr: 'Le lieu entier, qu’il explore lui-même', en: 'The whole place, explored at their own pace' },
      },
      {
        criterion: { fr: 'Quand une donnée change', en: 'When something changes' },
        market: { fr: 'Il faut refaire l’image ou le film', en: 'The image or the film has to be redone' },
        custom: { fr: 'Les images suivent vos données', en: 'The images follow your data' },
      },
      ROW_OWN,
      ROW_BEST(
        { fr: 'Vous montrez une ambiance', en: 'You are showing a mood' },
        { fr: 'Le visiteur doit choisir et comparer', en: 'Visitors need to choose and compare' }
      ),
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il installer quelque chose ?', en: 'Does anything need installing?' },
      a: {
        fr: 'Non. Tout se passe dans le navigateur, sur ordinateur, tablette et téléphone.',
        en: 'No. Everything runs in the browser, on desktop, tablet and phone.',
      },
    },
    {
      q: { fr: 'D’où viennent les images ?', en: 'Where do the images come from?' },
      a: {
        fr: 'De vos rendus et de vos plans. La démo ci-dessus utilise des images générées par IA, pour un programme fictif.',
        en: 'From your renders and plans. The demo above uses AI-generated images, for a fictional development.',
      },
    },
    {
      q: { fr: 'Est-ce que ça remplace les rendus photo-réalistes ?', en: 'Does it replace photoreal renders?' },
      a: {
        fr: 'Non, ça les met au travail. Les rendus donnent l’ambiance ; une fois interactifs, ils servent aussi à choisir, comparer et voir ce qui reste disponible.',
        en: 'No, it puts them to work. Renders give the mood; made interactive, they also help people choose, compare and see what is still available.',
      },
    },
    FAQ_OWN,
    FAQ_WHO,
    FAQ_START,
  ],
}

/* ——— Branding (13 décembre 2026) ———
   Décision de Nathan, 13/12/2026 : le branding se vend en prestation. Il est
   dessiné par un designer de marque partenaire, celui qui a dessiné
   l'identité de NateSystem, puis appliqué par le studio au site et aux
   outils. Rien n'a encore été livré à un client : la page décrit ce qu'on
   fait, sans référence ni chiffre, sans délai ni prix. La seule preuve
   montrée est le site lui-même. */
export const BRANDING: Pillar = {
  key: 'branding',
  glyph: 12,
  iso: 'branding',
  path: { fr: '/fr/creation-identite-visuelle', en: '/branding' },
  meta: {
    title: {
      fr: 'Création d’identité visuelle et branding | NateSystem',
      en: 'Branding & Visual Identity Design in Tivat | NateSystem',
    },
    description: {
      fr: 'Logo, direction artistique, charte graphique, print, photo et vidéo, par un designer de marque, puis appliqués par le studio à votre site et à vos outils.',
      en: 'Logo, art direction, brand guidelines, print, photo and video, by a brand designer, then applied by the studio to your website and your tools.',
    },
  },
  serviceType: { fr: 'Création d’identité visuelle', en: 'Branding and visual identity design' },
  label: { fr: 'Branding · Logo · Charte graphique', en: 'Branding · Logo · Brand guidelines' },
  h1: {
    fr: ['Votre marque, ', 'du logo au dernier écran.'],
    en: ['Your brand, ', 'from the logo to the last screen.'],
  },
  sub: {
    fr: 'Un designer de marque dessine votre logo, votre direction artistique et votre charte graphique. Le studio les applique ensuite partout où vos clients vous voient : le site, les devis, les espaces clients, l’application de l’équipe.',
    en: 'A brand designer draws your logo, art direction and brand guidelines. The studio then applies them wherever your clients see you: the website, the quotes, the client spaces, the team app.',
  },
  answer: {
    fr: 'Le branding, c’est l’identité visuelle d’une entreprise : son logo, sa direction artistique, ses couleurs, ses typographies et les règles pour s’en servir, jusqu’aux supports imprimés, aux photos et aux vidéos. Chez NateSystem, studio basé à Tivat au Monténégro, l’identité est dessinée par un designer de marque, puis appliquée par le studio au site internet et aux outils qu’il construit, pour que tout ce que voient vos clients se ressemble.',
    en: 'Branding is a business’s visual identity: its logo, art direction, colours, typefaces and the rules for using them, down to print, photos and video. At NateSystem, a studio based in Tivat, Montenegro, the identity is drawn by a brand designer, then applied by the studio to the website and the tools it builds, so everything your clients see looks like one brand.',
  },
  updated: '2026-12-13',
  whoTitle: {
    fr: ['Pour les maisons ', 'dont l’image doit suivre le service.'],
    en: ['For businesses ', 'whose image must keep up with their service.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on dessine, ', 'puis ce qu’on applique.'],
    en: ['What we design, ', 'then what we apply.'],
  },
  forWho: [
    {
      title: { fr: 'Ceux qui se lancent', en: 'If you are starting out' },
      text: {
        fr: 'Une identité complète dès le départ, prête pour le site, les réseaux et le print.',
        en: 'A complete identity from day one, ready for the website, social media and print.',
      },
    },
    {
      title: { fr: 'Ceux dont l’image a pris du retard', en: 'If your image has fallen behind' },
      text: {
        fr: 'Le service a monté en gamme, le logo et les supports pas encore. On les remet au niveau.',
        en: 'Your service has moved upmarket, your logo and materials have not. We bring them up to level.',
      },
    },
    {
      title: { fr: 'Ceux dont chaque document est différent', en: 'If every document looks different' },
      text: {
        fr: 'Une police sur le devis, une autre sur le site, une troisième sur la carte. Avec une charte claire, tout se ressemble.',
        en: 'One font on the quote, another on the website, a third on the card. With clear guidelines, everything matches.',
      },
    },
  ],
  pain: {
    fr: 'Un client exigeant juge ce qu’il voit avant de vous parler : un site qui ne ressemble pas à la carte de visite, un devis dans la police par défaut, et il se demande si le service sera à la hauteur.',
    en: 'A demanding client judges what they see before they talk to you: a website that does not look like the business card, a quote in the default font, and they wonder whether the service will match.',
  },
  builds: [
    {
      title: { fr: 'Logo et direction artistique', en: 'Logo and art direction' },
      text: {
        fr: 'Le logo dessiné sur une grille, avec une version courte pour les petits formats, et la direction artistique qui donne le ton de toutes vos images.',
        en: 'The logo drawn on a grid, with a short version for small formats, and the art direction that sets the tone of all your images.',
      },
    },
    {
      title: { fr: 'La charte graphique', en: 'The brand guidelines' },
      text: {
        fr: 'Couleurs, typographies, marges, fonds autorisés et ce qu’on ne fait pas avec le logo, dans un document simple à suivre, par vous comme par vos prestataires.',
        en: 'Colours, typefaces, margins, allowed backgrounds and what not to do with the logo, in one simple document for you and your suppliers.',
      },
    },
    {
      title: { fr: 'L’animation', en: 'Animation' },
      text: {
        fr: 'Le logo et les éléments de la marque mis en mouvement, pour la vidéo, les réseaux et le site.',
        en: 'The logo and brand elements set in motion, for video, social media and the website.',
      },
    },
    {
      title: { fr: 'Le print', en: 'Print' },
      text: {
        fr: 'Carte de visite, flyer, affiche, prêts à partir chez l’imprimeur.',
        en: 'Business card, flyer, poster, ready for the printer.',
      },
    },
    {
      title: { fr: 'La photo et la vidéo', en: 'Photo and video' },
      text: {
        fr: 'Shooting et retouche, scénario, tournage et montage : des images de votre maison, dans la direction artistique de la marque.',
        en: 'Shooting and retouching, script, filming and editing: images of your business, in the brand’s art direction.',
      },
    },
    {
      title: { fr: 'Le site et les outils', en: 'The website and the tools' },
      text: {
        fr: 'L’identité appliquée par le studio au site internet, aux devis, aux factures et aux espaces de vos clients.',
        en: 'The identity applied by the studio to the website, quotes, invoices and your client spaces.',
      },
    },
  ],
  compare: {
    title: {
      fr: ['Un logo seul, ', 'ou une identité appliquée partout ?'],
      en: ['A logo on its own, ', 'or an identity applied everywhere?'],
    },
    marketLabel: { fr: 'Un logo seul', en: 'A logo on its own' },
    intro: {
      fr: 'Ce que vous recevez dans chaque cas, et qui l’applique ensuite à votre site et à vos outils.',
      en: 'What you get in each case, and who then applies it to your website and your tools.',
    },
    rows: [
      {
        criterion: { fr: 'Ce que vous recevez', en: 'What you get' },
        market: { fr: 'Un fichier de logo', en: 'A logo file' },
        custom: { fr: 'Le logo, les couleurs, les typographies et leurs règles', en: 'The logo, colours, typefaces and their rules' },
      },
      {
        criterion: { fr: 'Le site', en: 'The website' },
        market: { fr: 'À refaire à part', en: 'To be redone separately' },
        custom: { fr: 'Construit par le studio, aux couleurs de la charte', en: 'Built by the studio, in the brand’s colours' },
      },
      {
        criterion: { fr: 'Devis, factures, espaces clients', en: 'Quotes, invoices, client spaces' },
        market: { fr: 'Chacun à sa façon', en: 'Each one its own way' },
        custom: { fr: 'Aux couleurs de la marque, dans les outils construits par le studio', en: 'In the brand’s colours, inside the tools the studio builds' },
      },
      {
        criterion: { fr: 'Les supports du quotidien', en: 'Everyday materials' },
        market: { fr: 'À inventer à chaque fois', en: 'Made up each time' },
        custom: { fr: 'Cartes de visite, flyers, posts, prêts à servir', en: 'Business cards, flyers, posts, ready to use' },
      },
    ],
  },
  faq: [
    {
      q: { fr: 'Qui dessine l’identité ?', en: 'Who designs the identity?' },
      a: {
        fr: 'Un designer de marque avec qui le studio travaille, qui dessine des logos et des identités visuelles depuis plus de sept ans. C’est lui qui a dessiné l’identité de NateSystem, celle que vous voyez sur ce site. Le studio l’applique ensuite au site et aux outils.',
        en: 'A brand designer the studio works with, who has been designing logos and visual identities for more than seven years. He designed NateSystem’s identity, the one you see on this site. The studio then applies it to the website and the tools.',
      },
    },
    {
      q: { fr: 'Le branding se commande-t-il sans le site ?', en: 'Can we order the branding without the website?' },
      a: {
        fr: 'Oui, les deux se commandent séparément. Faits ensemble, l’identité est pensée dès le départ pour l’écran.',
        en: 'Yes, they can be ordered separately. Done together, the identity is designed for the screen from the start.',
      },
    },
    {
      q: { fr: 'Gardez-vous notre logo actuel ?', en: 'Do you keep our current logo?' },
      a: {
        fr: 'S’il tient encore, on le garde et on construit la charte autour. Sinon, on vous le dit et on propose de le redessiner.',
        en: 'If it still holds up, we keep it and build the guidelines around it. If not, we tell you and offer to redraw it.',
      },
    },
    FAQ_WHERE,
    FAQ_START,
  ],
  related: [
    {
      href: { fr: '/fr/creation-site-internet-sur-mesure', en: '/web-design-development' },
      title: { fr: 'Création de site internet sur mesure', en: 'Web design and development' },
    },
  ],
}

/** L'ordre du menu « Ce qu'on construit ». */
export const CAPABILITIES: Pillar[] = [APPS, PLATFORMS, SOFTWARE, WEBSITES, VIZ3D, BRANDING]

/**
 * Le menu « Ce qu'on construit » (panneau du menu, menu mobile, pied de page).
 * Le hongrois n'a pas ces pages : il mène aux pages anglaises, comme les
 * secteurs (lib/sectors.ts, sectorHref).
 */
export type BuildItem = {
  key: string
  glyph: number
  name: Record<'fr' | 'en' | 'hu', string>
  line: Record<'fr' | 'en' | 'hu', string>
  path: { fr: string; en: string }
}

export const BUILD_LIST: BuildItem[] = [
  {
    key: 'apps',
    glyph: 7,
    name: { fr: 'Applications', en: 'Apps', hu: 'Alkalmazások' },
    line: {
      fr: 'Pour vos clients, vos équipes et vos partenaires, sur ordinateur et sur téléphone.',
      en: 'For your clients, your team and your partners, on desktop and on mobile.',
      hu: 'Ügyfeleinek, csapatának és partnereinek, számítógépen és telefonon.',
    },
    path: APPS.path,
  },
  {
    key: 'platforms',
    glyph: 8,
    name: { fr: 'Plateformes', en: 'Platforms', hu: 'Platformok' },
    line: {
      fr: 'Portails clients, espaces propriétaires, plateformes de réservation et de partenaires.',
      en: 'Client portals, owner spaces, booking and partner platforms.',
      hu: 'Ügyfélportálok, tulajdonosi felületek, foglalási és partnerplatformok.',
    },
    path: PLATFORMS.path,
  },
  {
    key: 'software',
    glyph: 9,
    name: { fr: 'Logiciels métier', en: 'Business software', hu: 'Üzleti szoftverek' },
    line: {
      fr: 'Le logiciel qui fait tourner votre maison : demandes, plannings, stocks, facturation.',
      en: 'The software that runs your business: requests, rotas, stock, invoicing.',
      hu: 'A szoftver, amely a vállalkozását működteti: kérések, beosztások, készlet, számlázás.',
    },
    path: SOFTWARE.path,
  },
  {
    key: 'websites',
    glyph: 10,
    name: { fr: 'Sites internet', en: 'Websites', hu: 'Weboldalak' },
    line: {
      fr: 'Rapides, en plusieurs langues, reliés à vos demandes.',
      en: 'Fast, multilingual, connected to your enquiries.',
      hu: 'Gyorsak, többnyelvűek, összekötve a beérkező kérésekkel.',
    },
    path: WEBSITES.path,
  },
  {
    key: '3d',
    glyph: 11,
    name: { fr: 'Visualisation 3D', en: '3D visualization', hu: '3D vizualizáció' },
    line: {
      fr: 'Vos rendus 3D, interactifs : on survole un étage, on entre, on choisit.',
      en: 'Your 3D renders, interactive: hover a floor, step in, choose.',
      hu: 'A projektje interaktív 3D-ben: körbejárható, megérinthető, választható.',
    },
    path: VIZ3D.path,
  },
  {
    key: 'branding',
    glyph: 12,
    name: { fr: 'Branding', en: 'Branding', hu: 'Arculattervezés' },
    line: {
      fr: 'Logo, direction artistique, charte graphique, appliqués à votre site et à vos outils.',
      en: 'Logo, art direction, brand guidelines, applied to your website and your tools.',
      hu: 'Logó, arculati irány, arculati kézikönyv, a weboldalán és az eszközeiben alkalmazva.',
    },
    path: BRANDING.path,
  },
]

/** Le lien d'un type de développement, dans la langue affichée. */
export function buildHref(item: BuildItem, lang: 'fr' | 'en' | 'hu'): string {
  return lang === 'fr' ? item.path.fr : item.path.en
}
