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

const ROW_BEST = (market: { fr: string; en: string; hu: string }, custom: { fr: string; en: string; hu: string }) => ({
  criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when', hu: 'A jobb választás, ha' },
  market,
  custom,
})

const FAQ_DIFF = {
  q: {
    fr: 'Application, logiciel, plateforme : quelle différence ?',
    en: 'App, software, platform: what is the difference?',
    hu: 'Alkalmazás, szoftver, platform: mi a különbség?',
  },
  a: {
    fr: 'Un logiciel métier sert d’abord votre équipe, en interne. Une application est souvent utilisée par vos clients ou sur le terrain. Une plateforme réunit plusieurs parties : clients, équipes et partenaires. Dans les faits, on construit souvent un peu des trois, et l’audit dit par où commencer.',
    en: 'Business software serves your team first, internally. An app is often used by your clients or in the field. A platform brings several parties together: clients, team and partners. In practice we often build a bit of all three, and the audit tells you where to start.',
    hu: 'Az üzleti szoftver elsősorban a csapatát szolgálja, belső használatra. Az alkalmazást gyakran az ügyfelei használják, vagy a csapata a terepen. A platform több felet hoz össze: ügyfeleket, csapatot és partnereket. A gyakorlatban sokszor mindháromból építünk egy keveset, és az audit megmutatja, hol érdemes kezdeni.',
  },
}

export const APPS: Pillar = {
  key: 'apps',
  glyph: 7,
  mock: {
    kind: 'phone',
    src: { fr: '/showcase/app-team-fr.jpg', en: '/showcase/app-team-en.jpg' },
    alt: { fr: 'Application mobile : le tableau de bord du jour, démo', en: 'Mobile app: today’s dashboard, demo', hu: 'Mobilalkalmazás: a mai nap irányítópultja, demó' },
    caption: { fr: 'Démo interactive · données fictives', en: 'Interactive demo · sample data', hu: 'Interaktív demó · fiktív adatok' },
    ratio: '390 / 760',
    /* Nathan, 02/12/2026 : « que les visiteurs puissent jouer avec l'application ». */
    live: true,
  },
  path: { fr: '/fr/application-web-sur-mesure', en: '/app-development', hu: '/hu/alkalmazasfejlesztes' },
  meta: {
    title: {
      fr: 'Développement d’application sur mesure | NateSystem',
      en: 'Custom App Development Studio in Tivat | NateSystem',
      hu: 'Egyedi alkalmazásfejlesztés | NateSystem',
    },
    description: {
      fr: 'Applications sur mesure pour vos clients, vos équipes et vos partenaires, sur ordinateur et sur téléphone. Studio de développement à Tivat. Le code est à vous.',
      en: 'Custom apps for your clients, your team and your partners, on desktop and on mobile. A development studio in Tivat, Montenegro. You own the code.',
      hu: 'Egyedi alkalmazások az ügyfeleinek, a csapatának és a partnereinek, számítógépen és telefonon. Fejlesztőstúdió Tivatban, Montenegróban. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Développement d’application sur mesure', en: 'Custom app development', hu: 'Egyedi alkalmazásfejlesztés' },
  label: { fr: 'Applications · Ordinateur · Téléphone', en: 'Apps · Desktop · Mobile', hu: 'Alkalmazások · Számítógép · Telefon' },
  h1: {
    fr: ['Une application sur mesure, ', 'pensée pour ceux qui l’utilisent.'],
    en: ['A custom app, ', 'built for the people who use it.'],
    hu: ['Egyedi alkalmazás, ', 'azokra szabva, akik használják.'],
  },
  sub: {
    fr: 'Une application pour vos clients, vos équipes sur le terrain ou vos partenaires. Elle suit votre façon de travailler au lieu de vous imposer la sienne. Codée à Tivat, et le code vous appartient.',
    en: 'An app for your clients, your field team or your partners. It follows the way you work instead of imposing its own. Coded in Tivat, and you own the code.',
    hu: 'Alkalmazás az ügyfeleinek, a terepen dolgozó csapatának vagy a partnereinek. Az Ön munkamódjához igazodik, ahelyett hogy a sajátját kényszerítené Önre. Tivatban kódolva, és a kód az Öné.',
  },
  answer: {
    fr: 'Une application sur mesure est construite pour ceux qui l’utilisent, clients, équipe sur le terrain ou partenaires, sur ordinateur et sur téléphone, et elle suit la façon dont l’entreprise travaille déjà. NateSystem conçoit et code des applications sur mesure à Tivat, au Monténégro, avec une spécialité : le yachting, la conciergerie de luxe, la gestion de villas et l’hôtellerie. Le code appartient au client.',
    en: 'A custom app is built for the people who use it, whether clients, a field team or partners, on desktop and on mobile, and it follows the way the business already works. NateSystem designs and codes custom apps in Tivat, Montenegro, with a speciality in yachting, luxury concierge, villa management and hospitality. The client owns the code.',
    hu: 'Az egyedi alkalmazás azoknak készül, akik használják, legyenek azok ügyfelek, terepen dolgozó csapat vagy partnerek, számítógépen és telefonon, és ahhoz igazodik, ahogyan a vállalkozás már most is dolgozik. A NateSystem Tivatban, Montenegróban tervez és kódol egyedi alkalmazásokat, szakterülete a jachtozás, a luxus concierge-szolgáltatás, a villakezelés és a vendéglátás. A kód az ügyfélé.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Une application ', 'pour chacun de vos publics.'],
    en: ['An app ', 'for each of your audiences.'],
    hu: ['Alkalmazás ', 'minden célcsoportjának.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'de l’idée à la mise en ligne.'],
    en: ['What we build, ', 'from idea to launch.'],
    hu: ['Amit építünk, ', 'az ötlettől az indulásig.'],
  },
  forWho: [
    {
      title: { fr: 'Vos clients', en: 'Your clients', hu: 'Az ügyfelei' },
      text: {
        fr: 'Réserver, suivre une demande, voir ce qu’ils ont payé : une application à votre nom, qui prolonge le service que vous leur offrez.',
        en: 'Book, follow a request, see what they have paid: an app in your name that extends the service you give them.',
        hu: 'Foglalni, követni egy kérést, látni, mit fizettek már ki: egy az Ön nevét viselő alkalmazás, amely továbbviszi azt a szolgáltatást, amelyet nekik nyújt.',
      },
    },
    {
      title: { fr: 'Vos équipes', en: 'Your team', hu: 'A csapata' },
      text: {
        fr: 'Les tâches du jour, les check-in avec photos, les validations : depuis le téléphone, sur le terrain ou à bord.',
        en: 'Today’s tasks, check-ins with photos, approvals: from a phone, in the field or on board.',
        hu: 'A napi feladatok, a fotókkal dokumentált check-inek, a jóváhagyások: telefonról, a terepen vagy a fedélzeten.',
      },
    },
    {
      title: { fr: 'Vos partenaires', en: 'Your partners', hu: 'A partnerei' },
      text: {
        fr: 'Prestataires, chauffeurs, propriétaires : chacun voit ce qui le concerne, et rien d’autre.',
        en: 'Suppliers, drivers, owners: each sees what concerns them, and nothing else.',
        hu: 'Beszállítók, sofőrök, tulajdonosok: mindenki azt látja, ami rá tartozik, és semmi mást.',
      },
    },
  ],
  pain: {
    fr: 'Une application achetée toute faite vous oblige à travailler comme elle. Une application montée avec trois outils no-code finit souvent par casser au moment où l’activité décolle. Entre les deux, il y a l’application construite pour votre façon de faire, qui grandit avec vous.',
    en: 'An off-the-shelf app makes you work its way. An app assembled from three no-code tools often breaks just as the business takes off. In between, there is the app built for the way you work, which grows with you.',
    hu: 'Egy dobozos alkalmazás a saját működését kényszeríti Önre. Egy három no-code eszközből összerakott alkalmazás gyakran épp akkor mondja fel a szolgálatot, amikor az üzlet beindul. A kettő között ott van az Ön munkamódjára épített alkalmazás, amely Önnel együtt nő.',
  },
  builds: [
    {
      title: { fr: 'Le cadrage', en: 'Scoping', hu: 'Az igényfelmérés' },
      text: {
        fr: 'On part de vos utilisateurs : qui ouvre l’application, pour faire quoi, à quel moment. On l’écrit avant de coder.',
        en: 'We start from your users: who opens the app, to do what, and when. We write it down before coding.',
        hu: 'A felhasználóiból indulunk ki: ki nyitja meg az alkalmazást, mit akar vele csinálni, és mikor. Mindezt a kódolás előtt leírjuk.',
      },
    },
    {
      title: { fr: 'Les écrans', en: 'The screens', hu: 'A képernyők' },
      text: {
        fr: 'Des écrans simples, à vos couleurs, montrés aux personnes qui s’en serviront avant d’être finis.',
        en: 'Simple screens, in your colours, shown to the people who will use them before they are finished.',
        hu: 'Egyszerű képernyők, az Ön színeiben, amelyeket még elkészültük előtt megmutatunk azoknak, akik használni fogják őket.',
      },
    },
    {
      title: { fr: 'Ordinateur et téléphone', en: 'Desktop and mobile', hu: 'Számítógép és telefon' },
      text: {
        fr: 'La même application sur ordinateur, tablette et téléphone, pour le bureau comme pour le terrain.',
        en: 'The same app on desktop, tablet and phone, for the office and for the field.',
        hu: 'Ugyanaz az alkalmazás számítógépen, táblagépen és telefonon, az irodának és a terepnek egyaránt.',
      },
    },
    {
      title: { fr: 'Les comptes et les accès', en: 'Accounts and access', hu: 'Fiókok és hozzáférések' },
      text: {
        fr: 'Chaque personne a son compte et voit ce qui la concerne : client, équipe, partenaire, direction.',
        en: 'Everyone has an account and sees what concerns them: client, team, partner, management.',
        hu: 'Mindenkinek saját fiókja van, és azt látja, ami rá tartozik: ügyfél, csapat, partner, vezetőség.',
      },
    },
    {
      title: { fr: 'Les notifications', en: 'Notifications', hu: 'Értesítések' },
      text: {
        fr: 'Un e-mail ou un message au bon moment : une demande reçue, une tâche à faire, un paiement attendu.',
        en: 'An email or a message at the right time: a request received, a task to do, a payment due.',
        hu: 'Egy e-mail vagy egy üzenet a megfelelő pillanatban: beérkezett egy kérés, el kell végezni egy feladatot, esedékes egy fizetés.',
      },
    },
    {
      title: { fr: 'Après la mise en ligne', en: 'After launch', hu: 'Az indulás után' },
      text: {
        fr: 'On reste là : corrections, évolutions et nouvelles fonctions, au rythme de votre activité.',
        en: 'We stay on: fixes, changes and new features, at the pace of your business.',
        hu: 'Ön mellett maradunk: javítások, módosítások és új funkciók, a vállalkozása ritmusában.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Une application toute faite ou un outil no-code peuvent suffire, et l’audit vous le dira. Le sur mesure se justifie quand l’application fait partie de l’expérience que vous offrez.',
      en: 'An off-the-shelf app or a no-code tool may be enough, and the audit will tell you so. Custom makes sense when the app is part of the experience you offer.',
      hu: 'Egy dobozos alkalmazás vagy egy no-code eszköz is elég lehet, és az audit ezt meg is mondja. Az egyedi fejlesztés akkor indokolt, ha az alkalmazás része annak az élménynek, amelyet Ön nyújt.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      ROW_CHANGE,
      ROW_BEST(
        { fr: 'Votre besoin est standard', en: 'Your need is standard', hu: 'Az igénye szokványos' },
        { fr: 'L’application fait partie de votre service', en: 'The app is part of your service', hu: 'Az alkalmazás része a szolgáltatásának' }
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
    alt: { fr: 'Espace propriétaire d’une conciergerie de villas, démo', en: 'Owner space of a villa concierge company, demo', hu: 'Egy villakoncierge-cég tulajdonosi felülete, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    host: 'owners.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/plateforme-sur-mesure', en: '/platform-development', hu: '/hu/platformfejlesztes' },
  meta: {
    title: {
      fr: 'Développement de plateforme sur mesure | NateSystem',
      en: 'Custom Platform Development in Tivat | NateSystem',
      hu: 'Egyedi platformfejlesztés | NateSystem',
    },
    description: {
      fr: 'Portails clients, espaces propriétaires, plateformes de réservation ou de partenaires, codés sur mesure à Tivat. Le code vous appartient.',
      en: 'Client portals, owner spaces, booking and partner platforms, coded to measure in Tivat, Montenegro. You own the code.',
      hu: 'Ügyfélportálok, tulajdonosi felületek, foglalási és partnerplatformok, egyedileg kódolva Tivatban, Montenegróban. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Développement de plateforme sur mesure', en: 'Custom platform development', hu: 'Egyedi platformfejlesztés' },
  label: { fr: 'Portails · Réservation · Partenaires', en: 'Portals · Booking · Partners', hu: 'Portálok · Foglalás · Partnerek' },
  h1: {
    fr: ['Une plateforme sur mesure, ', 'qui réunit clients, équipes et partenaires.'],
    en: ['A custom platform ', 'that brings clients, team and partners together.'],
    hu: ['Egyedi platform, ', 'amely összehozza az ügyfeleket, a csapatot és a partnereket.'],
  },
  sub: {
    fr: 'Quand plusieurs personnes travaillent sur la même demande, la même réservation ou le même bien, chacune a sa porte d’entrée et voit ce qui la concerne. Codée à Tivat, et elle vous appartient.',
    en: 'When several people work on the same request, booking or property, each has their own way in and sees what concerns them. Coded in Tivat, and it is yours.',
    hu: 'Ha többen dolgoznak ugyanazon a kérésen, foglaláson vagy ingatlanon, mindenkinek saját belépési pontja van, és azt látja, ami rá tartozik. Tivatban kódolva, és az Öné.',
  },
  answer: {
    fr: 'Une plateforme sur mesure donne à chaque personne qui travaille sur la même demande, la même réservation ou le même bien sa propre porte d’entrée : clients, propriétaires, partenaires et équipe voient chacun ce qui les concerne. NateSystem conçoit et code des espaces clients, des espaces propriétaires et des plateformes partenaires à Tivat, au Monténégro, aux couleurs et au nom du client. Le code et les données lui appartiennent.',
    en: 'A custom platform gives each person working on the same request, booking or property their own way in: clients, owners, partners and the team each see what concerns them. NateSystem designs and codes client portals, owner spaces and partner platforms in Tivat, Montenegro, in the client’s colours and name. The client owns the code and the data.',
    hu: 'Az egyedi platform mindenkinek, aki ugyanazon a kérésen, foglaláson vagy ingatlanon dolgozik, saját belépési pontot ad: az ügyfelek, a tulajdonosok, a partnerek és a csapat mind azt látják, ami rájuk tartozik. A NateSystem Tivatban, Montenegróban tervez és kódol ügyfélportálokat, tulajdonosi felületeket és partnerplatformokat, az ügyfél színeiben és nevével. A kód és az adatok az ügyfélé.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Chacun sa porte d’entrée, ', 'une seule plateforme.'],
    en: ['Everyone has their own way in, ', 'one platform.'],
    hu: ['Mindenkinek saját belépési pont, ', 'egyetlen platform.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'pièce par pièce.'],
    en: ['What we build, ', 'piece by piece.'],
    hu: ['Amit építünk, ', 'elemről elemre.'],
  },
  forWho: [
    {
      title: { fr: 'Les portails clients', en: 'Client portals', hu: 'Ügyfélportálok' },
      text: {
        fr: 'Le client suit sa demande, voit ses documents et ce qu’il a payé, sans écrire pour savoir où ça en est.',
        en: 'The client follows their request and sees their documents and what they have paid, without writing to ask where things stand.',
        hu: 'Az ügyfél követi a kérését, látja a dokumentumait és azt, amit kifizetett, anélkül hogy üzenetben kellene rákérdeznie, hol tart az ügye.',
      },
    },
    {
      title: { fr: 'Les espaces propriétaires', en: 'Owner spaces', hu: 'Tulajdonosi felületek' },
      text: {
        fr: 'Le propriétaire d’un bien ou d’un yacht voit ses relevés et ses documents, et valide ce qui doit l’être.',
        en: 'The owner of a property or a yacht sees their statements and documents, and approves what needs approving.',
        hu: 'Egy ingatlan vagy egy jacht tulajdonosa látja a kimutatásait és a dokumentumait, és jóváhagyja, amit jóvá kell hagynia.',
      },
    },
    {
      title: { fr: 'Les plateformes de partenaires', en: 'Partner platforms', hu: 'Partnerplatformok' },
      text: {
        fr: 'Prestataires et partenaires reçoivent leur mission sans voir vos clients ni vos marges.',
        en: 'Suppliers and partners receive their assignment without seeing your clients or your margins.',
        hu: 'A beszállítók és a partnerek megkapják a feladatukat, anélkül hogy látnák az ügyfeleit vagy az árréseit.',
      },
    },
  ],
  pain: {
    fr: 'Une plateforme du marché affiche sa marque, applique ses règles et facture chaque utilisateur. Vos clients passent par chez elle, et la relation avec eux aussi. Une plateforme à vous garde votre nom, vos règles et vos clients.',
    en: 'A marketplace platform shows its own brand, applies its own rules and charges for every user. Your clients go through it, and so does your relationship with them. A platform of your own keeps your name, your rules and your clients.',
    hu: 'Egy piacon kapható platform a saját márkáját mutatja, a saját szabályait alkalmazza, és minden felhasználó után díjat számol fel. Az ügyfelei rajta keresztül érik el Önt, és a velük való kapcsolata is rajta keresztül zajlik. Egy saját platform megőrzi az Ön nevét, a szabályait és az ügyfeleit.',
  },
  builds: [
    {
      title: { fr: 'Les rôles et les accès', en: 'Roles and access', hu: 'Szerepkörök és hozzáférések' },
      text: {
        fr: 'Client, équipe, propriétaire, partenaire : chacun a ses droits, et rien ne fuit d’un espace à l’autre.',
        en: 'Client, team, owner, partner: each has their own rights, and nothing leaks from one space to another.',
        hu: 'Ügyfél, csapat, tulajdonos, partner: mindenkinek megvannak a saját jogosultságai, és semmi sem szivárog át egyik felületről a másikra.',
      },
    },
    {
      title: { fr: 'Vos couleurs, votre nom', en: 'Your colours, your name', hu: 'Az Ön színei, az Ön neve' },
      text: {
        fr: 'Chaque espace est à votre marque. Vos clients restent chez vous.',
        en: 'Every space carries your brand. Your clients stay with you.',
        hu: 'Minden felület az Ön márkáját viseli. Az ügyfelei Önnél maradnak.',
      },
    },
    {
      title: { fr: 'Les demandes et les réservations', en: 'Requests and bookings', hu: 'Kérések és foglalások' },
      text: {
        fr: 'Une demande entre une fois et suit son chemin : devis, validation, réalisation, facture.',
        en: 'A request comes in once and follows its path: quote, approval, delivery, invoice.',
        hu: 'Egy kérés egyszer érkezik be, és végigjárja a saját útját: árajánlat, jóváhagyás, teljesítés, számla.',
      },
    },
    {
      title: { fr: 'Le suivi des paiements', en: 'Payment tracking', hu: 'A fizetések követése' },
      text: {
        fr: 'Ce qui est payé, ce qui reste dû et pour quand, visible par ceux qui doivent le voir.',
        en: 'What is paid, what is still due and by when, visible to those who need to see it.',
        hu: 'Mi van kifizetve, mi esedékes még és mikorra, azok számára láthatóan, akiknek látniuk kell.',
      },
    },
    {
      title: { fr: 'Les documents', en: 'Documents', hu: 'Dokumentumok' },
      text: {
        fr: 'Contrats, relevés et factures rangés au bon endroit, avec leur statut.',
        en: 'Contracts, statements and invoices filed in the right place, with their status.',
        hu: 'Szerződések, kimutatások és számlák a megfelelő helyen, az állapotukkal együtt.',
      },
    },
    {
      title: { fr: 'Les messages et les notifications', en: 'Messages and notifications', hu: 'Üzenetek és értesítések' },
      text: {
        fr: 'Chacun est prévenu de ce qui le concerne, sans fil WhatsApp à suivre.',
        en: 'Everyone is told what concerns them, with no WhatsApp thread to follow.',
        hu: 'Mindenki értesítést kap arról, ami rá tartozik, anélkül hogy egy WhatsApp-szálat kellene követnie.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Pour beaucoup d’activités, une plateforme du marché fait le travail, et l’audit vous le dira. La vôtre se justifie quand la relation avec vos clients est ce que vous vendez.',
      en: 'For many businesses a marketplace platform does the job, and the audit will tell you so. Your own makes sense when the relationship with your clients is what you sell.',
      hu: 'Sok vállalkozásnak egy piacon kapható platform is megfelel, és az audit ezt meg is mondja. A saját platform akkor indokolt, ha az ügyfeleivel való kapcsolat az, amit Ön elad.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      {
        criterion: { fr: 'La marque que voient vos clients', en: 'The brand your clients see', hu: 'A márka, amelyet az ügyfelei látnak' },
        market: { fr: 'La leur', en: 'Theirs', hu: 'Az övék' },
        custom: { fr: 'La vôtre', en: 'Yours', hu: 'Az Öné' },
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
    alt: { fr: 'Logiciel métier : le tableau de bord du jour, démo', en: 'Business software: today’s dashboard, demo', hu: 'Üzleti szoftver: a mai nap irányítópultja, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-gestion-sur-mesure', en: '/custom-software-development', hu: '/hu/egyedi-szoftverfejlesztes' },
  meta: {
    title: {
      fr: 'Développement de logiciel métier sur mesure | NateSystem',
      en: 'Custom Software Development Studio in Tivat | NateSystem',
      hu: 'Egyedi szoftverfejlesztés vállalkozásoknak | NateSystem',
    },
    description: {
      fr: 'Le logiciel qui fait tourner votre maison : demandes, plannings, stocks et facturation au même endroit. Codé sur mesure à Tivat. Le code vous appartient.',
      en: 'The software that runs your business: requests, rotas, stock and invoicing in one place. Coded to measure in Tivat, Montenegro. You own the code.',
      hu: 'A szoftver, amely a vállalkozását működteti: kérések, beosztás, készlet és számlázás egy helyen. Egyedileg kódolva Tivatban, Montenegróban. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Développement de logiciel métier sur mesure', en: 'Custom software development', hu: 'Egyedi üzleti szoftver fejlesztése' },
  label: { fr: 'Logiciel métier · Outils internes · Données', en: 'Business software · Internal tools · Data', hu: 'Üzleti szoftver · Belső eszközök · Adatok' },
  h1: {
    fr: ['Le logiciel métier ', 'qui suit votre façon de travailler.'],
    en: ['Business software ', 'that follows the way you work.'],
    hu: ['Üzleti szoftver, ', 'amely az Ön munkamódjához igazodik.'],
  },
  sub: {
    fr: 'Tableurs, fils WhatsApp, logiciels qui ne se parlent pas : on réunit ce qui fait tourner votre maison dans un seul outil, construit pour elle. Vous saisissez une fois, toute l’équipe suit.',
    en: 'Spreadsheets, WhatsApp threads, tools that don’t talk to each other: we bring what runs your business into one tool, built for it. Enter it once, the whole team follows.',
    hu: 'Táblázatok, WhatsApp-szálak, egymással nem beszélő szoftverek: mindazt, ami a vállalkozását működteti, egyetlen, rá szabott eszközbe hozzuk össze. Egyszer rögzíti, és az egész csapat követi.',
  },
  answer: {
    fr: 'Un logiciel métier sur mesure réunit ce qui fait tourner une entreprise, souvent des tableurs, des fils WhatsApp et des logiciels qui ne se parlent pas, dans un seul outil construit pour elle : demandes, plannings, pointage, stocks, facturation et tableaux de bord. NateSystem le conçoit et le code à Tivat, au Monténégro. L’information est saisie une fois et toute l’équipe travaille à partir d’elle ; le code et les données appartiennent à l’entreprise.',
    en: 'Custom business software brings what runs a company, often spreadsheets, WhatsApp threads and tools that don’t talk to each other, into one tool built for it: requests, rotas, clock-in, stock, invoicing and dashboards. NateSystem designs and codes it in Tivat, Montenegro. Information is entered once and the whole team works from it, and the company owns the code and the data.',
    hu: 'Az egyedi üzleti szoftver mindazt, ami egy vállalkozást működtet, és ami gyakran táblázatokban, WhatsApp-szálakban és egymással nem beszélő szoftverekben él, egyetlen, rá szabott eszközbe hozza össze: kérések, beosztás, munkaidő-nyilvántartás, készlet, számlázás és irányítópultok. A NateSystem Tivatban, Montenegróban tervezi és kódolja. Az információt egyszer rögzítik, és az egész csapat abból dolgozik; a kód és az adatok a vállalkozásé.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Un seul outil, ', 'pour toute la maison.'],
    en: ['One tool ', 'for the whole business.'],
    hu: ['Egyetlen eszköz ', 'az egész vállalkozásnak.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'autour de votre activité.'],
    en: ['What we build, ', 'around your business.'],
    hu: ['Amit építünk, ', 'a vállalkozása köré.'],
  },
  forWho: [
    {
      title: { fr: 'La direction', en: 'Management', hu: 'A vezetőség' },
      text: {
        fr: 'Les chiffres et l’état du jour sans avoir à les demander à trois personnes.',
        en: 'Today’s figures and status without asking three people for them.',
        hu: 'A napi számok és a pillanatnyi helyzet, anélkül hogy három embert kellene megkérdeznie.',
      },
    },
    {
      title: { fr: 'Les équipes', en: 'The team', hu: 'A csapat' },
      text: {
        fr: 'Les tâches, les plannings et les check-in au même endroit, sur ordinateur ou sur téléphone.',
        en: 'Tasks, rotas and check-ins in one place, on a computer or a phone.',
        hu: 'A feladatok, a beosztás és a check-inek egy helyen, számítógépen vagy telefonon.',
      },
    },
    {
      title: { fr: 'La comptabilité', en: 'Accounting', hu: 'A könyvelés' },
      text: {
        fr: 'Factures et dépenses classées au fil de l’eau, plutôt que reconstruites en fin de mois.',
        en: 'Invoices and expenses filed as they happen, rather than rebuilt at month end.',
        hu: 'A számlák és a kiadások folyamatosan a helyükre kerülnek, ahelyett hogy a hónap végén kellene utólag összerakni őket.',
      },
    },
  ],
  pain: {
    fr: 'Dans la plupart des maisons, l’essentiel vit dans des tableurs, des fils WhatsApp et la mémoire d’une ou deux personnes. À l’Institut des Chartreux, à Lyon, neuf tableurs ont été remplacés par un seul outil, et l’équipe rapporte 40 heures par mois rendues.',
    en: 'In most businesses, what matters lives in spreadsheets, WhatsApp threads and the memory of one or two people. At the Institut des Chartreux in Lyon, nine spreadsheets were replaced by a single tool, and the team reports 40 hours a month given back.',
    hu: 'A legtöbb vállalkozásnál a lényeg táblázatokban, WhatsApp-szálakban és egy-két ember fejében él. A lyoni Institut des Chartreux-nál kilenc táblázatot váltott fel egyetlen eszköz, és a csapat beszámolója szerint havi 40 órát nyertek vissza.',
  },
  builds: [
    {
      title: { fr: 'Les demandes et le suivi', en: 'Requests and follow-up', hu: 'Kérések és követés' },
      text: {
        fr: 'Toutes les demandes dans une liste, chacune avec un responsable et son statut.',
        en: 'Every request in one list, each with an owner and a status.',
        hu: 'Minden kérés egy listában, mindegyiknek van felelőse és állapota.',
      },
    },
    {
      title: { fr: 'Les plannings et le pointage', en: 'Rotas and clock-in', hu: 'Beosztás és munkaidő-nyilvántartás' },
      text: {
        fr: 'Qui travaille quand, qui est arrivé, sur un seul planning qui suit chaque changement.',
        en: 'Who works when and who has arrived, on one rota that follows every change.',
        hu: 'Ki mikor dolgozik, ki érkezett meg, egyetlen beosztásban, amely minden változást követ.',
      },
    },
    {
      title: { fr: 'Les stocks', en: 'Stock', hu: 'Készlet' },
      text: {
        fr: 'Ce qui entre, ce qui sort, ce qui manque, sans inventaire refait à la main.',
        en: 'What comes in, what goes out, what is missing, with no inventory redone by hand.',
        hu: 'Mi érkezik, mi fogy, mi hiányzik, kézzel újra elvégzett leltár nélkül.',
      },
    },
    {
      title: { fr: 'La facturation', en: 'Invoicing', hu: 'Számlázás' },
      text: {
        fr: 'Les factures partent de l’outil, avec votre numérotation, sans ressaisie.',
        en: 'Invoices go out from the tool, with your numbering, with nothing retyped.',
        hu: 'A számlák az eszközből mennek ki, az Ön számozásával, újragépelés nélkül.',
      },
    },
    {
      title: { fr: 'Les tableaux de bord', en: 'Dashboards', hu: 'Irányítópultok' },
      text: {
        fr: 'Les chiffres qui comptent pour vous, à jour, sans export vers un tableur.',
        en: 'The figures that matter to you, up to date, with no export to a spreadsheet.',
        hu: 'Az Önnek fontos számok, naprakészen, táblázatba exportálás nélkül.',
      },
    },
    {
      title: { fr: 'Les tâches qui se font seules', en: 'Tasks that run themselves', hu: 'Maguktól futó feladatok' },
      text: {
        fr: 'Relances, rappels et comptes rendus partent au bon moment. Une personne valide.',
        en: 'Reminders, follow-ups and reports go out at the right time. A person approves.',
        hu: 'Utánkövető üzenetek, emlékeztetők és összefoglalók a megfelelő pillanatban mennek ki. Egy ember hagyja jóvá őket.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Il existe de bons logiciels prêts à l’emploi. Si l’un d’eux couvre ce que vous faites, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand votre façon de travailler ne rentre pas dans leurs cases.',
      en: 'There are good ready-made software packages. If one of them covers what you do, take it: the audit will tell you so. Custom makes sense when the way you work does not fit their boxes.',
      hu: 'Léteznek jó, azonnal használható szoftverek. Ha valamelyik lefedi, amit Ön csinál, válassza azt: az audit ezt meg is mondja. Az egyedi fejlesztés akkor indokolt, ha az Ön munkamódja nem fér bele a kereteikbe.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      ROW_CHANGE,
      ROW_BEST(
        { fr: 'Votre activité suit le modèle standard', en: 'Your business follows the standard model', hu: 'A vállalkozása a szokásos modellt követi' },
        { fr: 'Votre service est ce qui vous distingue', en: 'Your service is what sets you apart', hu: 'A szolgáltatása az, ami megkülönbözteti' }
      ),
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner les logiciels que nous utilisons déjà ?', en: 'Do we have to drop the software we already use?', hu: 'Le kell mondanunk a már használt szoftvereinkről?' },
      a: {
        fr: 'Non. On part de ce que vous avez : certaines maisons gardent leur comptabilité ou leur outil de réservation, d’autres remplacent des tableurs et des fils WhatsApp. L’audit décide de ce qu’on garde.',
        en: 'No. We start from what you have. Some businesses keep their accounting or booking tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
        hu: 'Nem. Abból indulunk ki, ami már megvan: egyes vállalkozások megtartják a könyvelési vagy a foglalási eszközüket, mások táblázatokat és WhatsApp-szálakat váltanak ki. Az audit dönti el, mi marad.',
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
    src: { fr: '/showcase/site-natesystem-fr.jpg', en: '/showcase/site-natesystem-en.jpg', hu: '/showcase/site-natesystem-hu.jpg' },
    alt: { fr: 'Le site natesystem.com, codé par le studio', en: 'The natesystem.com website, coded by the studio', hu: 'A natesystem.com weboldal, a stúdió kódolta' },
    caption: { fr: 'Ce site, codé par le studio', en: 'This website, coded by the studio', hu: 'Ez a weboldal, a stúdió kódolta' },
    host: 'natesystem.com',
    ratio: '1440 / 900',
  },
  path: { fr: '/fr/creation-site-internet-sur-mesure', en: '/web-design-development', hu: '/hu/weboldal-keszites' },
  meta: {
    title: {
      fr: 'Création de site internet sur mesure | NateSystem',
      en: 'Web Design & Development Studio in Tivat | NateSystem',
      hu: 'Egyedi weboldalkészítés és webdesign | NateSystem',
    },
    description: {
      fr: 'Un site rapide, en plusieurs langues, à la hauteur de votre service et relié à vos demandes. Créé sur mesure à Tivat. Le site et son code vous appartiennent.',
      en: 'A fast, multilingual website that matches your level of service, connected to your enquiries. Built in Tivat, Montenegro. You own the site and its code.',
      hu: 'Gyors, többnyelvű weboldal, méltó az Ön szolgáltatásához, a beérkező kérésekhez kötve. Egyedi fejlesztés Tivatban, Montenegróban. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Création de site internet sur mesure', en: 'Web design and development', hu: 'Egyedi weboldalkészítés' },
  label: { fr: 'Sites internet · Plusieurs langues · Référencement', en: 'Websites · Multilingual · SEO', hu: 'Weboldalak · Többnyelvű · Keresőoptimalizálás' },
  h1: {
    fr: ['Un site internet ', 'à la hauteur de votre service.'],
    en: ['A website ', 'that matches your level of service.'],
    hu: ['Weboldal, ', 'amely méltó az Ön szolgáltatásához.'],
  },
  sub: {
    fr: 'Vos clients décident en quelques secondes si votre site leur ressemble. On le dessine et on le code sur mesure, en plusieurs langues, relié à vos demandes pour qu’aucune ne se perde.',
    en: 'Your clients decide in a few seconds whether your website feels right. We design and code it to measure, in several languages, connected to your enquiries so none of them gets lost.',
    hu: 'Az ügyfelei néhány másodperc alatt eldöntik, hogy a weboldala hozzájuk illik-e. Mi egyedileg tervezzük és kódoljuk, több nyelven, a beérkező kérésekhez kötve, hogy egy se vesszen el.',
  },
  answer: {
    fr: 'Un site internet sur mesure est dessiné et codé pour une seule entreprise, sans modèle tout fait : en plusieurs langues, rapide, pensé pour être trouvé sur Google, avec chaque formulaire relié aux demandes pour qu’aucune ne se perde. NateSystem conçoit et code des sites à Tivat, au Monténégro, pour les maisons qui vendent un service haut de gamme, souvent à une clientèle internationale. Le code appartient au client.',
    en: 'A custom website is designed and coded for one business, with no ready-made template: in several languages, fast, built to be found on Google, with every form connected to your enquiries so none gets lost. NateSystem designs and codes websites in Tivat, Montenegro, for businesses that sell a high-end service, often to international clients. The client owns the code.',
    hu: 'Az egyedi weboldalt egyetlen vállalkozásnak tervezik és kódolják, kész sablon nélkül: többnyelvű, gyors, úgy épül fel, hogy a Google-ben megtalálják, és minden űrlapja a beérkező kérésekhez kapcsolódik, hogy egy se vesszen el. A NateSystem Tivatban, Montenegróban tervez és kódol weboldalakat olyan vállalkozásoknak, amelyek prémium szolgáltatást értékesítenek, gyakran nemzetközi ügyfélkörnek. A kód az ügyfélé.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Un site qui travaille, ', 'pas seulement une vitrine.'],
    en: ['A website that works, ', 'not just a shop window.'],
    hu: ['Weboldal, amely dolgozik, ', 'nem csak egy kirakat.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'du premier écran au référencement.'],
    en: ['What we build, ', 'from the first screen to search.'],
    hu: ['Amit építünk, ', 'az első képernyőtől a keresőoptimalizálásig.'],
  },
  forWho: [
    {
      title: { fr: 'Ceux qui reçoivent des demandes', en: 'If you receive enquiries', hu: 'Ha kéréseket fogad' },
      text: {
        fr: 'Chaque demande arrive au bon endroit, avec ce qu’il faut pour y répondre vite.',
        en: 'Every enquiry lands in the right place, with what you need to answer it fast.',
        hu: 'Minden kérés a megfelelő helyre érkezik, mindazzal együtt, ami a gyors válaszhoz kell.',
      },
    },
    {
      title: { fr: 'Ceux qui vendent à l’international', en: 'If you sell internationally', hu: 'Ha nemzetközi ügyfeleknek értékesít' },
      text: {
        fr: 'Le site parle la langue de vos clients, chaque version avec ses propres adresses pour Google.',
        en: 'The site speaks your clients’ language, each version with its own addresses for Google.',
        hu: 'A weboldal az ügyfelei nyelvén szól, és minden nyelvi változatnak saját webcímei vannak a Google számára.',
      },
    },
    {
      title: { fr: 'Ceux qui veulent être trouvés', en: 'If you want to be found', hu: 'Ha szeretné, hogy megtalálják' },
      text: {
        fr: 'Rapide, bien construit, bien référencé : un site que Google comprend et que vos clients trouvent.',
        en: 'Fast, well built, well indexed: a site Google understands and your clients find.',
        hu: 'Gyors, jól felépített, jól indexelt: olyan weboldal, amelyet a Google megért, és az ügyfelei megtalálnak.',
      },
    },
  ],
  pain: {
    fr: 'Beaucoup de sites sont beaux, mais leurs demandes arrivent dans une boîte mail que personne ne suit, ou dans un formulaire qui ne dit pas d’où vient le client. Le site fait partie du service : il doit répondre aussi bien que vous.',
    en: 'Many websites look good, but their enquiries land in an inbox nobody follows, or in a form that does not say where the client came from. The website is part of the service: it should respond as well as you do.',
    hu: 'Sok weboldal szép, de a kérések egy olyan postafiókba érkeznek, amelyet senki sem követ, vagy egy olyan űrlapon keresztül, amely nem árulja el, honnan jött az ügyfél. A weboldal a szolgáltatás része: ugyanolyan jól kell válaszolnia, mint Önnek.',
  },
  builds: [
    {
      title: { fr: 'Le design', en: 'Design', hu: 'Dizájn' },
      text: {
        fr: 'Un site à votre image, pensé pour vos clients, sur ordinateur comme sur téléphone.',
        en: 'A site that looks like you, designed for your clients, on desktop and on mobile.',
        hu: 'Önhöz illő weboldal, az ügyfeleire szabva, számítógépen és telefonon egyaránt.',
      },
    },
    {
      title: { fr: 'Plusieurs langues', en: 'Several languages', hu: 'Több nyelv' },
      text: {
        fr: 'Chaque langue a ses pages et ses adresses, pour que Google montre la bonne version au bon client.',
        en: 'Each language has its own pages and addresses, so Google shows the right version to the right client.',
        hu: 'Minden nyelvnek saját oldalai és webcímei vannak, hogy a Google a megfelelő változatot mutassa a megfelelő ügyfélnek.',
      },
    },
    {
      title: { fr: 'La vitesse', en: 'Speed', hu: 'Sebesség' },
      text: {
        fr: 'Des pages qui s’affichent vite, même sur un téléphone en 4G, parce que Google le mesure.',
        en: 'Pages that load fast, even on a phone over 4G, because Google measures it.',
        hu: 'Gyorsan betöltődő oldalak, telefonon, 4G-n is, mert a Google ezt méri.',
      },
    },
    {
      title: { fr: 'Le référencement', en: 'Search (SEO)', hu: 'Keresőoptimalizálás (SEO)' },
      text: {
        fr: 'Titres, adresses, données structurées et pages pensées pour ce que vos clients cherchent.',
        en: 'Titles, addresses, structured data and pages built around what your clients search for.',
        hu: 'Oldalcímek, webcímek, strukturált adatok és oldalak, amelyek arra épülnek, amit az ügyfelei keresnek.',
      },
    },
    {
      title: { fr: 'Les formulaires reliés', en: 'Connected forms', hu: 'Összekötött űrlapok' },
      text: {
        fr: 'Une demande envoyée depuis le site arrive dans votre outil, pas seulement dans une boîte mail.',
        en: 'An enquiry sent from the site lands in your tool, not just in an inbox.',
        hu: 'A weboldalról küldött kérés az Ön eszközébe érkezik, nem csak egy postafiókba.',
      },
    },
    {
      title: { fr: 'Les mises à jour', en: 'Updates', hu: 'Frissítések' },
      text: {
        fr: 'Un texte, une page, une langue de plus : le site évolue avec votre activité.',
        en: 'A new text, a new page, one more language: the site evolves with your business.',
        hu: 'Egy új szöveg, egy új oldal, egy újabb nyelv: a weboldal a vállalkozásával együtt fejlődik.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Un site monté sur un outil grand public peut suffire, et l’audit vous le dira. Le sur mesure se justifie quand le site doit être aussi soigné que votre service et relié à votre façon de travailler.',
      en: 'A site built on a mainstream website builder may be enough, and the audit will tell you so. Custom makes sense when the site must be as polished as your service and connected to the way you work.',
      hu: 'Egy népszerű weboldalépítővel készült oldal is elég lehet, és az audit ezt meg is mondja. Az egyedi fejlesztés akkor indokolt, ha a weboldalnak ugyanolyan igényesnek kell lennie, mint a szolgáltatásának, és kapcsolódnia kell az Ön munkamódjához.',
    },
    rows: [
      {
        criterion: { fr: 'Le design', en: 'Design', hu: 'Dizájn' },
        market: { fr: 'Un modèle, adapté', en: 'A template, adapted', hu: 'Egy sablon, átalakítva' },
        custom: { fr: 'Dessiné pour vous', en: 'Designed for you', hu: 'Önnek tervezve' },
      },
      ROW_OWN,
      {
        criterion: { fr: 'Les demandes reçues', en: 'Enquiries received', hu: 'A beérkező kérések' },
        market: { fr: 'Dans une boîte mail', en: 'In an inbox', hu: 'Egy postafiókban' },
        custom: { fr: 'Dans votre outil, suivies', en: 'In your tool, followed up', hu: 'Az Ön eszközében, nyomon követve' },
      },
      ROW_CHANGE,
    ],
  },
  faq: [
    {
      q: { fr: 'Pouvez-vous refaire notre site actuel ?', en: 'Can you rebuild our current website?', hu: 'Újra tudják építeni a jelenlegi weboldalunkat?' },
      a: {
        fr: 'Oui. On garde ce qui marche, on reprend les textes et les adresses pour ne pas perdre votre place dans Google, et on relie le nouveau site à vos demandes.',
        en: 'Yes. We keep what works, carry over the texts and addresses so you do not lose your place in Google, and connect the new site to your enquiries.',
        hu: 'Igen. Megtartjuk, ami működik, átvesszük a szövegeket és a webcímeket, hogy ne veszítse el a helyét a Google-ben, és az új weboldalt összekötjük a beérkező kérésekkel.',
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
  scene3d: { caption: { fr: 'Démo interactive · programme fictif, images générées par IA', en: 'Interactive demo · fictional development, AI-generated imagery', hu: 'Interaktív demó · fiktív ingatlanprojekt, MI-vel generált képek' } },
  path: { fr: '/fr/visualisation-3d-interactive', en: '/interactive-3d-visualization', hu: '/hu/interaktiv-3d-vizualizacio' },
  meta: {
    title: {
      fr: 'Visualisation 3D interactive sur mesure | NateSystem',
      en: 'Interactive 3D Apps & Visualization Studio | NateSystem',
      hu: 'Egyedi interaktív 3D vizualizáció | NateSystem',
    },
    description: {
      fr: 'Applications 3D interactives : un programme immobilier, un port ou un domaine en 3D dans le navigateur, sur ordinateur et téléphone. Studio à Tivat.',
      en: 'Interactive 3D apps: a development, a marina or an estate in 3D in the browser, on desktop and mobile. A custom development studio in Tivat, Montenegro.',
      hu: 'Interaktív 3D: egy ingatlanprojekt, egy kikötő vagy egy birtok a böngészőben, számítógépen és telefonon. Egyedi fejlesztőstúdió Tivatban, Montenegróban.',
    },
  },
  serviceType: { fr: 'Développement d’applications 3D interactives', en: 'Interactive 3D app development', hu: 'Interaktív 3D alkalmazások fejlesztése' },
  label: { fr: 'Visualisation 3D · Navigateur · Téléphone', en: '3D visualization · Browser · Mobile', hu: '3D vizualizáció · Böngésző · Telefon' },
  h1: {
    fr: ['Votre projet en 3D, ', 'à explorer du bout du doigt.'],
    en: ['Your project in 3D, ', 'to explore with a fingertip.'],
    hu: ['A projektje 3D-ben, ', 'egy érintéssel bejárható.'],
  },
  sub: {
    fr: 'Une résidence, un port, un domaine : des rendus 3D qu’on explore dans le navigateur, sur ordinateur, tablette et téléphone. On survole un étage, on ouvre un appartement, on visite chaque pièce. Codé à Tivat, et le code vous appartient.',
    en: 'A residence, a marina, an estate: 3D renders people explore in the browser, on desktop, tablet and phone. Hover a floor, open an apartment, walk through each room. Coded in Tivat, and you own the code.',
    hu: 'Egy lakóépület, egy kikötő, egy birtok: 3D látványtervek, amelyeket a böngészőben lehet bejárni, számítógépen, táblagépen és telefonon. Rámutat egy emeletre, megnyit egy lakást, végigjárja a szobákat. Tivatban kódolva, és a kód az Öné.',
  },
  answer: {
    fr: 'Une application 3D interactive permet d’explorer une résidence, un port ou un domaine dans le navigateur, sur ordinateur, tablette et téléphone, sans rien installer : survoler un étage, ouvrir un appartement, visiter chaque pièce, voir des données à jour comme les disponibilités. NateSystem conçoit et code ces applications à Tivat, au Monténégro, pour les promoteurs immobiliers, les ports et marinas, les domaines et les resorts. Le code appartient au client.',
    en: 'An interactive 3D app lets people explore a residence, a marina or an estate in the browser, on desktop, tablet and phone, with nothing to install: hover a floor, open an apartment, walk through each room, see live data such as availability. NateSystem designs and codes these apps in Tivat, Montenegro, for real estate developers, ports and marinas, estates and resorts. The client owns the code.',
    hu: 'Egy interaktív 3D alkalmazással egy lakóépület, egy kikötő vagy egy birtok bejárható a böngészőben, számítógépen, táblagépen és telefonon, telepítés nélkül: rá lehet mutatni egy emeletre, meg lehet nyitni egy lakást, be lehet járni minden szobát, és naprakész adatokat lehet látni, például az elérhetőséget. A NateSystem Tivatban, Montenegróban tervezi és kódolja ezeket az alkalmazásokat ingatlanfejlesztőknek, kikötőknek és marináknak, birtokoknak és resortoknak. A kód az ügyfélé.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['La 3D, ', 'là où elle aide à décider.'],
    en: ['3D, ', 'where it helps people decide.'],
    hu: ['3D, ', 'ott, ahol segít dönteni.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit, ', 'des rendus à la mise en ligne.'],
    en: ['What we build, ', 'from renders to launch.'],
    hu: ['Amit építünk, ', 'a látványtervektől az indulásig.'],
  },
  forWho: [
    {
      title: { fr: 'Promoteurs immobiliers', en: 'Real estate developers', hu: 'Ingatlanfejlesztők' },
      text: {
        fr: 'Le programme en 3D, lot par lot, avec la vue et ce qui reste à vendre. Pour le site, la salle de vente et les acheteurs à distance.',
        en: 'The development in 3D, unit by unit, with the view and what is left to sell. For the website, the sales gallery and remote buyers.',
        hu: 'Az ingatlanprojekt 3D-ben, lakásról lakásra, a kilátással és azzal, ami még eladó. A weboldalra, az értékesítési irodába és a távolról vásárló ügyfeleknek.',
      },
    },
    {
      title: { fr: 'Ports et marinas', en: 'Ports and marinas', hu: 'Kikötők és marinák' },
      text: {
        fr: 'Le port en 3D : les quais, les bateaux et les services à leur place. On touche un bateau, on voit sa fiche.',
        en: 'The marina in 3D: quays, boats and services in their place. Tap a boat, see its record.',
        hu: 'A kikötő 3D-ben: a mólók, a hajók és a szolgáltatások a helyükön. Megérint egy hajót, és megjelenik az adatlapja.',
      },
    },
    {
      title: { fr: 'Domaines et resorts', en: 'Estates and resorts', hu: 'Birtokok és resortok' },
      text: {
        fr: 'Villas, hôtels, domaines : le lieu en 3D pour situer chaque maison, chaque service, chaque accès.',
        en: 'Villas, hotels, estates: the place in 3D, to locate every house, every service, every access.',
        hu: 'Villák, szállodák, birtokok: a helyszín 3D-ben, amelyen minden ház, minden szolgáltatás és minden bejárat megtalálható.',
      },
    },
  ],
  pain: {
    fr: 'Un plan en PDF et quelques images ne répondent pas aux vraies questions : est-ce que le salon voit la mer, qu’est-ce qui reste au troisième étage, à quoi ressemble la chambre. Des rendus interactifs y répondent, et ils se mettent à jour avec vos données.',
    en: 'A PDF plan and a few images do not answer the real questions: does the living room see the sea, what is left on the third floor, what does the bedroom look like. Interactive renders answer them, and they update with your data.',
    hu: 'Egy PDF-alaprajz és néhány kép nem válaszol a valódi kérdésekre: látszik-e a tenger a nappaliból, mi maradt még a harmadik emeleten, hogyan néz ki a hálószoba. Az interaktív látványtervek válaszolnak rájuk, és az Ön adataival együtt frissülnek.',
  },
  builds: [
    {
      title: { fr: 'Vos rendus, interactifs', en: 'Your renders, interactive', hu: 'Az Ön látványtervei, interaktívan' },
      text: {
        fr: 'Les rendus de votre architecte deviennent une interface : chaque étage, chaque lot, chaque pièce se touche et ouvre sa fiche.',
        en: 'Your architect’s renders become an interface: every floor, unit and room can be touched and opens its record.',
        hu: 'Az építésze látványtervei kezelőfelületté válnak: minden emelet, minden lakás és minden szoba megérinthető, és megnyitja az adatlapját.',
      },
    },
    {
      title: { fr: 'Toucher pour voir', en: 'Tap to see', hu: 'Érintésre megnyílik' },
      text: {
        fr: 'Chaque élément est cliquable : un appartement, un bateau, une villa ouvre sa fiche, avec ce qui compte pour vous.',
        en: 'Every element is clickable: an apartment, a boat, a villa opens its record, with what matters to you.',
        hu: 'Minden elem kattintható: egy lakás, egy hajó, egy villa megnyitja az adatlapját, azzal, ami Önnek fontos.',
      },
    },
    {
      title: { fr: 'La visite à 360°, porte après porte', en: 'A 360° walk-through, door by door', hu: '360°-os bejárás, ajtóról ajtóra' },
      text: {
        fr: 'La façade de jour et de nuit, la coupe 3D de l’appartement, puis chaque pièce à 360° : on regarde autour de soi et on passe d’une pièce à l’autre par les portes.',
        en: 'The facade by day and by night, a 3D cutaway of the apartment, then each room in 360°: look around, and walk from room to room through the doors.',
        hu: 'A homlokzat nappal és éjjel, a lakás 3D metszete, aztán minden szoba 360°-ban: körül lehet nézni, és az ajtókon át lehet jutni egyik szobából a másikba.',
      },
    },
    {
      title: { fr: 'Vos données en direct', en: 'Your data, live', hu: 'Az Ön adatai, élőben' },
      text: {
        fr: 'Disponibilités, statuts, réservations : reliés à votre logiciel et mis à jour par votre équipe, sans retoucher la 3D.',
        en: 'Availability, statuses, bookings: connected to your software and updated by your team, without touching the 3D.',
        hu: 'Elérhetőség, állapotok, foglalások: az Ön szoftveréhez kötve, a csapata frissíti őket, a 3D-hez nem kell hozzányúlni.',
      },
    },
    {
      title: { fr: 'Partout, sans installation', en: 'Everywhere, nothing to install', hu: 'Bárhol, telepítés nélkül' },
      text: {
        fr: 'Dans le navigateur : sur votre site, sur un écran en salle de vente, sur téléphone. En plusieurs langues.',
        en: 'In the browser: on your website, on a screen in the sales gallery, on a phone. In several languages.',
        hu: 'A böngészőben: a weboldalán, egy képernyőn az értékesítési irodában, telefonon. Több nyelven.',
      },
    },
    {
      title: { fr: 'Un site qui reste rapide', en: 'A website that stays fast', hu: 'Egy weboldal, amely gyors marad' },
      text: {
        fr: 'Les images se chargent quand le visiteur arrive dessus, pas avant. Le reste de la page s’affiche tout de suite.',
        en: 'The images load when the visitor reaches them, not before. The rest of the page shows straight away.',
        hu: 'A képek akkor töltődnek be, amikor a látogató odaér, nem előbb. Az oldal többi része azonnal megjelenik.',
      },
    },
  ],
  compare: {
    title: {
      fr: ['Images et films, ', 'ou 3D interactive ?'],
      en: ['Images and films, ', 'or interactive 3D?'],
      hu: ['Képek és filmek, ', 'vagy interaktív 3D?'],
    },
    marketLabel: { fr: 'Images, PDF et films', en: 'Images, PDFs and films', hu: 'Képek, PDF-ek és filmek' },
    intro: {
      fr: 'Des rendus et un film montrent l’ambiance, mais on les regarde sans pouvoir choisir. Les mêmes images, rendues interactives, laissent chacun chercher sa réponse, à son rythme.',
      en: 'Renders and a film show the atmosphere, but people can only look at them. The same images, made interactive, let each person look for their own answer, at their own pace.',
      hu: 'A látványtervek és egy film megmutatják a hangulatot, de csak nézni lehet őket, választani nem. Ugyanazok a képek interaktívvá téve lehetővé teszik, hogy mindenki a saját tempójában keresse meg a saját válaszát.',
    },
    rows: [
      {
        criterion: { fr: 'Ce que voit le visiteur', en: 'What visitors see', hu: 'Amit a látogató lát' },
        market: { fr: 'Des vues choisies pour lui', en: 'Views chosen for them', hu: 'Számára kiválasztott nézetek' },
        custom: { fr: 'Le lieu entier, qu’il explore lui-même', en: 'The whole place, explored at their own pace', hu: 'Az egész helyszín, amelyet maga fedez fel' },
      },
      {
        criterion: { fr: 'Quand une donnée change', en: 'When something changes', hu: 'Amikor egy adat megváltozik' },
        market: { fr: 'Il faut refaire l’image ou le film', en: 'The image or the film has to be redone', hu: 'Újra kell készíteni a képet vagy a filmet' },
        custom: { fr: 'Les images suivent vos données', en: 'The images follow your data', hu: 'A képek követik az Ön adatait' },
      },
      ROW_OWN,
      ROW_BEST(
        { fr: 'Vous montrez une ambiance', en: 'You are showing a mood', hu: 'Hangulatot mutat be' },
        { fr: 'Le visiteur doit choisir et comparer', en: 'Visitors need to choose and compare', hu: 'A látogatónak választania és összehasonlítania kell' }
      ),
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il installer quelque chose ?', en: 'Does anything need installing?', hu: 'Kell bármit telepíteni?' },
      a: {
        fr: 'Non. Tout se passe dans le navigateur, sur ordinateur, tablette et téléphone.',
        en: 'No. Everything runs in the browser, on desktop, tablet and phone.',
        hu: 'Nem. Minden a böngészőben fut, számítógépen, táblagépen és telefonon.',
      },
    },
    {
      q: { fr: 'D’où viennent les images ?', en: 'Where do the images come from?', hu: 'Honnan származnak a képek?' },
      a: {
        fr: 'De vos rendus et de vos plans. La démo ci-dessus utilise des images générées par IA, pour un programme fictif.',
        en: 'From your renders and plans. The demo above uses AI-generated images, for a fictional development.',
        hu: 'Az Ön látványterveiből és alaprajzaiból. A fenti demó MI-vel generált képeket használ, egy fiktív ingatlanprojekthez.',
      },
    },
    {
      q: { fr: 'Est-ce que ça remplace les rendus photo-réalistes ?', en: 'Does it replace photoreal renders?', hu: 'Kiváltja a fotorealisztikus látványterveket?' },
      a: {
        fr: 'Non, ça les met au travail. Les rendus donnent l’ambiance ; une fois interactifs, ils servent aussi à choisir, comparer et voir ce qui reste disponible.',
        en: 'No, it puts them to work. Renders give the mood; made interactive, they also help people choose, compare and see what is still available.',
        hu: 'Nem, hanem munkára fogja őket. A látványtervek adják a hangulatot; interaktívvá téve abban is segítenek, hogy választani, összehasonlítani lehessen, és látni, mi elérhető még.',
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
  path: { fr: '/fr/creation-identite-visuelle', en: '/branding', hu: '/hu/arculattervezes' },
  meta: {
    title: {
      fr: 'Création d’identité visuelle et branding | NateSystem',
      en: 'Branding & Visual Identity Design in Tivat | NateSystem',
      hu: 'Arculattervezés és branding | NateSystem',
    },
    description: {
      fr: 'Logo, direction artistique, charte graphique, print, photo et vidéo, par un designer de marque, puis appliqués par le studio à votre site et à vos outils.',
      en: 'Logo, art direction, brand guidelines, print, photo and video, by a brand designer, then applied by the studio to your website and your tools.',
      hu: 'Logó, arculati irány, arculati kézikönyv, nyomdai anyagok, fotó és videó egy márkatervezőtől, majd a stúdió alkalmazza őket a weboldalán és az eszközeiben.',
    },
  },
  serviceType: { fr: 'Création d’identité visuelle', en: 'Branding and visual identity design', hu: 'Arculattervezés' },
  label: { fr: 'Branding · Logo · Charte graphique', en: 'Branding · Logo · Brand guidelines', hu: 'Branding · Logó · Arculati kézikönyv' },
  h1: {
    fr: ['Votre marque, ', 'du logo au dernier écran.'],
    en: ['Your brand, ', 'from the logo to the last screen.'],
    hu: ['Az Ön márkája, ', 'a logótól az utolsó képernyőig.'],
  },
  sub: {
    fr: 'Un designer de marque dessine votre logo, votre direction artistique et votre charte graphique. Le studio les applique ensuite partout où vos clients vous voient : le site, les devis, les espaces clients, l’application de l’équipe.',
    en: 'A brand designer draws your logo, art direction and brand guidelines. The studio then applies them wherever your clients see you: the website, the quotes, the client spaces, the team app.',
    hu: 'Egy márkatervező megrajzolja a logóját, az arculati irányát és az arculati kézikönyvét. A stúdió ezután mindenhol alkalmazza őket, ahol az ügyfelei találkoznak Önnel: a weboldalon, az árajánlatokon, az ügyfélfelületeken, a csapat alkalmazásában.',
  },
  answer: {
    fr: 'Le branding, c’est l’identité visuelle d’une entreprise : son logo, sa direction artistique, ses couleurs, ses typographies et les règles pour s’en servir, jusqu’aux supports imprimés, aux photos et aux vidéos. Chez NateSystem, studio basé à Tivat au Monténégro, l’identité est dessinée par un designer de marque, puis appliquée par le studio au site internet et aux outils qu’il construit, pour que tout ce que voient vos clients se ressemble.',
    en: 'Branding is a business’s visual identity: its logo, art direction, colours, typefaces and the rules for using them, down to print, photos and video. At NateSystem, a studio based in Tivat, Montenegro, the identity is drawn by a brand designer, then applied by the studio to the website and the tools it builds, so everything your clients see looks like one brand.',
    hu: 'A branding egy vállalkozás vizuális arculata: a logója, az arculati iránya, a színei, a betűtípusai és a használatukra vonatkozó szabályok, egészen a nyomdai anyagokig, a fotókig és a videókig. A NateSystem a montenegrói Tivatban működő stúdió: nála az arculatot egy márkatervező rajzolja meg, majd a stúdió alkalmazza a weboldalon és az általa épített eszközökben, hogy minden, amit az ügyfelei látnak, egységes márkát mutasson.',
  },
  updated: '2026-12-13',
  whoTitle: {
    fr: ['Pour les maisons ', 'dont l’image doit suivre le service.'],
    en: ['For businesses ', 'whose image must keep up with their service.'],
    hu: ['Azoknak a vállalkozásoknak, ', 'amelyek arculatának lépést kell tartania a szolgáltatásukkal.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on dessine, ', 'puis ce qu’on applique.'],
    en: ['What we design, ', 'then what we apply.'],
    hu: ['Amit megtervezünk, ', 'és amit aztán alkalmazunk.'],
  },
  forWho: [
    {
      title: { fr: 'Ceux qui se lancent', en: 'If you are starting out', hu: 'Ha most indul' },
      text: {
        fr: 'Une identité complète dès le départ, prête pour le site, les réseaux et le print.',
        en: 'A complete identity from day one, ready for the website, social media and print.',
        hu: 'Teljes arculat már az első naptól, készen a weboldalra, a közösségi médiára és a nyomdai anyagokra.',
      },
    },
    {
      title: { fr: 'Ceux dont l’image a pris du retard', en: 'If your image has fallen behind', hu: 'Ha az arculata lemaradt' },
      text: {
        fr: 'Le service a monté en gamme, le logo et les supports pas encore. On les remet au niveau.',
        en: 'Your service has moved upmarket, your logo and materials have not. We bring them up to level.',
        hu: 'A szolgáltatása feljebb lépett, a logója és az anyagai még nem. Mi felzárkóztatjuk őket.',
      },
    },
    {
      title: { fr: 'Ceux dont chaque document est différent', en: 'If every document looks different', hu: 'Ha minden dokumentuma másképp néz ki' },
      text: {
        fr: 'Une police sur le devis, une autre sur le site, une troisième sur la carte. Avec une charte claire, tout se ressemble.',
        en: 'One font on the quote, another on the website, a third on the card. With clear guidelines, everything matches.',
        hu: 'Egy betűtípus az árajánlaton, egy másik a weboldalon, egy harmadik a névjegykártyán. Egy világos arculati kézikönyvvel minden egységes lesz.',
      },
    },
  ],
  pain: {
    fr: 'Un client exigeant juge ce qu’il voit avant de vous parler : un site qui ne ressemble pas à la carte de visite, un devis dans la police par défaut, et il se demande si le service sera à la hauteur.',
    en: 'A demanding client judges what they see before they talk to you: a website that does not look like the business card, a quote in the default font, and they wonder whether the service will match.',
    hu: 'Egy igényes ügyfél azt ítéli meg, amit lát, mielőtt beszélne Önnel: egy weboldal, amely nem hasonlít a névjegykártyára, egy árajánlat az alapértelmezett betűtípussal, és máris azon gondolkodik, vajon a szolgáltatás megüti-e a mércét.',
  },
  builds: [
    {
      title: { fr: 'Logo et direction artistique', en: 'Logo and art direction', hu: 'Logó és arculati irány' },
      text: {
        fr: 'Le logo dessiné sur une grille, avec une version courte pour les petits formats, et la direction artistique qui donne le ton de toutes vos images.',
        en: 'The logo drawn on a grid, with a short version for small formats, and the art direction that sets the tone of all your images.',
        hu: 'Rácsra rajzolt logó, rövid változattal a kis méretekhez, és az arculati irány, amely megadja az összes képe hangvételét.',
      },
    },
    {
      title: { fr: 'La charte graphique', en: 'The brand guidelines', hu: 'Az arculati kézikönyv' },
      text: {
        fr: 'Couleurs, typographies, marges, fonds autorisés et ce qu’on ne fait pas avec le logo, dans un document simple à suivre, par vous comme par vos prestataires.',
        en: 'Colours, typefaces, margins, allowed backgrounds and what not to do with the logo, in one simple document for you and your suppliers.',
        hu: 'Színek, betűtípusok, margók, engedélyezett hátterek, és amit a logóval nem szabad csinálni, egyetlen, könnyen követhető dokumentumban, Önnek és a beszállítóinak egyaránt.',
      },
    },
    {
      title: { fr: 'L’animation', en: 'Animation', hu: 'Animáció' },
      text: {
        fr: 'Le logo et les éléments de la marque mis en mouvement, pour la vidéo, les réseaux et le site.',
        en: 'The logo and brand elements set in motion, for video, social media and the website.',
        hu: 'A logó és a márka elemei mozgásban, videóhoz, közösségi médiához és a weboldalhoz.',
      },
    },
    {
      title: { fr: 'Le print', en: 'Print', hu: 'Nyomdai anyagok' },
      text: {
        fr: 'Carte de visite, flyer, affiche, prêts à partir chez l’imprimeur.',
        en: 'Business card, flyer, poster, ready for the printer.',
        hu: 'Névjegykártya, szórólap, plakát, nyomdakészen.',
      },
    },
    {
      title: { fr: 'La photo et la vidéo', en: 'Photo and video', hu: 'Fotó és videó' },
      text: {
        fr: 'Shooting et retouche, scénario, tournage et montage : des images de votre maison, dans la direction artistique de la marque.',
        en: 'Shooting and retouching, script, filming and editing: images of your business, in the brand’s art direction.',
        hu: 'Fotózás és retusálás, forgatókönyv, forgatás és vágás: felvételek a vállalkozásáról, a márka arculati irányát követve.',
      },
    },
    {
      title: { fr: 'Le site et les outils', en: 'The website and the tools', hu: 'A weboldal és az eszközök' },
      text: {
        fr: 'L’identité appliquée par le studio au site internet, aux devis, aux factures et aux espaces de vos clients.',
        en: 'The identity applied by the studio to the website, quotes, invoices and your client spaces.',
        hu: 'A stúdió által alkalmazott arculat a weboldalon, az árajánlatokon, a számlákon és az ügyfelei felületein.',
      },
    },
  ],
  compare: {
    title: {
      fr: ['Un logo seul, ', 'ou une identité appliquée partout ?'],
      en: ['A logo on its own, ', 'or an identity applied everywhere?'],
      hu: ['Csak egy logó, ', 'vagy mindenhol alkalmazott arculat?'],
    },
    marketLabel: { fr: 'Un logo seul', en: 'A logo on its own', hu: 'Csak egy logó' },
    intro: {
      fr: 'Ce que vous recevez dans chaque cas, et qui l’applique ensuite à votre site et à vos outils.',
      en: 'What you get in each case, and who then applies it to your website and your tools.',
      hu: 'Mit kap az egyes esetekben, és ki alkalmazza aztán a weboldalán és az eszközeiben.',
    },
    rows: [
      {
        criterion: { fr: 'Ce que vous recevez', en: 'What you get', hu: 'Amit kap' },
        market: { fr: 'Un fichier de logo', en: 'A logo file', hu: 'Egy logófájl' },
        custom: { fr: 'Le logo, les couleurs, les typographies et leurs règles', en: 'The logo, colours, typefaces and their rules', hu: 'A logó, a színek, a betűtípusok és a szabályaik' },
      },
      {
        criterion: { fr: 'Le site', en: 'The website', hu: 'A weboldal' },
        market: { fr: 'À refaire à part', en: 'To be redone separately', hu: 'Külön újra kell csinálni' },
        custom: { fr: 'Construit par le studio, aux couleurs de la charte', en: 'Built by the studio, in the brand’s colours', hu: 'A stúdió építi, a márka színeiben' },
      },
      {
        criterion: { fr: 'Devis, factures, espaces clients', en: 'Quotes, invoices, client spaces', hu: 'Árajánlatok, számlák, ügyfélfelületek' },
        market: { fr: 'Chacun à sa façon', en: 'Each one its own way', hu: 'Mindegyik a maga módján' },
        custom: { fr: 'Aux couleurs de la marque, dans les outils construits par le studio', en: 'In the brand’s colours, inside the tools the studio builds', hu: 'A márka színeiben, a stúdió által épített eszközökben' },
      },
      {
        criterion: { fr: 'Les supports du quotidien', en: 'Everyday materials', hu: 'A mindennapi anyagok' },
        market: { fr: 'À inventer à chaque fois', en: 'Made up each time', hu: 'Minden alkalommal újra kitalálva' },
        custom: { fr: 'Cartes de visite, flyers, posts, prêts à servir', en: 'Business cards, flyers, posts, ready to use', hu: 'Névjegykártyák, szórólapok, posztok, használatra készen' },
      },
    ],
  },
  faq: [
    {
      q: { fr: 'Qui dessine l’identité ?', en: 'Who designs the identity?', hu: 'Ki tervezi az arculatot?' },
      a: {
        fr: 'Un designer de marque avec qui le studio travaille, qui dessine des logos et des identités visuelles depuis plus de sept ans. C’est lui qui a dessiné l’identité de NateSystem, celle que vous voyez sur ce site. Le studio l’applique ensuite au site et aux outils.',
        en: 'A brand designer the studio works with, who has been designing logos and visual identities for more than seven years. He designed NateSystem’s identity, the one you see on this site. The studio then applies it to the website and the tools.',
        hu: 'Egy márkatervező, akivel a stúdió együtt dolgozik, és aki több mint hét éve tervez logókat és vizuális arculatokat. Ő tervezte a NateSystem arculatát, azt, amelyet ezen a weboldalon lát. A stúdió aztán alkalmazza a weboldalon és az eszközökben.',
      },
    },
    {
      q: { fr: 'Le branding se commande-t-il sans le site ?', en: 'Can we order the branding without the website?', hu: 'Megrendelhető az arculattervezés a weboldal nélkül?' },
      a: {
        fr: 'Oui, les deux se commandent séparément. Faits ensemble, l’identité est pensée dès le départ pour l’écran.',
        en: 'Yes, they can be ordered separately. Done together, the identity is designed for the screen from the start.',
        hu: 'Igen, a kettő külön is megrendelhető. Ha együtt készülnek, az arculatot már a kezdetektől a képernyőre tervezzük.',
      },
    },
    {
      q: { fr: 'Gardez-vous notre logo actuel ?', en: 'Do you keep our current logo?', hu: 'Megtartják a jelenlegi logónkat?' },
      a: {
        fr: 'S’il tient encore, on le garde et on construit la charte autour. Sinon, on vous le dit et on propose de le redessiner.',
        en: 'If it still holds up, we keep it and build the guidelines around it. If not, we tell you and offer to redraw it.',
        hu: 'Ha még megállja a helyét, megtartjuk, és köré építjük az arculati kézikönyvet. Ha nem, megmondjuk, és felajánljuk, hogy újrarajzoljuk.',
      },
    },
    FAQ_WHERE,
    FAQ_START,
  ],
  related: [
    {
      href: { fr: '/fr/creation-site-internet-sur-mesure', en: '/web-design-development', hu: '/hu/weboldal-keszites' },
      title: { fr: 'Création de site internet sur mesure', en: 'Web design and development', hu: 'Egyedi weboldalkészítés' },
    },
  ],
}

/** L'ordre du menu « Ce qu'on construit ». */
export const CAPABILITIES: Pillar[] = [APPS, PLATFORMS, SOFTWARE, WEBSITES, VIZ3D, BRANDING]

/**
 * Le menu « Ce qu'on construit » (panneau du menu, menu mobile, pied de page).
 * Chaque langue a ses propres pages, le hongrois compris depuis le
 * 16/12/2026 : le lien suit la langue affichée (/hu/… en hongrois).
 */
export type BuildItem = {
  key: string
  glyph: number
  name: Record<'fr' | 'en' | 'hu', string>
  line: Record<'fr' | 'en' | 'hu', string>
  path: { fr: string; en: string; hu: string }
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
  return item.path[lang]
}
