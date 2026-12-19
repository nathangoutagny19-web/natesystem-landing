/**
 * LES PAGES PILIERS PAR MÉTIER (stratégie SEO du 19 novembre 2026).
 *
 * Search Console au 19/11 : zéro apparition sur la niche. Ces pages donnent à
 * Google une page à classer par métier, sur l'angle que personne n'occupe :
 * « sur mesure + luxe » (recherches FR et EN du 19/11, rapport dans la
 * conversation). Une page française et une page anglaise par métier, avec
 * leur propre adresse, reliées par hreflang. Depuis le 16/12/2026, une page
 * hongroise aussi (/hu/), pour que le site hongrois reste tout en hongrois.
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

export type L = { fr: string; en: string; hu: string }

export type Pillar = {
  key: string
  /** Le petit dessin du métier (SectorGlyph). */
  glyph: number
  path: { fr: string; en: string; hu: string }
  meta: { title: L; description: L }
  /** Pour le schéma Service. */
  serviceType: L
  label: L
  h1: { fr: [string, string]; en: [string, string]; hu: [string, string] }
  sub: L
  /** La réponse directe, juste sous l'en-tête : qui, quoi, où, pour qui. C'est
   *  le passage que reprennent Google et les moteurs de réponse (05/12/2026).
   *  Mêmes règles que le reste : aucun chiffre, aucun prix, aucune durée. */
  answer: L
  /** Dernière mise à jour du contenu (AAAA-MM-JJ) : affichée sur la page,
   *  déclarée en dateModified et reprise dans le sitemap. */
  updated: string
  /** Titres de section : [début, fin en italique rouge]. */
  whoTitle: { fr: [string, string]; en: [string, string]; hu: [string, string] }
  buildsTitle: { fr: [string, string]; en: [string, string]; hu: [string, string] }
  forWho: { title: L; text: L }[]
  pain: L
  builds: { title: L; text: L }[]
  compare: {
    intro: L
    rows: { criterion: L; market: L; custom: L }[]
    /** Pour les pages 3D (04/12/2026) : le titre et la colonne d'en face ne sont pas « logiciel du marché ». */
    title?: { fr: [string, string]; en: [string, string]; hu: [string, string] }
    marketLabel?: L
  }
  faq: { q: L; a: L }[]
  /** Une maquette à la place du dessin, en haut de page (pages « Services »,
   *  01/12/2026). Une démo porte toujours la légende « données fictives ». */
  /** `live` : le téléphone devient la démo jouable (components/demo/LivePhoneDemo.tsx, 02/12/2026). */
  /** `src.hu` : pas de capture hongroise (16/12/2026) ; sans elle, la page hongroise montre une illustration (SectorPillar). */
  mock?: { kind: 'browser' | 'phone'; src: { fr: string; en: string; hu?: string }; alt: L; caption: L; host?: string; ratio: string; live?: boolean }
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
    alt: { fr: 'Yachts : prochain embarquement, avitaillement et brief d’équipage, démo', en: 'Yachts: next boarding, provisioning and crew brief, demo', hu: 'Jachtok: következő beszállás, ellátmány és legénységi eligazítás, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software', hu: '/hu/jachtkezelo-szoftver' },
  related: [
    { href: { fr: '/fr/logiciel-yacht-charter', en: '/yacht-charter-software', hu: '/hu/jachtcharter-szoftver' }, title: { fr: 'Logiciel de gestion de yacht charter', en: 'Yacht charter management software', hu: 'Jachtcharter-kezelő szoftver' } },
  ],
  meta: {
    title: {
      fr: 'Logiciel de gestion de yachts sur mesure | NateSystem',
      en: 'Custom Yacht Management Software | NateSystem',
      hu: 'Egyedi jachtkezelő szoftver | NateSystem',
    },
    description: {
      fr: 'Demandes, devis, facturation, APA, relevés propriétaires et fichier clients : un logiciel construit autour de votre société de yachting. Le code est à vous.',
      en: 'Enquiries, quotes, invoicing, APA, owner statements and client CRM: software built around your yacht charter or management company. You own the code.',
      hu: 'Megkeresések, árajánlatok, számlázás, APA, tulajdonosi kimutatások, ügyféladatok: szoftver az Ön jachtbérlő vagy jachtkezelő cégére építve. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Logiciel de gestion de yachts sur mesure', en: 'Custom yacht management software', hu: 'Egyedi jachtkezelő szoftver' },
  label: { fr: 'Yachting · Charter · Gestion · Agents', en: 'Yachting · Charter · Management · Agents', hu: 'Jachtozás · Charter · Kezelés · Ügynökök' },
  h1: {
    fr: ['Un logiciel de gestion de yachts, ', 'construit autour de votre flotte.'],
    en: ['Yacht management software, ', 'built around your fleet.'],
    hu: ['Jachtkezelő szoftver, ', 'az Ön flottájára építve.'],
  },
  sub: {
    fr: 'Demandes, devis, APA, relevés propriétaires, équipage et documents au même endroit, sur la façon dont votre société travaille déjà. Conçu et codé à Tivat, au bord de Porto Montenegro. Le code et les données vous appartiennent.',
    en: 'Enquiries, quotes, APA, owner statements, crew and documents in one place, shaped on the way your company already works. Designed and coded in Tivat, by Porto Montenegro. You own the code and the data.',
    hu: 'Megkeresések, árajánlatok, APA, tulajdonosi kimutatások, legénység és dokumentumok egy helyen, ahhoz igazítva, ahogyan az Ön cége már ma is dolgozik. Tivatban tervezve és kódolva, Porto Montenegro mellett. A kód és az adatok az Ön tulajdonában vannak.',
  },
  answer: {
    fr: 'Un logiciel de gestion de yachts sur mesure est un outil construit sur la façon dont une société de charter ou de gestion travaille déjà, plutôt qu’un produit tout fait auquel l’équipe s’adapte. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les sociétés de charter, les gestionnaires de yachts, les agents et les brokers : demandes, devis, APA, relevés propriétaires, équipage et documents au même endroit, sur l’ordinateur du bureau et sur le téléphone à bord. Le code et les données appartiennent à la société.',
    en: 'Custom yacht management software is a tool built around the way one charter or yacht management company already works, rather than a ready-made product the team adapts to. NateSystem designs and codes it in Tivat, Montenegro, for charter companies, yacht managers, agents and brokers: enquiries, quotes, APA, owner statements, crew and documents in one place, on the office computer and on a phone on board. The company owns the code and the data.',
    hu: 'Az egyedi jachtkezelő szoftver olyan eszköz, amely egy charter- vagy jachtkezelő cég meglévő munkamódjára épül, és nem egy kész termék, amelyhez a csapatnak kell alkalmazkodnia. A NateSystem a montenegrói Tivatban tervezi és kódolja chartercégeknek, jachtkezelőknek, ügynököknek és brókereknek: megkeresések, árajánlatok, APA, tulajdonosi kimutatások, legénység és dokumentumok egy helyen, az irodai számítógépen és a fedélzeten, telefonon. A kód és az adatok a cég tulajdonában vannak.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Les sociétés qui font ', 'tourner les yachts.'],
    en: ['The companies that run ', 'the yachts.'],
    hu: ['A cégek, amelyek ', 'a jachtokat üzemeltetik.'],
  },
  buildsTitle: {
    fr: ['Tout au même endroit, ', 'bateau par bateau.'],
    en: ['Everything in one place, ', 'boat by boat.'],
    hu: ['Minden egy helyen, ', 'hajóról hajóra.'],
  },
  forWho: [
    {
      title: { fr: 'Sociétés de charter', en: 'Charter companies', hu: 'Chartercégek' },
      text: {
        fr: 'Disponibilités, devis et réservations sur toute la flotte, sans refaire chaque devis à la main.',
        en: 'Availability, quotes and bookings across the fleet, without rebuilding every quote by hand.',
        hu: 'Elérhetőség, árajánlatok és foglalások a teljes flottára, anélkül hogy minden ajánlatot kézzel kellene újraírni.',
      },
    },
    {
      title: { fr: 'Sociétés de gestion de yachts', en: 'Yacht management companies', hu: 'Jachtkezelő cégek' },
      text: {
        fr: 'Chaque dépense rattachée à son yacht, chaque relevé propriétaire prêt en fin de mois.',
        en: 'Every expense tied to its yacht, every owner statement ready at month end.',
        hu: 'Minden kiadás a saját jachtjához rendelve, minden tulajdonosi kimutatás kész a hónap végén.',
      },
    },
    {
      title: { fr: 'Agents et brokers', en: 'Superyacht agents and brokers', hu: 'Szuperjacht-ügynökök és brókerek' },
      text: {
        fr: 'Chaque client, ses demandes et vos partenaires suivis au même endroit, bateau par bateau.',
        en: 'Each client, their requests and your partners followed in one place, boat by boat.',
        hu: 'Minden ügyfél, a kérései és az Ön partnerei egy helyen követve, hajóról hajóra.',
      },
    },
  ],
  pain: {
    fr: 'Arrivées, avitaillement, disponibilités : chaque demande de charter repart de zéro, bateau par bateau. Chaque dépense avancée pour un yacht en gestion doit finir sur le relevé de son propriétaire, ligne par ligne. Et l’essentiel vit dans WhatsApp, dans des tableurs et dans la mémoire d’une ou deux personnes.',
    en: 'Arrivals, provisioning, availability: every charter enquiry starts from scratch, boat by boat. Every expense advanced for a managed yacht has to end up on its owner’s statement, line by line. And most of it lives in WhatsApp, in spreadsheets and in the memory of one or two people.',
    hu: 'Érkezések, ellátmány, elérhetőség: minden charterigény a nulláról indul, hajóról hajóra. Minden kiadásnak, amelyet egy kezelt jachtra megelőlegeznek, sorról sorra meg kell jelennie a tulajdonos kimutatásán. És mindennek a nagy része WhatsAppon, táblázatokban és egy-két ember fejében él.',
  },
  builds: [
    {
      title: { fr: 'Les demandes et les devis', en: 'Enquiries and quotes', hu: 'Megkeresések és árajánlatok' },
      text: {
        fr: 'Toutes les demandes dans une seule liste, d’où qu’elles viennent. Le devis se monte depuis votre flotte et vos tarifs, à vos couleurs.',
        en: 'Every enquiry in one list, wherever it comes from. The quote is built from your fleet and your rates, in your colours.',
        hu: 'Minden megkeresés egyetlen listában, bárhonnan érkezik is. Az árajánlat az Ön flottájából és áraiból áll össze, az Ön arculatával.',
      },
    },
    {
      title: { fr: 'Acomptes, soldes et APA', en: 'Deposits, balances and APA', hu: 'Előlegek, fennmaradó összegek és APA' },
      text: {
        fr: 'Pour chaque réservation : ce qui est payé, ce qui reste dû, et pour quand.',
        en: 'For each booking: what is paid, what is still due, and by when.',
        hu: 'Minden foglalásnál: mi van kifizetve, mi van még hátra, és mikorra.',
      },
    },
    /* Facturation et CRM confirmés par Nathan le 29/11/2026 (« oui bah oui carrément »). */
    {
      title: { fr: 'La facturation', en: 'Invoicing', hu: 'Számlázás' },
      text: {
        fr: 'Les factures de charter et de prestations partent de l’outil, au client ou au propriétaire, avec votre numérotation. Rien à ressaisir depuis un tableur.',
        en: 'Charter and service invoices go out from the tool, to the client or the owner, with your numbering. Nothing to retype from a spreadsheet.',
        hu: 'A charter- és szolgáltatási számlák az eszközből mennek ki, az ügyfélnek vagy a tulajdonosnak, az Ön számozásával. Semmit nem kell táblázatból újra begépelni.',
      },
    },
    {
      title: { fr: 'Dépenses par yacht et relevés propriétaires', en: 'Expenses per yacht and owner statements', hu: 'Kiadások jachtonként és tulajdonosi kimutatások' },
      text: {
        fr: 'Chaque dépense rattachée à son yacht avec sa facture, refacturée avec votre commission. Le relevé du mois part au propriétaire après votre validation.',
        en: 'Every expense tied to its yacht with its invoice, recharged with your commission. The monthly statement goes to the owner once you approve it.',
        hu: 'Minden kiadás a jachtjához rendelve, a számlájával együtt, és az Ön jutalékával továbbszámlázva. A havi kimutatás az Ön jóváhagyása után megy ki a tulajdonosnak.',
      },
    },
    {
      title: { fr: 'Le fichier clients et propriétaires', en: 'Client and owner CRM', hu: 'Ügyfél- és tulajdonosi nyilvántartás' },
      text: {
        fr: 'Chaque client et chaque propriétaire a sa fiche : ses charters passés, ses demandes, ses préférences et vos échanges. Celui qui reprend le dossier sait tout de suite à qui il parle.',
        en: 'Each client and owner has a record: past charters, requests, preferences and your exchanges. Whoever picks up the file knows straight away who they are dealing with.',
        hu: 'Minden ügyfélnek és tulajdonosnak saját adatlapja van: korábbi charterek, kérések, preferenciák és a velük folytatott egyeztetések. Aki átveszi az ügyet, azonnal tudja, kivel van dolga.',
      },
    },
    {
      title: { fr: 'La mise en gestion d’un yacht', en: 'Taking on a new yacht', hu: 'Egy új jacht kezelésbe vétele' },
      text: {
        fr: 'De la première évaluation à l’accord du propriétaire, puis l’accès de l’équipage et les documents de douane, étape par étape.',
        en: 'From the first assessment to the owner’s approval, then crew access and customs documents, step by step.',
        hu: 'Az első felméréstől a tulajdonos jóváhagyásáig, majd a legénység hozzáférése és a vámdokumentumok, lépésről lépésre.',
      },
    },
    {
      title: { fr: 'Check-in, check-out et maintenance', en: 'Check-in, check-out and maintenance', hu: 'Check-in, check-out és karbantartás' },
      text: {
        fr: 'Chaque bateau contrôlé à l’arrivée et au départ, photos à l’appui. Les tâches de maintenance sont attribuées à un responsable.',
        en: 'Each boat checked in and out, with photos. Maintenance tasks are assigned to a manager.',
        hu: 'Minden hajó ellenőrizve érkezéskor és távozáskor, fotókkal alátámasztva. A karbantartási feladatok egy felelőshöz kerülnek.',
      },
    },
    {
      title: { fr: 'Équipage, fournisseurs et documents', en: 'Crew, suppliers and documents', hu: 'Legénység, beszállítók és dokumentumok' },
      text: {
        fr: 'Rangés par bateau, avec le statut de chaque document.',
        en: 'Filed per boat, with the status of every document.',
        hu: 'Hajónként rendezve, minden dokumentum állapotával.',
      },
    },
    {
      title: { fr: 'Les espaces propriétaires et clients', en: 'Owner and client spaces', hu: 'Tulajdonosi és ügyfélfelületek' },
      text: {
        fr: 'Le propriétaire voit ses relevés et ses documents. Le client de charter voit ce qu’il a payé et ce qu’il lui reste à payer.',
        en: 'Owners see their statements and documents. Charter clients see what they have paid and what is left to pay.',
        hu: 'A tulajdonos látja a kimutatásait és a dokumentumait. A charterügyfél látja, mit fizetett már ki, és mennyi van még hátra.',
      },
    },
    {
      title: { fr: 'La journée de l’équipe', en: 'The team’s day', hu: 'A csapat napja' },
      text: {
        fr: 'Les tâches du jour, le calendrier partagé et ce qui demande une action, pour tout le bureau.',
        en: 'Today’s tasks, the shared calendar and what needs attention, for the whole office.',
        hu: 'A napi feladatok, a közös naptár és ami beavatkozást igényel, az egész irodának.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Il existe de bons logiciels de yachting prêts à l’emploi. Si l’un d’eux couvre ce que vous faites, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand votre façon de travailler ne rentre pas dans leurs cases.',
      en: 'There are good ready-made yacht software packages. If one of them covers what you do, take it: the audit will tell you so. Custom makes sense when the way you work does not fit their boxes.',
      hu: 'Léteznek jó, dobozos jachtszoftverek. Ha valamelyik lefedi, amit Ön csinál, válassza azt: az audit megmondja. Az egyedi fejlesztésnek akkor van értelme, ha az Ön munkamódja nem fér bele a kereteikbe.',
    },
    rows: [
      {
        criterion: { fr: 'Votre façon de travailler', en: 'The way you work', hu: 'Az Ön munkamódja' },
        market: { fr: 'Vous vous adaptez au logiciel', en: 'You adapt to the software', hu: 'Ön alkalmazkodik a szoftverhez' },
        custom: { fr: 'Le logiciel suit votre façon de faire', en: 'The software follows the way you work', hu: 'A szoftver az Ön munkamódját követi' },
      },
      {
        criterion: { fr: 'Propriété', en: 'Ownership', hu: 'Tulajdonjog' },
        market: { fr: 'Un abonnement, sur leurs serveurs', en: 'A subscription, on their servers', hu: 'Előfizetés, az ő szervereiken' },
        custom: { fr: 'Le code et les données sont à vous', en: 'The code and the data are yours', hu: 'A kód és az adatok az Önéi' },
      },
      {
        criterion: { fr: 'Ce que voient vos propriétaires et clients', en: 'What your owners and clients see', hu: 'Amit a tulajdonosai és ügyfelei látnak' },
        market: { fr: 'Leur portail', en: 'Their portal', hu: 'Az ő portáljuk' },
        custom: { fr: 'Votre portail, à vos couleurs', en: 'Your portal, in your colours', hu: 'Az Ön portálja, az Ön arculatával' },
      },
      {
        criterion: { fr: 'Une évolution dont vous avez besoin', en: 'A change you need', hu: 'Egy változtatás, amelyre szüksége van' },
        market: { fr: 'Elle attend leur feuille de route', en: 'It waits for their roadmap', hu: 'A fejlesztési ütemtervükre vár' },
        custom: { fr: 'Elle se construit quand vous en avez besoin', en: 'It gets built when you need it', hu: 'Akkor készül el, amikor szüksége van rá' },
      },
      {
        criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when', hu: 'Akkor a jobb választás, ha' },
        market: { fr: 'Votre activité suit le modèle standard', en: 'Your activity follows the standard model', hu: 'A tevékenysége a szokásos modellt követi' },
        custom: { fr: 'Vous mêlez charter, gestion et services, avec des propriétaires exigeants', en: 'You mix charter, management and services, with demanding owners', hu: 'Ön a chartert, a kezelést és a szolgáltatásokat ötvözi, igényes tulajdonosokkal' },
      },
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner le logiciel que nous utilisons déjà ?', en: 'Do we have to drop the software we already use?', hu: 'Le kell mondanunk a már használt szoftverünkről?' },
      a: {
        fr: 'Non. On part de ce que vous avez : certaines sociétés gardent leur outil de comptabilité ou de réservation, d’autres remplacent des tableurs et des fils WhatsApp. L’audit décide de ce qu’on garde.',
        en: 'No. We start from what you have. Some companies keep their accounting or booking tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
        hu: 'Nem. Abból indulunk ki, ami már megvan. Egyes cégek megtartják a könyvelési vagy foglalási eszközüket, mások táblázatokat és WhatsApp-beszélgetéseket váltanak ki. Az audit dönti el, mi marad.',
      },
    },
    {
      q: { fr: 'Est-ce un logiciel de comptabilité pour yachts ?', en: 'Is it yacht accounting software?', hu: 'Ez könyvelési szoftver jachtokhoz?' },
      a: {
        fr: 'Il couvre la partie opérationnelle de l’argent : les dépenses par yacht avec leurs justificatifs, les factures aux clients et aux propriétaires, les acomptes, l’APA et le relevé mensuel du propriétaire. Votre comptable garde son logiciel de comptabilité et part de documents déjà classés.',
        en: 'It covers the operational side of the money: expenses per yacht with their receipts, invoices to clients and owners, deposits, APA and the monthly owner statement. Your accountant keeps their accounting software and works from documents that are already sorted.',
        hu: 'A pénzügyek operatív oldalát fedi le: a jachtonkénti kiadásokat a bizonylataikkal, az ügyfeleknek és tulajdonosoknak szóló számlákat, az előlegeket, az APA-t és a tulajdonos havi kimutatását. A könyvelője megtartja a saját könyvelőprogramját, és már rendezett dokumentumokból dolgozik.',
      },
    },
    {
      q: { fr: 'Peut-il servir de CRM pour le charter ?', en: 'Can it be our yacht charter CRM?', hu: 'Lehet ez a jachtcharter-CRM-ünk?' },
      a: {
        fr: 'Oui. Clients, propriétaires, brokers et leurs demandes y sont réunis, avec l’historique de chaque charter : les devis et les relances partent de ce que vous savez déjà.',
        en: 'Yes. Clients, owners, brokers and their requests sit in one place, with the history of every charter, so quotes and follow-ups start from what you already know.',
        hu: 'Igen. Az ügyfelek, a tulajdonosok, a brókerek és a kéréseik egy helyen vannak, minden charter előzményeivel, így az árajánlatok és az utánkövetés abból indul ki, amit már tud.',
      },
    },
    /* Questions longues de la niche (05/12/2026) : chaque réponse ne dit que ce
       qui figure déjà dans « ce qu'on construit » plus haut. */
    {
      q: { fr: 'Les propriétaires voient-ils leurs relevés en ligne ?', en: 'Can superyacht owners see their statements online?', hu: 'Látják a jachttulajdonosok online a kimutatásaikat?' },
      a: {
        fr: 'Oui. Chaque propriétaire a son espace, avec ses relevés et ses documents. Le relevé du mois part une fois que vous l’avez validé.',
        en: 'Yes. Each yacht owner has a private space with their statements and documents. The monthly statement goes out once you have approved it.',
        hu: 'Igen. Minden tulajdonosnak saját felülete van a kimutatásaival és a dokumentumaival. A havi kimutatás akkor megy ki, amikor Ön jóváhagyta.',
      },
    },
    {
      q: { fr: 'Comment l’APA est-elle suivie pour chaque charter ?', en: 'How is the APA tracked for each charter?', hu: 'Hogyan követhető az APA charterenként?' },
      a: {
        fr: 'Avec la réservation : acompte, solde et APA côte à côte, avec ce qui est payé, ce qui reste dû et pour quand.',
        en: 'With the booking: deposit, balance and APA side by side, with what has been paid, what is still due and by when.',
        hu: 'A foglalással együtt: előleg, fennmaradó összeg és APA egymás mellett, azzal, hogy mi van kifizetve, mi van még hátra, és mikorra.',
      },
    },
    {
      q: { fr: 'Peut-il gérer plusieurs yachts et plusieurs propriétaires ?', en: 'Can it handle several yachts and several owners?', hu: 'Kezel több jachtot és több tulajdonost is?' },
      a: {
        fr: 'Oui. Dépenses, documents, équipage et relevés sont classés par yacht, et chaque propriétaire ne voit que les siens.',
        en: 'Yes. Expenses, documents, crew and statements are filed per yacht, and each owner only sees their own.',
        hu: 'Igen. A kiadások, a dokumentumok, a legénység és a kimutatások jachtonként vannak rendezve, és minden tulajdonos csak a sajátjait látja.',
      },
    },
    {
      q: { fr: 'À qui appartient le logiciel ?', en: 'Who owns the software?', hu: 'Kié a szoftver?' },
      a: {
        fr: 'À vous. Le code et les données vous appartiennent à 100 %, hébergés en Europe ou aux États-Unis selon où vous êtes.',
        en: 'You do. The code and the data are 100% yours, hosted in Europe or in the United States depending on where you are.',
        hu: 'Az Öné. A kód és az adatok 100%-ban az Ön tulajdonában vannak, Európában vagy az Egyesült Államokban tárolva, attól függően, hol működik.',
      },
    },
    {
      q: { fr: 'Ça marche sur téléphone, à bord ?', en: 'Does it work on a phone, on board?', hu: 'Működik telefonon, a fedélzeten?' },
      a: {
        fr: 'Oui. L’équipe fait les check-in et les check-out depuis son téléphone, photos comprises.',
        en: 'Yes. Your team checks boats in and out from a phone, photos included.',
        hu: 'Igen. A csapat telefonról végzi a check-int és a check-outot, fotókkal együtt.',
      },
    },
    {
      q: { fr: 'Travaillez-vous seulement au Monténégro ?', en: 'Do you only work in Montenegro?', hu: 'Csak Montenegróban dolgoznak?' },
      a: {
        fr: 'Non. Nous sommes basés à Tivat et rencontrons nos clients sur place autour de la baie de Kotor. Le reste du travail se fait à distance, avec des clients en France, en Suisse, en Espagne, en Hongrie, aux États-Unis et aux Émirats.',
        en: 'No. We are based in Tivat and meet clients in person around the Bay of Kotor. The rest of the work is remote, with clients in France, Switzerland, Spain, Hungary, the United States and the UAE.',
        hu: 'Nem. Tivatból dolgozunk, és a Kotori-öböl környékén személyesen találkozunk az ügyfeleinkkel. A munka többi része távolról zajlik, ügyfeleink vannak Franciaországban, Svájcban, Spanyolországban, Magyarországon, az Egyesült Államokban és az Egyesült Arab Emírségekben.',
      },
    },
    {
      q: { fr: 'Qui construit l’outil ?', en: 'Who builds the tool?', hu: 'Ki építi az eszközt?' },
      a: {
        fr: 'Nathan Goutagny, le fondateur. Celui qui vous écoute est celui qui code : pas de commercial, pas de développeur junior entre vous.',
        en: 'Nathan Goutagny, the founder. The person who listens to you is the person who writes the code: no sales rep, no junior developer in between.',
        hu: 'Nathan Goutagny, az alapító. Aki meghallgatja Önt, az írja a kódot is. Nincs közvetítő: sem értékesítő, sem junior fejlesztő.',
      },
    },
    {
      q: { fr: 'Comment on commence ?', en: 'How do we start?', hu: 'Hogyan kezdjük?' },
      a: {
        fr: 'Par un audit gratuit : on regarde ensemble comment votre société travaille aujourd’hui, et vous repartez avec votre audit.',
        en: 'With a free audit: we look together at how your company works today, and you leave with your audit.',
        hu: 'Egy ingyenes audittal: közösen megnézzük, hogyan dolgozik ma a cége, és Ön magával viszi az auditját.',
      },
    },
  ],
}


/* ——— Briques communes aux pages piliers (mêmes faits, mêmes mots) ——— */
export const ROW_WAY = {
  criterion: { fr: 'Votre façon de travailler', en: 'The way you work', hu: 'Az Ön munkamódja' },
  market: { fr: 'Vous vous adaptez au logiciel', en: 'You adapt to the software', hu: 'Ön alkalmazkodik a szoftverhez' },
  custom: { fr: 'Le logiciel suit votre façon de faire', en: 'The software follows the way you work', hu: 'A szoftver az Ön munkamódját követi' },
}
export const ROW_OWN = {
  criterion: { fr: 'Propriété', en: 'Ownership', hu: 'Tulajdonjog' },
  market: { fr: 'Un abonnement, sur leurs serveurs', en: 'A subscription, on their servers', hu: 'Előfizetés, az ő szervereiken' },
  custom: { fr: 'Le code et les données sont à vous', en: 'The code and the data are yours', hu: 'A kód és az adatok az Önéi' },
}
export const ROW_CHANGE = {
  criterion: { fr: 'Une évolution dont vous avez besoin', en: 'A change you need', hu: 'Egy változtatás, amelyre szüksége van' },
  market: { fr: 'Elle attend leur feuille de route', en: 'It waits for their roadmap', hu: 'A fejlesztési ütemtervükre vár' },
  custom: { fr: 'Elle se construit quand vous en avez besoin', en: 'It gets built when you need it', hu: 'Akkor készül el, amikor szüksége van rá' },
}
export const FAQ_OWN = {
  q: { fr: 'À qui appartient le logiciel ?', en: 'Who owns the software?', hu: 'Kié a szoftver?' },
  a: {
    fr: 'À vous. Le code et les données vous appartiennent à 100 %, hébergés en Europe ou aux États-Unis selon où vous êtes.',
    en: 'You do. The code and the data are 100% yours, hosted in Europe or in the United States depending on where you are.',
    hu: 'Az Öné. A kód és az adatok 100%-ban az Ön tulajdonában vannak, Európában vagy az Egyesült Államokban tárolva, attól függően, hol működik.',
  },
}
export const FAQ_WHERE = {
  q: { fr: 'Travaillez-vous seulement au Monténégro ?', en: 'Do you only work in Montenegro?', hu: 'Csak Montenegróban dolgoznak?' },
  a: {
    fr: 'Non. Nous sommes basés à Tivat et rencontrons nos clients sur place autour de la baie de Kotor. Le reste du travail se fait à distance, avec des clients en France, en Suisse, en Espagne, en Hongrie, aux États-Unis et aux Émirats.',
    en: 'No. We are based in Tivat and meet clients in person around the Bay of Kotor. The rest of the work is remote, with clients in France, Switzerland, Spain, Hungary, the United States and the UAE.',
    hu: 'Nem. Tivatból dolgozunk, és a Kotori-öböl környékén személyesen találkozunk az ügyfeleinkkel. A munka többi része távolról zajlik, ügyfeleink vannak Franciaországban, Svájcban, Spanyolországban, Magyarországon, az Egyesült Államokban és az Egyesült Arab Emírségekben.',
  },
}
export const FAQ_WHO = {
  q: { fr: 'Qui construit l’outil ?', en: 'Who builds the tool?', hu: 'Ki építi az eszközt?' },
  a: {
    fr: 'Nathan Goutagny, le fondateur. Celui qui vous écoute est celui qui code : pas de commercial, pas de développeur junior entre vous.',
    en: 'Nathan Goutagny, the founder. The person who listens to you is the person who writes the code: no sales rep, no junior developer in between.',
    hu: 'Nathan Goutagny, az alapító. Aki meghallgatja Önt, az írja a kódot is. Nincs közvetítő: sem értékesítő, sem junior fejlesztő.',
  },
}
export const FAQ_START = {
  q: { fr: 'Comment on commence ?', en: 'How do we start?', hu: 'Hogyan kezdjük?' },
  a: {
    fr: 'Par un audit gratuit : on regarde ensemble comment vous travaillez aujourd’hui, et vous repartez avec votre audit.',
    en: 'With a free audit: we look together at how you work today, and you leave with your audit.',
    hu: 'Egy ingyenes audittal: közösen megnézzük, hogyan dolgozik ma, és Ön magával viszi az auditját.',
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
    alt: { fr: 'Yachts : prochain embarquement, avitaillement et brief d’équipage, démo', en: 'Yachts: next boarding, provisioning and crew brief, demo', hu: 'Jachtok: következő beszállás, ellátmány és legénységi eligazítás, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-yacht-charter', en: '/yacht-charter-software', hu: '/hu/jachtcharter-szoftver' },
  related: [
    { href: { fr: '/fr/logiciel-gestion-yacht-sur-mesure', en: '/yacht-management-software', hu: '/hu/jachtkezelo-szoftver' }, title: { fr: 'Logiciel de gestion de yachts sur mesure', en: 'Custom yacht management software', hu: 'Egyedi jachtkezelő szoftver' } },
  ],
  meta: {
    title: {
      fr: 'Logiciel de gestion de yacht charter sur mesure | NateSystem',
      en: 'Yacht Charter Management Software & CRM | NateSystem',
      hu: 'Jachtcharter-kezelő szoftver és CRM | NateSystem',
    },
    description: {
      fr: 'Demandes, disponibilités de la flotte, devis à vos couleurs, réservations, acomptes, APA et fichier clients, dans un outil fait pour vous. Le code est à vous.',
      en: 'Enquiries, fleet availability, proposals in your colours, bookings, deposits, APA and a charter CRM in one tool, built around your company. You own the code.',
      hu: 'Megkeresések, a flotta elérhetősége, árajánlatok az Ön arculatával, foglalások, előlegek, APA és charter-CRM egy eszközben, az Ön cégére építve. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Logiciel de gestion de yacht charter sur mesure', en: 'Custom yacht charter management software', hu: 'Egyedi jachtcharter-kezelő szoftver' },
  label: { fr: 'Yachting · Sociétés de charter · Brokers', en: 'Yachting · Charter companies · Brokers', hu: 'Jachtozás · Chartercégek · Brókerek' },
  h1: {
    fr: ['Un logiciel de gestion de yacht charter, ', 'de la première demande à l’APA.'],
    en: ['Yacht charter management software, ', 'from the first enquiry to the APA.'],
    hu: ['Jachtcharter-kezelő szoftver, ', 'az első megkereséstől az APA-ig.'],
  },
  sub: {
    fr: 'Toutes les demandes dans une seule liste, les disponibilités de la flotte avant de répondre, des devis montés depuis vos tarifs, et pour chaque réservation ce qui est payé et ce qui reste dû. Conçu et codé à Tivat, au bord de Porto Montenegro. Le code et les données vous appartiennent.',
    en: 'Every enquiry in one list, the fleet’s availability before you reply, quotes built from your rates, and for each booking what is paid and what is due. Designed and coded in Tivat, by Porto Montenegro. You own the code and the data.',
    hu: 'Minden megkeresés egyetlen listában, a flotta elérhetősége még a válasz előtt, az Ön áraiból összeállított árajánlatok, és minden foglalásnál, hogy mi van kifizetve és mi van még hátra. Tivatban tervezve és kódolva, Porto Montenegro mellett. A kód és az adatok az Ön tulajdonában vannak.',
  },
  answer: {
    fr: 'Un logiciel de gestion de yacht charter est l’outil sur lequel une société de charter fait tourner ses réservations : demandes, disponibilités de la flotte, devis, acomptes et soldes, APA et fichier clients. NateSystem le conçoit et le code à Tivat, au Monténégro, sur la façon dont une société de charter travaille déjà, plutôt que de vendre un produit tout fait auquel l’équipe doit s’adapter. Il tourne sur l’ordinateur du bureau et sur le téléphone à bord, et le code et les données appartiennent à la société.',
    en: 'Yacht charter management software is the tool a charter company runs its bookings on: enquiries, availability across the fleet, quotes, deposits and balances, the APA and the client file. NateSystem designs and codes it in Tivat, Montenegro, around the way one charter company already works, rather than selling a ready-made product the team has to adapt to. It runs on the office computer and on a phone on board, and the company owns the code and the data.',
    hu: 'A jachtcharter-kezelő szoftver az az eszköz, amelyen egy chartercég a foglalásait viszi: megkeresések, a flotta elérhetősége, árajánlatok, előlegek és fennmaradó összegek, az APA és az ügyfélnyilvántartás. A NateSystem a montenegrói Tivatban tervezi és kódolja, egy adott chartercég meglévő munkamódjára építve, ahelyett hogy kész terméket adna el, amelyhez a csapatnak alkalmazkodnia kell. Az irodai számítógépen és a fedélzeten, telefonon is fut, a kód és az adatok pedig a cég tulajdonában vannak.',
  },
  updated: '2026-12-13',
  whoTitle: {
    fr: ['Les sociétés qui ', 'mettent les yachts en charter.'],
    en: ['The companies that ', 'put yachts on charter.'],
    hu: ['A cégek, amelyek ', 'bérbe adják a jachtokat.'],
  },
  buildsTitle: {
    fr: ['De la demande ', 'au dernier justificatif.'],
    en: ['From the enquiry ', 'to the last receipt.'],
    hu: ['A megkereséstől ', 'az utolsó bizonylatig.'],
  },
  forWho: [
    {
      title: { fr: 'Sociétés de charter', en: 'Charter companies', hu: 'Chartercégek' },
      text: {
        fr: 'Les dates de toute la flotte d’un coup d’œil, des devis montés depuis vos tarifs, et chaque réservation suivie jusqu’au dernier paiement.',
        en: 'The whole fleet’s dates at a glance, quotes built from your rates, and every booking followed to the last payment.',
        hu: 'A teljes flotta időpontjai egy pillantással, az Ön áraiból összeállított árajánlatok, és minden foglalás követve az utolsó befizetésig.',
      },
    },
    {
      title: { fr: 'Charter et gestion dans la même société', en: 'Charter and management under one roof', hu: 'Charter és kezelés egy cégen belül' },
      text: {
        fr: 'Les réservations des clients de charter et les relevés des propriétaires, dans le même outil et sur les mêmes bateaux.',
        en: 'Bookings for charter guests and statements for yacht owners, in the same tool and on the same boats.',
        hu: 'A charterügyfelek foglalásai és a jachttulajdonosok kimutatásai ugyanabban az eszközben, ugyanazokon a hajókon.',
      },
    },
    {
      title: { fr: 'Brokers et agents', en: 'Brokers and agents', hu: 'Brókerek és ügynökök' },
      text: {
        fr: 'Clients, propriétaires et brokers avec leurs demandes au même endroit, avec l’historique de chaque charter.',
        en: 'Clients, owners and brokers with their requests in one place, with the history of every charter.',
        hu: 'Ügyfelek, tulajdonosok és brókerek a kéréseikkel egy helyen, minden charter előzményeivel.',
      },
    },
  ],
  pain: {
    fr: 'Une demande arrive sur WhatsApp en fin de soirée, pour le week-end qui vient. Quelqu’un regarde quel bateau est libre, refait un devis à la main, puis relance l’acompte, le solde et l’APA. Ce que les clients avaient aimé l’été dernier est dans un vieux fil ou dans la tête d’une seule personne. En pleine saison, les devis partent en retard et les détails se perdent entre ceux qui suivent le dossier.',
    en: 'An enquiry comes in on WhatsApp late in the evening, for the coming weekend. Someone checks which boat is free, rebuilds a quote by hand, then chases the deposit, the balance and the APA. What the guests enjoyed last summer sits in an old thread or in one person’s head. In high season, quotes go out late and details slip between the people handling the booking.',
    hu: 'Késő este érkezik egy megkeresés WhatsAppon, a közelgő hétvégére. Valaki megnézi, melyik hajó szabad, kézzel újraírja az árajánlatot, aztán utánajár az előlegnek, a fennmaradó összegnek és az APA-nak. Hogy mit szerettek a vendégek tavaly nyáron, az egy régi üzenetváltásban vagy egyetlen ember fejében van. Főszezonban az árajánlatok későn mennek ki, és a részletek elvesznek azok között, akik a foglalást intézik.',
  },
  builds: [
    {
      title: { fr: 'Toutes les demandes dans une liste', en: 'Every enquiry in one list', hu: 'Minden megkeresés egy listában' },
      text: {
        fr: 'Site internet, e-mail, WhatsApp ou broker : chaque demande arrive dans la même liste, avec une personne responsable.',
        en: 'From your website, email, WhatsApp or a broker: each enquiry lands in the same list, with one person in charge of it.',
        hu: 'Weboldal, e-mail, WhatsApp vagy bróker: minden megkeresés ugyanabba a listába érkezik, egy felelőssel.',
      },
    },
    {
      title: { fr: 'Les disponibilités de la flotte', en: 'Availability across the fleet', hu: 'A flotta elérhetősége' },
      text: {
        fr: 'Quel yacht est libre aux dates demandées, visible avant de répondre.',
        en: 'Which yacht is free on the requested dates, visible before you reply.',
        hu: 'Melyik jacht szabad a kért időpontokban, még a válasz előtt látható.',
      },
    },
    {
      title: { fr: 'Des devis à vos couleurs', en: 'Quotes in your colours', hu: 'Árajánlatok az Ön arculatával' },
      text: {
        fr: 'Montés depuis votre flotte et vos tarifs, envoyés comme votre propre proposition, sans tout refaire à la main.',
        en: 'Built from your fleet and your rates and sent as your own proposal, without starting from a blank page.',
        hu: 'Az Ön flottájából és áraiból összeállítva, saját ajánlataként elküldve, anélkül hogy mindent kézzel, elölről kellene kezdeni.',
      },
    },
    {
      title: { fr: 'Acomptes, soldes et APA', en: 'Deposits, balances and APA', hu: 'Előlegek, fennmaradó összegek és APA' },
      text: {
        fr: 'Pour chaque réservation : ce qui est payé, ce qui reste dû, et pour quand.',
        en: 'For each booking: what is paid, what is still due, and by when.',
        hu: 'Minden foglalásnál: mi van kifizetve, mi van még hátra, és mikorra.',
      },
    },
    {
      title: { fr: 'L’APA depuis le téléphone, à bord', en: 'The APA from a phone on board', hu: 'Az APA telefonról, a fedélzeten' },
      text: {
        fr: 'Chaque dépense saisie sur le moment avec la photo du ticket, à côté de l’acompte et du solde de la réservation.',
        en: 'Each expense recorded on the spot with a photo of the receipt, next to the deposit and the balance of the booking.',
        hu: 'Minden kiadás azonnal rögzítve, a nyugta fotójával, a foglalás előlege és fennmaradó összege mellett.',
      },
    },
    {
      title: { fr: 'Les factures de charter', en: 'Charter invoices', hu: 'Charterszámlák' },
      text: {
        fr: 'Elles partent de l’outil avec votre numérotation. Rien à ressaisir depuis un tableur.',
        en: 'They go out from the tool with your numbering. Nothing to retype from a spreadsheet.',
        hu: 'Az eszközből mennek ki, az Ön számozásával. Semmit nem kell táblázatból újra begépelni.',
      },
    },
    {
      title: { fr: 'Le fichier clients du charter', en: 'The charter CRM', hu: 'A charter-CRM' },
      text: {
        fr: 'Chaque client a sa fiche : ses charters passés, ses demandes, ses préférences et vos échanges. Celui qui reprend la demande sait tout de suite à qui il parle.',
        en: 'Each client has a record: past charters, requests, preferences and your exchanges. Whoever picks up the enquiry knows straight away who they are talking to.',
        hu: 'Minden ügyfélnek saját adatlapja van: korábbi charterek, kérések, preferenciák és a vele folytatott egyeztetések. Aki átveszi a megkeresést, azonnal tudja, kivel beszél.',
      },
    },
    {
      title: { fr: 'L’espace client', en: 'The client space', hu: 'Az ügyfélfelület' },
      text: {
        fr: 'Vos clients de charter voient ce qu’ils ont payé et ce qu’il leur reste à payer.',
        en: 'Your charter clients see what they have paid and what is left to pay.',
        hu: 'A charterügyfelei látják, mit fizettek már ki, és mennyi van még hátra.',
      },
    },
    {
      title: { fr: 'Check-in et check-out', en: 'Check-in and check-out', hu: 'Check-in és check-out' },
      text: {
        fr: 'Chaque yacht contrôlé à l’arrivée et au départ, photos à l’appui. Les tâches de maintenance vont à un responsable.',
        en: 'Each yacht checked in and out, with photos. Maintenance tasks go to the person in charge.',
        hu: 'Minden jacht ellenőrizve érkezéskor és távozáskor, fotókkal alátámasztva. A karbantartási feladatok a felelőshöz kerülnek.',
      },
    },
    {
      title: { fr: 'La journée de l’équipe', en: 'The team’s day', hu: 'A csapat napja' },
      text: {
        fr: 'Les tâches du jour, le calendrier partagé et ce qui demande une action, pour tout le bureau.',
        en: 'Today’s tasks, the shared calendar and what needs attention, for the whole office.',
        hu: 'A napi feladatok, a közös naptár és ami beavatkozást igényel, az egész irodának.',
      },
    },
  ],
  compare: {
    intro: {
      fr: 'Il existe de bons logiciels de charter prêts à l’emploi. Si l’un d’eux couvre votre façon de vendre et d’organiser vos charters, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand vos devis, vos extras et vos conditions de paiement ne rentrent pas dans leurs cases.',
      en: 'There is good ready-made charter software. If one of them covers the way you sell and run your charters, take it: the audit will tell you so. Custom makes sense when your quotes, extras and payment terms do not fit their boxes.',
      hu: 'Léteznek jó, dobozos charterszoftverek. Ha valamelyik lefedi, ahogyan Ön a chartereit értékesíti és szervezi, válassza azt: az audit megmondja. Az egyedi fejlesztésnek akkor van értelme, ha az árajánlatai, az extrái és a fizetési feltételei nem férnek bele a kereteikbe.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      {
        criterion: { fr: 'Le devis que reçoit votre client', en: 'The quote your client receives', hu: 'Az árajánlat, amelyet az ügyfele kap' },
        market: { fr: 'Leur modèle', en: 'Their template', hu: 'Az ő sablonjuk' },
        custom: { fr: 'Votre proposition, à vos couleurs', en: 'Your proposal, in your colours', hu: 'Az Ön ajánlata, az Ön arculatával' },
      },
      ROW_CHANGE,
      {
        criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when', hu: 'Akkor a jobb választás, ha' },
        market: { fr: 'Vos charters suivent le modèle standard', en: 'Your charters follow the standard model', hu: 'A charterei a szokásos modellt követik' },
        custom: { fr: 'Vous mêlez charter, gestion et services, et vos conditions changent d’un client à l’autre', en: 'You mix charter, management and services, and your terms change from one client to the next', hu: 'Ön a chartert, a kezelést és a szolgáltatásokat ötvözi, és a feltételei ügyfélről ügyfélre változnak' },
      },
    ],
  },
  faq: [
    {
      q: { fr: 'Peut-il remplacer notre tableur de réservations ?', en: 'Can it replace our charter booking spreadsheet?', hu: 'Kiválthatja a charterfoglalási táblázatunkat?' },
      a: {
        fr: 'Souvent, oui. Disponibilités, devis et réservations sont dans l’outil, avec ce qui est payé et ce qui reste dû pour chaque réservation. Certaines sociétés gardent leur outil de réservation ou de comptabilité, d’autres remplacent leurs tableurs et leurs fils WhatsApp : l’audit décide de ce qu’on garde.',
        en: 'Often, yes. Availability, quotes and bookings sit in the tool, with what is paid and what is due for each booking. Some companies keep their booking or accounting tool, others replace spreadsheets and WhatsApp threads. The audit decides what stays.',
        hu: 'Gyakran igen. Az elérhetőség, az árajánlatok és a foglalások az eszközben vannak, minden foglalásnál azzal, hogy mi van kifizetve és mi van még hátra. Egyes cégek megtartják a foglalási vagy könyvelési eszközüket, mások táblázatokat és WhatsApp-beszélgetéseket váltanak ki. Az audit dönti el, mi marad.',
      },
    },
    {
      q: { fr: 'Est-ce un CRM pour le yacht charter ?', en: 'Is it a yacht charter CRM?', hu: 'Ez egy jachtcharter-CRM?' },
      a: {
        fr: 'Oui. Clients, propriétaires, brokers et leurs demandes y sont réunis, avec l’historique de chaque charter : les devis et les relances partent de ce que vous savez déjà.',
        en: 'Yes. Clients, owners, brokers and their requests sit in one place, with the history of every charter, so quotes and follow-ups start from what you already know.',
        hu: 'Igen. Az ügyfelek, a tulajdonosok, a brókerek és a kéréseik egy helyen vannak, minden charter előzményeivel, így az árajánlatok és az utánkövetés abból indul ki, amit már tud.',
      },
    },
    {
      q: { fr: 'Les devis peuvent-ils partir à nos couleurs ?', en: 'Can quotes go out as proposals in our branding?', hu: 'Mehetnek ki az árajánlatok a saját arculatunkkal?' },
      a: {
        fr: 'Oui. Le devis se monte depuis votre flotte et vos tarifs, à vos couleurs : le client reçoit une proposition qui ressemble à votre société.',
        en: 'Yes. The quote is built from your fleet and your rates, in your colours, so the client receives a proposal that looks like your company.',
        hu: 'Igen. Az árajánlat az Ön flottájából és áraiból áll össze, az Ön arculatával, így az ügyfél olyan ajánlatot kap, amely az Ön cégét tükrözi.',
      },
    },
    {
      q: { fr: 'Comment l’APA est-elle suivie ?', en: 'How is the APA tracked?', hu: 'Hogyan követhető az APA?' },
      a: {
        fr: 'Avec la réservation : acompte, solde et APA côte à côte, avec ce qui est payé, ce qui reste dû et pour quand. À bord, chaque dépense est saisie depuis un téléphone avec la photo du ticket.',
        en: 'With the booking: deposit, balance and APA side by side, with what has been paid, what is still due and by when. On board, each expense is recorded from a phone with a photo of the receipt.',
        hu: 'A foglalással együtt: előleg, fennmaradó összeg és APA egymás mellett, azzal, hogy mi van kifizetve, mi van még hátra, és mikorra. A fedélzeten minden kiadást telefonról rögzítenek, a nyugta fotójával.',
      },
    },
    {
      q: { fr: 'Les brokers ont-ils leur place ?', en: 'Do brokers fit in?', hu: 'A brókerek is helyet kapnak benne?' },
      a: {
        fr: 'Oui. Les brokers et leurs demandes sont au même endroit que vos clients, avec l’historique de chaque charter.',
        en: 'Yes. Brokers and their requests sit in the same place as your clients, with the history of every charter.',
        hu: 'Igen. A brókerek és a kéréseik ugyanott vannak, ahol az ügyfelei, minden charter előzményeivel.',
      },
    },
    {
      q: { fr: 'Nous gérons aussi des yachts pour des propriétaires. C’est couvert ?', en: 'We also manage yachts for owners. Is that covered?', hu: 'Tulajdonosok jachtjait is kezeljük. Ez is benne van?' },
      a: {
        fr: 'Oui, dans le même outil : les dépenses par yacht avec leurs factures, et le relevé mensuel du propriétaire, envoyé après votre validation. Cette partie est décrite sur notre page logiciel de gestion de yachts.',
        en: 'Yes, in the same tool: expenses per yacht with their invoices, and the monthly owner statement, sent once you approve it. That side is described on our yacht management software page.',
        hu: 'Igen, ugyanabban az eszközben: a jachtonkénti kiadások a számláikkal, és a tulajdonos havi kimutatása, amely az Ön jóváhagyása után megy ki. Ezt a részt a jachtkezelő szoftverről szóló oldalunk írja le.',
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
    alt: { fr: 'Conciergerie : les demandes à traiter, démo', en: 'Concierge: the requests to handle, demo', hu: 'Concierge: a kezelendő kérések, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-conciergerie-de-luxe', en: '/luxury-concierge-software', hu: '/hu/luxus-concierge-szoftver' },
  meta: {
    title: { fr: 'Logiciel sur mesure pour conciergerie de luxe | NateSystem', en: 'Luxury Concierge Company Software | NateSystem', hu: 'Egyedi szoftver luxus concierge-cégeknek | NateSystem' },
    description: {
      fr: 'Demandes, préférences clients, prestataires, devis et facturation au même endroit : un logiciel construit autour de votre conciergerie. Le code vous appartient.',
      en: 'Requests, client preferences, partners, quotes and invoicing in one place: software built around your concierge or travel design company. You own the code.',
      hu: 'Kérések, ügyfélpreferenciák, partnerek, árajánlatok és számlázás egy helyen: szoftver az Ön concierge- vagy utazástervező cégére építve. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Logiciel sur mesure pour conciergerie de luxe', en: 'Custom software for luxury concierge services', hu: 'Egyedi szoftver luxus concierge-szolgáltatásokhoz' },
  label: { fr: 'Conciergerie privée · Lifestyle · Travel designers', en: 'Private concierge · Lifestyle management · Travel designers', hu: 'Privát concierge · Lifestyle-menedzsment · Utazástervezők' },
  h1: {
    fr: ['Un logiciel pour votre conciergerie, ', 'qui se souvient de chaque client.'],
    en: ['Software for luxury concierge companies ', 'that remembers every client.'],
    hu: ['Szoftver az Ön concierge-cégének, ', 'amely emlékszik minden ügyfélre.'],
  },
  sub: {
    fr: 'Les demandes, les préférences, les prestataires, les devis et la facturation au même endroit, construits sur la façon dont votre maison travaille déjà. Le code et les données vous appartiennent.',
    en: 'Requests, preferences, partners, quotes and invoicing in one place, shaped on the way your house already works. You own the code and the data.',
    hu: 'Kérések, preferenciák, partnerek, árajánlatok és számlázás egy helyen, ahhoz igazítva, ahogyan az Ön vállalkozása már ma is dolgozik. A kód és az adatok az Ön tulajdonában vannak.',
  },
  answer: {
    fr: 'Un logiciel de conciergerie de luxe sur mesure réunit les demandes, les préférences de chaque client, les prestataires, les devis et les factures au même endroit, sur la façon dont la maison travaille déjà. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les conciergeries privées, les travel designers, les DMC et les conciergeries de destination. Les prestataires voient leur mission sans le numéro du client, et la conciergerie possède le code et les données.',
    en: 'Custom luxury concierge software keeps every request, each client’s preferences, partners, quotes and invoices in one place, shaped on the way the house already works. NateSystem designs and codes it in Tivat, Montenegro, for private concierge services, travel designers, DMCs and destination concierges. Partners see their job without the client’s number, and the concierge owns the code and the data.',
    hu: 'Az egyedi luxus concierge-szoftver egy helyen tart minden kérést, az egyes ügyfelek preferenciáit, a partnereket, az árajánlatokat és a számlákat, ahhoz igazítva, ahogyan a vállalkozás már ma is dolgozik. A NateSystem a montenegrói Tivatban tervezi és kódolja privát concierge-szolgáltatóknak, utazástervezőknek, DMC-knek és desztinációs concierge-cégeknek. A partnerek az ügyfél telefonszáma nélkül látják a feladatukat, a kód és az adatok pedig a concierge-cég tulajdonában vannak.',
  },
  updated: '2026-12-05',
  whoTitle: { fr: ['Les maisons qui servent ', 'une clientèle exigeante.'], en: ['Houses that serve ', 'demanding clients.'], hu: ['Vállalkozások, amelyek ', 'igényes ügyfeleket szolgálnak ki.'] },
  buildsTitle: { fr: ['Chaque demande suivie, ', 'jusqu’à la facture.'], en: ['Every request followed ', 'through to the invoice.'], hu: ['Minden kérés követve, ', 'egészen a számláig.'] },
  forWho: [
    {
      title: { fr: 'Conciergeries privées', en: 'Private concierge services', hu: 'Privát concierge-szolgáltatók' },
      text: { fr: 'Les demandes de vos clients, à toute heure, attribuées et suivies jusqu’au bout.', en: 'Your clients’ requests, at any hour, assigned and followed through.', hu: 'Az ügyfelei kérései, a nap bármely órájában, kiosztva és végig követve.' },
    },
    {
      title: { fr: 'Travel designers et DMC', en: 'Travel designers and DMCs', hu: 'Utazástervezők és DMC-k' },
      text: { fr: 'Devis, itinéraires et partenaires confirmés, sans relance à la main.', en: 'Quotes, itineraries and confirmed partners, without chasing by hand.', hu: 'Árajánlatok, útitervek és visszaigazolt partnerek, kézi utánajárás nélkül.' },
    },
    {
      title: { fr: 'Conciergeries de destination', en: 'Destination concierges', hu: 'Desztinációs concierge-cégek' },
      text: { fr: 'Villas, transferts, chefs et réservations pour vos clients de passage, au même endroit.', en: 'Villas, transfers, chefs and reservations for your visiting clients, in one place.', hu: 'Villák, transzferek, séfek és foglalások az odalátogató ügyfeleinek, egy helyen.' },
    },
  ],
  pain: {
    fr: 'Tout arrive sur WhatsApp, à toute heure, et tout passe par vous : chaque devis refait à la main, savoir quel partenaire a confirmé, ce que tel client préfère, ce qu’il reste à facturer. Et ce qu’il faut savoir sur chaque client tient dans la tête d’une ou deux personnes.',
    en: 'Everything comes in on WhatsApp, at all hours, and everything goes through you: every quote rebuilt by hand, which partner confirmed, what this client prefers, what is left to invoice. And what you need to know about each client sits in the heads of one or two people.',
    hu: 'Minden WhatsAppon érkezik, a nap bármely órájában, és minden Önön keresztül megy: minden árajánlat kézzel újraírva, melyik partner igazolt vissza, mit szeret ez az ügyfél, mit kell még kiszámlázni. És amit az egyes ügyfelekről tudni kell, az egy-két ember fejében van.',
  },
  builds: [
    { title: { fr: 'Toutes les demandes au même endroit', en: 'Every request in one place', hu: 'Minden kérés egy helyen' }, text: { fr: 'Attribuées à quelqu’un, avec leur statut, d’où qu’elles viennent.', en: 'Assigned to someone, with their status, wherever they come from.', hu: 'Valakihez hozzárendelve, az állapotukkal, bárhonnan érkeznek is.' } },
    { title: { fr: 'La fiche de chaque client', en: 'Each client’s profile', hu: 'Minden ügyfél adatlapja' }, text: { fr: 'Ses préférences, ses adresses, ses habitudes et tout ce qui a été fait pour lui, retrouvés en un instant.', en: 'Their preferences, addresses, habits and everything done for them, found in a second.', hu: 'A preferenciái, a címei, a szokásai és minden, amit érte tettek, egy pillanat alatt előkeresve.' } },
    { title: { fr: 'Les devis et les itinéraires', en: 'Quotes and itineraries', hu: 'Árajánlatok és útitervek' }, text: { fr: 'Montés depuis votre grille de prix, à vos couleurs.', en: 'Built from your price grid, in your colours.', hu: 'Az Ön árlistájából összeállítva, az Ön arculatával.' } },
    { title: { fr: 'Les prestataires et partenaires', en: 'Suppliers and partners', hu: 'Szolgáltatók és partnerek' }, text: { fr: 'Qui a accepté, qui a refusé, qui relancer. Vos prestataires voient leur mission, jamais le numéro de vos clients.', en: 'Who accepted, who declined, who to chase. Your suppliers see their mission, never your clients’ numbers.', hu: 'Ki fogadta el, ki utasította el, kit kell emlékeztetni. A szolgáltatói látják a feladatukat, az ügyfelei telefonszámát soha.' } },
    { title: { fr: 'Forfaits et extras', en: 'Packages and extras', hu: 'Csomagok és extrák' }, text: { fr: 'Ce qui est compris dans le forfait, ce qui se facture en plus, et chaque extra retrouvé sur la facture.', en: 'What the package includes, what is billed on top, and every extra back on the invoice.', hu: 'Mit tartalmaz a csomag, mi számlázandó külön, és minden extra megjelenik a számlán.' } },
    { title: { fr: 'La facturation', en: 'Invoicing', hu: 'Számlázás' }, text: { fr: 'Les factures préparées depuis ce qui a été fait, numérotées et prêtes à partir.', en: 'Invoices prepared from what was done, numbered and ready to send.', hu: 'A számlák az elvégzett munkából készülnek, számozva és küldésre készen.' } },
    { title: { fr: 'Les tâches récurrentes', en: 'Recurring tasks', hu: 'Ismétlődő feladatok' }, text: { fr: 'Chaque jour, chaque semaine ou tel jour : elles se créent seules et se cochent sur place, preuve à l’appui.', en: 'Daily, weekly or on a set day: they create themselves and get ticked off on site, with proof.', hu: 'Naponta, hetente vagy egy adott napon: maguktól jönnek létre, és a helyszínen pipálják ki őket, igazolással együtt.' } },
    { title: { fr: 'Le compte rendu du client', en: 'The client report', hu: 'Az ügyfélnek szóló beszámoló' }, text: { fr: 'Ce qui a été fait pour lui dans le mois, prêt à envoyer.', en: 'What was done for them this month, ready to send.', hu: 'Amit a hónapban érte tettek, küldésre készen.' } },
  ],
  compare: {
    intro: {
      fr: 'Il existe des logiciels de conciergerie prêts à l’emploi, souvent pensés pour la location saisonnière ou pour l’hôtellerie. Si l’un d’eux couvre ce que vous faites, prenez-le : l’audit vous le dira. Le sur mesure se justifie quand votre service ne rentre pas dans leurs cases.',
      en: 'There are ready-made concierge tools, often designed for short-term rentals or for hotels. If one of them covers what you do, take it: the audit will tell you so. Custom makes sense when your service does not fit their boxes.',
      hu: 'Léteznek dobozos concierge-eszközök, gyakran rövid távú szálláskiadásra vagy szállodákra tervezve. Ha valamelyik lefedi, amit Ön csinál, válassza azt: az audit megmondja. Az egyedi fejlesztésnek akkor van értelme, ha az Ön szolgáltatása nem fér bele a kereteikbe.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      { criterion: { fr: 'Ce que voient vos clients', en: 'What your clients see', hu: 'Amit az ügyfelei látnak' }, market: { fr: 'L’interface d’un éditeur', en: 'A vendor’s interface', hu: 'Egy szoftvercég felülete' }, custom: { fr: 'Votre maison, à vos couleurs', en: 'Your house, in your colours', hu: 'Az Ön vállalkozása, az Ön arculatával' } },
      ROW_CHANGE,
      { criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when', hu: 'Akkor a jobb választás, ha' }, market: { fr: 'Votre service suit un format standard', en: 'Your service follows a standard format', hu: 'A szolgáltatása szabványos formát követ' }, custom: { fr: 'Chaque client a ses habitudes et chaque demande est différente', en: 'Every client has their habits and every request is different', hu: 'Minden ügyfélnek megvannak a szokásai, és minden kérés más' } },
    ],
  },
  faq: [
    {
      q: { fr: 'Mes clients écrivent sur WhatsApp. Que devient ce canal ?', en: 'My clients write on WhatsApp. What happens to that?', hu: 'Az ügyfeleim WhatsAppon írnak. Mi lesz ezzel a csatornával?' },
      a: {
        fr: 'Vos clients continuent de vous écrire où ils veulent. Chaque demande est notée dans l’outil, attribuée et suivie, pour que rien ne reste dans un téléphone.',
        en: 'Your clients keep writing wherever they like. Each request is logged in the tool, assigned and followed, so nothing stays stuck in a phone.',
        hu: 'Az ügyfelei továbbra is ott írnak Önnek, ahol szeretnének. Minden kérés bekerül az eszközbe, kiosztva és követve, így semmi sem ragad bent egy telefonban.',
      },
    },
    /* Questions longues de la niche (05/12/2026), dans le périmètre livré. */
    {
      q: { fr: 'Comment le logiciel garde-t-il les préférences de chaque client ?', en: 'How does the software remember each client’s preferences?', hu: 'Hogyan jegyzi meg a szoftver az egyes ügyfelek preferenciáit?' },
      a: {
        fr: 'Chaque client a sa fiche : préférences, adresses, habitudes et tout ce qui a été fait pour lui. Celui qui prend la demande suivante part de là.',
        en: 'Each client has a profile with their preferences, addresses, habits and everything done for them. Whoever takes the next request starts from it.',
        hu: 'Minden ügyfélnek saját adatlapja van: preferenciák, címek, szokások és minden, amit érte tettek. Aki a következő kérést átveszi, onnan indul.',
      },
    },
    {
      q: { fr: 'Nos prestataires voient-ils les coordonnées de nos clients ?', en: 'Do our suppliers see our clients’ contact details?', hu: 'Látják a szolgáltatóink az ügyfeleink elérhetőségeit?' },
      a: {
        fr: 'Non. Le prestataire voit sa mission et répond s’il l’accepte. Les numéros de vos clients restent chez vous.',
        en: 'No. A supplier sees their mission and replies whether they accept it. Your clients’ numbers stay with you.',
        hu: 'Nem. A szolgáltató a saját feladatát látja, és jelzi, hogy elvállalja-e. Az ügyfelei telefonszáma Önnél marad.',
      },
    },
    {
      q: { fr: 'Les extras hors forfait se retrouvent-ils sur la facture ?', en: 'Do extras on top of a package end up on the invoice?', hu: 'A csomagon felüli extrák is rákerülnek a számlára?' },
      a: {
        fr: 'Oui. L’outil sait ce que comprend le forfait et ce qui est facturé en plus, et chaque extra revient sur la facture.',
        en: 'Yes. The tool knows what the package includes and what is billed on top, and every extra comes back on the invoice.',
        hu: 'Igen. Az eszköz tudja, mit tartalmaz a csomag és mi számlázandó külön, és minden extra megjelenik a számlán.',
      },
    },
    {
      q: { fr: 'Peut-on envoyer à chaque client un compte rendu du mois ?', en: 'Can we send each client a monthly report?', hu: 'Küldhetünk minden ügyfélnek havi beszámolót?' },
      a: {
        fr: 'Oui. Ce qui a été fait pour lui dans le mois est prêt à envoyer, tiré de ce que l’équipe a noté au fil des demandes.',
        en: 'Yes. What was done for them during the month is ready to send, drawn from what the team logged request by request.',
        hu: 'Igen. Amit a hónap során érte tettek, küldésre készen áll, abból összeállítva, amit a csapat kérésről kérésre rögzített.',
      },
    },
    FAQ_OWN,
    {
      q: { fr: 'Est-ce adapté à un travel designer ?', en: 'Does it work for a travel designer?', hu: 'Utazástervezőnek is megfelel?' },
      a: {
        fr: 'Oui. Les devis et les itinéraires se montent depuis votre grille de prix, et chaque partenaire voit sa mission sans voir vos clients.',
        en: 'Yes. Quotes and itineraries are built from your price grid, and each partner sees their mission without seeing your clients.',
        hu: 'Igen. Az árajánlatok és az útitervek az Ön árlistájából állnak össze, és minden partner látja a feladatát anélkül, hogy az ügyfeleit látná.',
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
    alt: { fr: 'Séjours : chiffres de la saison et réservations par villa, démo', en: 'Stays: season figures and bookings per villa, demo', hu: 'Tartózkodások: a szezon számai és a foglalások villánként, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    host: 'app.demeures-cimes.demo',
    ratio: '1440 / 820',
  },
  path: { fr: '/fr/logiciel-gestion-villas-de-luxe', en: '/luxury-villa-management-software', hu: '/hu/luxusvilla-kezelo-szoftver' },
  meta: {
    title: { fr: 'Logiciel de gestion de villas et domaines de luxe', en: 'Luxury Villa & Estate Management Software | NateSystem', hu: 'Luxusvilla- és birtokkezelő szoftver | NateSystem' },
    description: {
      fr: 'Interventions, prestataires, propriétaires, facturation : un logiciel sur mesure pour gérer villas, chalets et domaines de luxe. Le code vous appartient.',
      en: 'Jobs, suppliers, owners and invoicing in one place: custom software to manage luxury villas, chalets and estates. You own the code.',
      hu: 'Helyszíni munkák, szolgáltatók, tulajdonosok és számlázás egy helyen: egyedi szoftver luxusvillák, faházak és birtokok kezelésére. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Logiciel de gestion de villas et domaines de luxe', en: 'Luxury villa and estate management software', hu: 'Luxusvilla- és birtokkezelő szoftver' },
  label: { fr: 'Villas · Chalets · Domaines · Hôtels particuliers', en: 'Villas · Chalets · Estates · Private residences', hu: 'Villák · Faházak · Birtokok · Magánrezidenciák' },
  h1: {
    fr: ['Un logiciel pour gérer vos villas, ', 'maison par maison.'],
    en: ['Villa and estate management software, ', 'house by house.'],
    hu: ['Villa- és birtokkezelő szoftver, ', 'házról házra.'],
  },
  sub: {
    fr: 'Les interventions, les prestataires, les propriétaires et la facturation au même endroit, construits sur la façon dont vous gérez déjà vos maisons. Le code et les données vous appartiennent.',
    en: 'Jobs, suppliers, owners and invoicing in one place, shaped on the way you already run your houses. You own the code and the data.',
    hu: 'Helyszíni munkák, szolgáltatók, tulajdonosok és számlázás egy helyen, ahhoz igazítva, ahogyan Ön már ma is kezeli a házait. A kód és az adatok az Ön tulajdonában vannak.',
  },
  answer: {
    fr: 'Un logiciel de gestion de villas sur mesure suit chaque maison : interventions prouvées en photo, tâches récurrentes, prestataires, linge et stocks, extras refacturés et compte rendu à chaque propriétaire. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les gestionnaires de villas et de chalets, les domaines, les résidences privées et les conciergeries de propriétés. Le gestionnaire possède le code et les données.',
    en: 'Custom villa management software follows each house: jobs proven with photos, recurring tasks, suppliers, linen and stock, extras recharged and a report for each owner. NateSystem designs and codes it in Tivat, Montenegro, for villa and chalet managers, estates, private residences and property concierge services. The manager owns the code and the data.',
    hu: 'Az egyedi villakezelő szoftver minden házat követ: fotóval igazolt munkák, ismétlődő feladatok, szolgáltatók, textília és készlet, továbbszámlázott extrák és beszámoló minden tulajdonosnak. A NateSystem a montenegrói Tivatban tervezi és kódolja villák és faházak kezelőinek, birtokoknak, magánrezidenciáknak és ingatlangondozó concierge-cégeknek. A kód és az adatok a kezelő tulajdonában vannak.',
  },
  updated: '2026-12-05',
  whoTitle: { fr: ['Ceux qui gèrent ', 'les maisons des autres.'], en: ['The people who run ', 'other people’s homes.'], hu: ['Akik mások ', 'otthonait kezelik.'] },
  buildsTitle: { fr: ['Chaque maison, ', 'son propriétaire, ses interventions.'], en: ['Every house, ', 'its owner, its jobs.'], hu: ['Minden ház, ', 'a tulajdonosa, a munkái.'] },
  forWho: [
    {
      title: { fr: 'Gestion de villas et chalets', en: 'Villa and chalet management', hu: 'Villák és faházak kezelése' },
      text: { fr: 'Chaque maison, ses interventions et son propriétaire, suivis.', en: 'Every house, its jobs and its owner, kept on track.', hu: 'Minden ház, a munkái és a tulajdonosa, nyomon követve.' },
    },
    {
      title: { fr: 'Domaines et hôtels particuliers', en: 'Estates and private residences', hu: 'Birtokok és magánrezidenciák' },
      text: { fr: 'Le personnel, l’entretien et les prestataires d’une grande propriété, coordonnés au même endroit.', en: 'The staff, upkeep and suppliers of a large property, coordinated in one place.', hu: 'Egy nagy ingatlan személyzete, karbantartása és szolgáltatói, egy helyen összehangolva.' },
    },
    {
      title: { fr: 'Conciergeries de propriétés', en: 'Property concierge services', hu: 'Ingatlangondozó concierge-cégek' },
      text: { fr: 'Les passages, les tâches récurrentes et les extras, prouvés et facturés.', en: 'Visits, recurring tasks and extras, proven and invoiced.', hu: 'Látogatások, ismétlődő feladatok és extrák, igazolva és kiszámlázva.' },
    },
  ],
  pain: {
    fr: 'Vous pourriez gérer plus de maisons, mais chaque nouveau bien met des semaines à être prêt, les prestataires se coordonnent un par un, et les propriétaires attendent des nouvelles. Pour prouver qu’un passage a été fait, il faut retrouver la bonne photo dans le bon téléphone.',
    en: 'You could manage more homes, but every new property takes weeks to get ready, suppliers are coordinated one by one, and owners are waiting for news. To prove a visit was made, someone has to find the right photo on the right phone.',
    hu: 'Több házat is kezelhetne, de minden új ingatlan előkészítése hetekig tart, a szolgáltatókat egyenként kell összehangolni, a tulajdonosok pedig hírekre várnak. Ahhoz, hogy igazolni lehessen egy látogatást, valakinek meg kell keresnie a megfelelő fotót a megfelelő telefonon.',
  },
  builds: [
    { title: { fr: 'Les interventions', en: 'Jobs', hu: 'Helyszíni munkák' }, text: { fr: 'Planifiées, attribuées, suivies et prouvées en photo, maison par maison.', en: 'Scheduled, assigned, tracked and proven with photos, house by house.', hu: 'Ütemezve, kiosztva, követve és fotóval igazolva, házról házra.' } },
    { title: { fr: 'Les tâches récurrentes', en: 'Recurring tasks', hu: 'Ismétlődő feladatok' }, text: { fr: 'Chaque jour, chaque semaine ou tel jour : elles se créent seules et se cochent sur place.', en: 'Daily, weekly or on a set day: they create themselves and get ticked off on site.', hu: 'Naponta, hetente vagy egy adott napon: maguktól jönnek létre, és a helyszínen pipálják ki őket.' } },
    { title: { fr: 'Le compte rendu du propriétaire', en: 'The owner report', hu: 'A tulajdonosi beszámoló' }, text: { fr: 'Préparé depuis le terrain, avec ce qui a été fait et ce qui a été dépensé, envoyé à temps.', en: 'Prepared from the field, with what was done and what was spent, sent on time.', hu: 'A terepről összeállítva, azzal, hogy mi készült el és mennyit költöttek, időben elküldve.' } },
    { title: { fr: 'Forfaits, extras et refacturation', en: 'Packages, extras and recharges', hu: 'Csomagok, extrák és továbbszámlázás' }, text: { fr: 'Ce qui est compris, ce qui est en plus, et les dépenses refacturées au prix coûtant ou avec votre commission.', en: 'What is included, what is extra, and expenses recharged at cost or with your commission.', hu: 'Mi tartozik bele, mi extra, és a kiadások továbbszámlázva önköltségen vagy az Ön jutalékával.' } },
    { title: { fr: 'La mise en route d’un nouveau bien', en: 'Onboarding a new property', hu: 'Egy új ingatlan beüzemelése' }, text: { fr: 'Chaque étape suivie jusqu’à ce que la maison soit prête.', en: 'Every step followed until the house is ready.', hu: 'Minden lépés követve, amíg a ház készen nem áll.' } },
    { title: { fr: 'Les prestataires et le personnel', en: 'Suppliers and staff', hu: 'Szolgáltatók és személyzet' }, text: { fr: 'Qui intervient où et quand, et le pointage du personnel, photo comprise.', en: 'Who works where and when, and staff clock-in, photo included.', hu: 'Ki hol és mikor dolgozik, és a személyzet jelenléti nyilvántartása, fotóval együtt.' } },
    { title: { fr: 'Le linge et les stocks', en: 'Linen and stock', hu: 'Textília és készlet' }, text: { fr: 'Ce qui sort, ce qui revient et ce qu’il faut racheter, maison par maison.', en: 'What goes out, what comes back and what to reorder, house by house.', hu: 'Mi megy ki, mi jön vissza, és mit kell újrarendelni, házról házra.' } },
    { title: { fr: 'Les espaces propriétaires', en: 'Owner spaces', hu: 'Tulajdonosi felületek' }, text: { fr: 'Chaque propriétaire voit sa maison, ses comptes rendus et ses documents.', en: 'Each owner sees their house, their reports and their documents.', hu: 'Minden tulajdonos látja a házát, a beszámolóit és a dokumentumait.' } },
  ],
  compare: {
    intro: {
      fr: 'Les logiciels de location saisonnière du marché sont faits pour les réservations et les annonces. Si votre activité, c’est surtout ça, prenez-en un : l’audit vous le dira. Le sur mesure se justifie quand le cœur du métier, c’est l’entretien, les prestataires et des propriétaires exigeants.',
      en: 'Short-term rental software is built for bookings and listings. If that is most of what you do, take one: the audit will tell you so. Custom makes sense when the heart of the job is upkeep, suppliers and demanding owners.',
      hu: 'A rövid távú szálláskiadásra készült szoftverek a foglalásokra és a hirdetésekre épülnek. Ha a tevékenysége nagyrészt ebből áll, válasszon egyet: az audit megmondja. Az egyedi fejlesztésnek akkor van értelme, ha a munka lényege a karbantartás, a szolgáltatók és az igényes tulajdonosok.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      { criterion: { fr: 'Ce que voient vos propriétaires', en: 'What your owners see', hu: 'Amit a tulajdonosai látnak' }, market: { fr: 'Le portail d’un éditeur', en: 'A vendor’s portal', hu: 'Egy szoftvercég portálja' }, custom: { fr: 'Votre portail, à vos couleurs', en: 'Your portal, in your colours', hu: 'Az Ön portálja, az Ön arculatával' } },
      ROW_CHANGE,
      { criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when', hu: 'Akkor a jobb választás, ha' }, market: { fr: 'Vous louez surtout à la nuitée sur les plateformes', en: 'You mostly rent by the night on platforms', hu: 'Főleg éjszakánként ad ki, platformokon keresztül' }, custom: { fr: 'Vous entretenez des maisons pour leurs propriétaires, toute l’année', en: 'You look after homes for their owners, all year round', hu: 'Egész évben gondozza a házakat a tulajdonosaik megbízásából' } },
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il abandonner notre outil de réservation ?', en: 'Do we have to drop our booking tool?', hu: 'Le kell mondanunk a foglalási eszközünkről?' },
      a: {
        fr: 'Non. Si vous louez aussi à la nuitée, votre outil de réservation peut rester. L’outil sur mesure prend l’entretien, les prestataires et la relation avec les propriétaires. L’audit décide de ce qu’on garde.',
        en: 'No. If you also rent by the night, your booking tool can stay. The custom tool takes care of upkeep, suppliers and owner relations. The audit decides what stays.',
        hu: 'Nem. Ha éjszakánként is kiad, a foglalási eszköze maradhat. Az egyedi eszköz a karbantartást, a szolgáltatókat és a tulajdonosokkal való kapcsolatot viszi. Az audit dönti el, mi marad.',
      },
    },
    /* Questions longues de la niche (05/12/2026), dans le périmètre livré. */
    {
      q: { fr: 'Comment le propriétaire sait-il que le travail a été fait ?', en: 'How does the owner know the work was done?', hu: 'Honnan tudja a tulajdonos, hogy a munka elkészült?' },
      a: {
        fr: 'Chaque intervention est prouvée en photo sur place. Le compte rendu propriétaire en part, avec ce qui a été fait et ce qui a été dépensé, et le propriétaire le retrouve dans son espace.',
        en: 'Each job is proven with photos on site. The owner report is prepared from them, with what was done and what was spent, and the owner finds it in their own space.',
        hu: 'Minden munkát a helyszínen fotóval igazolnak. Ezekből készül a tulajdonosi beszámoló, azzal, hogy mi készült el és mennyit költöttek, és a tulajdonos a saját felületén találja meg.',
      },
    },
    {
      q: { fr: 'Peut-on refacturer les dépenses et les extras au propriétaire ?', en: 'Can we recharge expenses and extras to the owner?', hu: 'Továbbszámlázhatjuk a kiadásokat és az extrákat a tulajdonosnak?' },
      a: {
        fr: 'Oui. L’outil sépare ce que comprend le forfait de ce qui est en plus, et refacture les dépenses au prix coûtant ou avec votre commission.',
        en: 'Yes. The tool separates what the package includes from what is extra, and recharges expenses at cost or with your commission.',
        hu: 'Igen. Az eszköz elkülöníti, mit tartalmaz a csomag és mi extra, a kiadásokat pedig önköltségen vagy az Ön jutalékával számlázza tovább.',
      },
    },
    {
      q: { fr: 'Peut-il suivre le linge et les stocks maison par maison ?', en: 'Can it track linen and stock house by house?', hu: 'Követhető vele a textília és a készlet házanként?' },
      a: {
        fr: 'Oui. Ce qui part, ce qui revient et ce qu’il faut recommander, pour chaque maison.',
        en: 'Yes. What goes out, what comes back and what to reorder, for each house.',
        hu: 'Igen. Mi megy ki, mi jön vissza, és mit kell újrarendelni, minden háznál.',
      },
    },
    FAQ_OWN,
    {
      q: { fr: 'Les équipes peuvent-elles l’utiliser sur place ?', en: 'Can the team use it on site?', hu: 'Használhatja a csapat a helyszínen?' },
      a: {
        fr: 'Oui. Les interventions se cochent depuis un téléphone, photos comprises, dans chaque maison.',
        en: 'Yes. Jobs are ticked off from a phone, photos included, in every house.',
        hu: 'Igen. A munkákat telefonról pipálják ki, fotókkal együtt, minden házban.',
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
    alt: { fr: 'Application de l’équipe d’étage : la journée d’une gouvernante, démo', en: 'Housekeeping app: a housekeeper’s day, demo', hu: 'Az emeleti személyzet alkalmazása: egy szobaasszony napja, demó' },
    caption: { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' },
    ratio: '390 / 760',
  },
  /* Plus de page hôtel dans aucune langue (07/12/2026) : le chemin hongrois pointe sur l'accueil, seulement pour compiler. */
  path: { fr: '/fr/logiciel-hotel-de-luxe-sur-mesure', en: '/luxury-hotel-software', hu: '/hu' },
  meta: {
    title: { fr: 'Logiciel sur mesure pour hôtels de luxe | NateSystem', en: 'Custom Software for Luxury Hotels | NateSystem', hu: 'Egyedi szoftver luxusszállodáknak | NateSystem' },
    description: {
      fr: 'Groupes, séminaires, planning des équipes, ménage, linge et stocks : un logiciel construit autour de votre hôtel, à côté de votre PMS. Le code vous appartient.',
      en: 'Groups, events, staff rota, housekeeping, linen and stock: software built around your hotel, alongside your PMS. You own the code.',
      hu: 'Csoportok, rendezvények, munkabeosztás, takarítás, textília és készlet: szoftver az Ön szállodájára építve, a PMS-e mellett. A kód az Öné.',
    },
  },
  serviceType: { fr: 'Logiciel sur mesure pour hôtels de luxe', en: 'Custom software for luxury hotels', hu: 'Egyedi szoftver luxusszállodáknak' },
  label: { fr: 'Hôtels de luxe · Boutique hôtels · Maisons de réception', en: 'Luxury hotels · Boutique hotels · Event venues', hu: 'Luxusszállodák · Butikhotelek · Rendezvényházak' },
  h1: {
    fr: ['Ce que votre PMS ne fait pas, ', 'construit pour votre hôtel.'],
    en: ['What your PMS doesn’t do, ', 'built for your hotel.'],
    hu: ['Amit a PMS-e nem tud, ', 'az Ön szállodájára építve.'],
  },
  sub: {
    fr: 'Le logiciel hôtelier garde les réservations. Les groupes, le planning des équipes, le ménage, le linge et les stocks vivent souvent dans des Word et des Excel : on les réunit dans un outil construit pour votre maison. Le code et les données vous appartiennent.',
    en: 'Your PMS keeps the bookings. Groups, the staff rota, housekeeping, linen and stock often live in Word and Excel files: we bring them together in a tool built for your house. You own the code and the data.',
    hu: 'A PMS-e kezeli a foglalásokat. A csoportok, a munkabeosztás, a takarítás, a textília és a készlet gyakran Word- és Excel-fájlokban él: ezeket egyetlen, az Ön szállodájára épített eszközbe gyűjtjük. A kód és az adatok az Ön tulajdonában vannak.',
  },
  answer: {
    fr: 'Un logiciel sur mesure pour un hôtel de luxe couvre ce que le PMS laisse aux Word et aux Excel : les groupes et les événements, le planning des équipes, le pointage, le ménage, le linge et les stocks. Il travaille à côté du PMS, qui garde les réservations. NateSystem le conçoit et le code à Tivat, au Monténégro, pour les hôtels de luxe et de charme, les lieux d’événements et les groupes hôteliers, et l’hôtel possède le code et les données.',
    en: 'Custom software for a luxury hotel covers what the PMS leaves to Word and Excel: groups and events, the staff rota, clock-in, housekeeping, linen and stock. It works alongside the PMS, which keeps the bookings. NateSystem designs and codes it in Tivat, Montenegro, for luxury and boutique hotels, event venues and hotel groups, and the hotel owns the code and the data.',
    hu: 'Egy luxusszálloda egyedi szoftvere azt fedi le, amit a PMS a Wordre és az Excelre hagy: csoportok és rendezvények, munkabeosztás, jelenléti nyilvántartás, takarítás, textília és készlet. A PMS mellett működik, amely továbbra is a foglalásokat kezeli. A NateSystem a montenegrói Tivatban tervezi és kódolja luxus- és butikhoteleknek, rendezvényházaknak és szállodacsoportoknak, a kód és az adatok pedig a szálloda tulajdonában vannak.',
  },
  updated: '2026-12-05',
  whoTitle: { fr: ['Pour les hôtels ', 'et les maisons de réception.'], en: ['For hotels ', 'and event venues.'], hu: ['Szállodáknak ', 'és rendezvényházaknak.'] },
  buildsTitle: { fr: ['Un seul planning, ', 'qui suit chaque changement.'], en: ['One planner ', 'that follows every change.'], hu: ['Egyetlen tervező, ', 'amely követ minden változást.'] },
  forWho: [
    {
      title: { fr: 'Hôtels de luxe et boutique hôtels', en: 'Luxury and boutique hotels', hu: 'Luxus- és butikhotelek' },
      text: { fr: 'Les demandes des clients, le ménage et les équipes sur un seul planning.', en: 'Guest requests, housekeeping and staff on one planner.', hu: 'A vendégkérések, a takarítás és a csapatok egyetlen tervezőn.' },
    },
    {
      title: { fr: 'Maisons de réception', en: 'Event venues', hu: 'Rendezvényházak' },
      text: { fr: 'Les groupes, les salles, les repas et le personnel, ajustés ensemble.', en: 'Groups, rooms, meals and staff, adjusted together.', hu: 'Csoportok, termek, étkezések és személyzet, együtt hangolva.' },
    },
    {
      title: { fr: 'Groupes hôteliers', en: 'Hotel groups', hu: 'Szállodacsoportok' },
      text: { fr: 'Plusieurs établissements, une même façon de travailler.', en: 'Several properties, one way of working.', hu: 'Több egység, egyetlen munkamód.' },
    },
  ],
  pain: {
    fr: 'Un groupe passe de 40 à 20 la veille, et il faut tout refaire à la main : les repas, le planning des équipes, le ménage, la facture. Le logiciel hôtelier garde les réservations, le reste vit dans des Word et des Excel.',
    en: 'A group drops from 40 to 20 the day before, and everything has to be redone by hand: meals, staff rota, housekeeping, invoice. The hotel software keeps the bookings, the rest lives in Word and Excel files.',
    hu: 'Egy csoport létszáma előző nap 40-ről 20-ra csökken, és mindent kézzel kell újracsinálni: étkezéseket, munkabeosztást, takarítást, számlát. A szállodai szoftver kezeli a foglalásokat, a többi Word- és Excel-fájlokban él.',
  },
  builds: [
    { title: { fr: 'Les groupes et les séminaires', en: 'Groups and events', hu: 'Csoportok és rendezvények' }, text: { fr: 'Un changement d’effectif qui se répercute partout, tout seul : repas, chambres, salles, facture.', en: 'A change in numbers that ripples everywhere on its own: meals, rooms, function rooms, invoice.', hu: 'A létszámváltozás magától mindenhol átvezetődik: étkezések, szobák, termek, számla.' } },
    { title: { fr: 'Chambres, salles et ménage', en: 'Rooms, function rooms and housekeeping', hu: 'Szobák, termek és takarítás' }, text: { fr: 'Sur un seul planning.', en: 'On one planner.', hu: 'Egyetlen tervezőn.' } },
    { title: { fr: 'Le planning des équipes', en: 'The staff rota', hu: 'A munkabeosztás' }, text: { fr: 'Les horaires, les coupures et les absences, partagés avec chaque équipe.', en: 'Hours, split shifts and absences, shared with each team.', hu: 'A munkaidők, az osztott műszakok és a távollétek, minden csapattal megosztva.' } },
    { title: { fr: 'Le pointage', en: 'Clock-in', hu: 'Jelenléti nyilvántartás' }, text: { fr: 'Sur tablette, avec photo, même sans réseau.', en: 'On a tablet, with a photo, even offline.', hu: 'Táblagépen, fotóval, hálózat nélkül is.' } },
    { title: { fr: 'Le linge et les stocks', en: 'Linen and stock', hu: 'Textília és készlet' }, text: { fr: 'Ce qui sort, ce qui revient et ce qu’il faut commander.', en: 'What goes out, what comes back and what to order.', hu: 'Mi megy ki, mi jön vissza, és mit kell megrendelni.' } },
    { title: { fr: 'Les demandes des clients', en: 'Guest requests', hu: 'Vendégkérések' }, text: { fr: 'Notées, attribuées et suivies jusqu’au bout, avec les préférences de chaque client.', en: 'Logged, assigned and followed through, with each guest’s preferences.', hu: 'Rögzítve, kiosztva és végig követve, minden vendég preferenciáival.' } },
    { title: { fr: 'Les détails de chaque séjour', en: 'The details of each stay', hu: 'Minden tartózkodás részletei' }, text: { fr: 'Plan de table, chambre calme, exception : vous gardez la main sur chaque détail.', en: 'Table plan, quiet room, exception: you stay in control of every detail.', hu: 'Ültetési rend, csendes szoba, kivétel: minden részlet az Ön kezében marad.' } },
    { title: { fr: 'À côté de votre PMS', en: 'Alongside your PMS', hu: 'A PMS-e mellett' }, text: { fr: 'L’outil travaille à côté de votre logiciel hôtelier, sans le remplacer.', en: 'The tool works alongside your hotel software, without replacing it.', hu: 'Az eszköz a szállodai szoftvere mellett működik, anélkül hogy leváltaná.' } },
  ],
  compare: {
    intro: {
      fr: 'Votre PMS fait bien les réservations, et vous n’avez pas à en changer. Si un module du marché couvre le reste, prenez-le : l’audit vous le dira. Le sur mesure se justifie pour ce qui vit encore dans des tableurs.',
      en: 'Your PMS handles bookings well, and you do not have to change it. If a module on the market covers the rest, take it: the audit will tell you so. Custom makes sense for what still lives in spreadsheets.',
      hu: 'A PMS-e jól kezeli a foglalásokat, és nem kell lecserélnie. Ha egy piaci modul lefedi a többit, válassza azt: az audit megmondja. Az egyedi fejlesztésnek annál van értelme, ami még mindig táblázatokban él.',
    },
    rows: [
      ROW_WAY,
      ROW_OWN,
      { criterion: { fr: 'Ce que voient vos équipes', en: 'What your teams see', hu: 'Amit a csapatai látnak' }, market: { fr: 'Un écran de plus, pensé pour tous les hôtels', en: 'One more screen, designed for every hotel', hu: 'Még egy képernyő, minden szállodára tervezve' }, custom: { fr: 'Leur planning et leurs tâches, rien de plus', en: 'Their rota and their tasks, nothing more', hu: 'A saját beosztásuk és feladataik, semmi több' } },
      ROW_CHANGE,
      { criterion: { fr: 'Le meilleur choix quand', en: 'The better choice when', hu: 'Akkor a jobb választás, ha' }, market: { fr: 'Un module de votre PMS couvre déjà le besoin', en: 'A module of your PMS already covers the need', hu: 'A PMS-e egyik modulja már lefedi az igényt' }, custom: { fr: 'Groupes, équipes, linge et stocks vivent dans des tableurs', en: 'Groups, teams, linen and stock live in spreadsheets', hu: 'A csoportok, a csapatok, a textília és a készlet táblázatokban élnek' } },
    ],
  },
  faq: [
    {
      q: { fr: 'Faut-il changer de PMS ?', en: 'Do we have to change our PMS?', hu: 'Le kell cserélnünk a PMS-t?' },
      a: {
        fr: 'Non. Votre PMS garde les réservations. L’outil prend ce qui vit aujourd’hui dans des Word et des Excel.',
        en: 'No. Your PMS keeps the bookings. The tool takes over what lives in Word and Excel files today.',
        hu: 'Nem. A PMS-e kezeli a foglalásokat. Az eszköz azt veszi át, ami ma Word- és Excel-fájlokban él.',
      },
    },
    /* Questions longues de la niche (05/12/2026), dans le périmètre livré. */
    {
      q: { fr: 'Que se passe-t-il quand un groupe change ses effectifs ?', en: 'What happens when a group changes its numbers?', hu: 'Mi történik, ha egy csoport létszáma változik?' },
      a: {
        fr: 'Le changement se répercute tout seul : repas, chambres, salles et facture suivent, sans le ressaisir dans chaque fichier.',
        en: 'The change carries through on its own: meals, rooms, function rooms and the invoice follow, with nothing retyped in each file.',
        hu: 'A változás magától átvezetődik: az étkezések, a szobák, a termek és a számla követik, anélkül hogy bármit újra be kellene gépelni az egyes fájlokban.',
      },
    },
    {
      q: { fr: 'Le planning des équipes gère-t-il les coupures et les absences ?', en: 'Does the staff rota handle split shifts and absences?', hu: 'Kezeli a munkabeosztás az osztott műszakokat és a távolléteket?' },
      a: {
        fr: 'Oui. Heures, coupures et absences tiennent sur un seul planning, partagé avec chaque équipe.',
        en: 'Yes. Hours, split shifts and absences sit on one rota, shared with each team.',
        hu: 'Igen. A munkaidők, az osztott műszakok és a távollétek egyetlen beosztásban vannak, minden csapattal megosztva.',
      },
    },
    FAQ_OWN,
    {
      q: { fr: 'Et si le réseau tombe ?', en: 'What if the network goes down?', hu: 'És ha leáll a hálózat?' },
      a: {
        fr: 'Le pointage sur tablette continue sans réseau, et tout se synchronise quand il revient.',
        en: 'Clock-in on the tablet keeps working offline, and everything syncs when the network comes back.',
        hu: 'A táblagépes jelenléti nyilvántartás hálózat nélkül is működik, és amint a kapcsolat visszajön, minden szinkronizálódik.',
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
  scene3d: { caption: { fr: 'Démo interactive · programme fictif, images générées par IA', en: 'Interactive demo · fictional development, AI-generated imagery', hu: 'Interaktív demó · fiktív projekt, MI által generált képek' } },
  path: { fr: '/fr/logiciel-promoteur-immobilier', en: '/real-estate-developer-software', hu: '/hu/ingatlanfejlesztoi-szoftver' },
  meta: {
    title: {
      fr: 'Maquette 3D interactive pour promoteurs | NateSystem',
      en: 'Custom Real Estate Development Software | NateSystem',
      hu: 'Ingatlanfejlesztői szoftver: 3D értékesítés | NateSystem',
    },
    description: {
      fr: 'Votre programme immobilier en 3D interactive : choix du lot, vue, disponibilités en direct, demandes de visite. Pour les promoteurs au Monténégro.',
      en: 'Custom real estate software development for developers: your project in interactive 3D, unit selection, views, live availability and viewing requests.',
      hu: 'Az Ön ingatlanprojektje interaktív 3D-ben: lakásválasztás, kilátás, élő elérhetőség, megtekintési kérések. Ingatlanfejlesztőknek Montenegróban.',
    },
  },
  serviceType: { fr: 'Outil de vente 3D pour promoteurs immobiliers', en: '3D sales software for real estate developers', hu: '3D értékesítési szoftver ingatlanfejlesztőknek' },
  label: { fr: 'Promoteurs immobiliers · Monténégro', en: 'Real estate developers · Montenegro', hu: 'Ingatlanfejlesztők · Montenegró' },
  h1: {
    fr: ['Votre programme en 3D, ', 'avant la première pierre.'],
    en: ['Your development in 3D, ', 'before the first stone is laid.'],
    hu: ['Az Ön projektje 3D-ben, ', 'még az alapkőletétel előtt.'],
  },
  sub: {
    fr: 'Vos rendus, devenus interactifs : l’acheteur survole un étage, entre dans l’appartement, visite chaque pièce et voit ce qui reste disponible. Sur votre site, en salle de vente et sur téléphone. Codé à Tivat, et le code vous appartient.',
    en: 'Your renders, made interactive: buyers hover a floor, step into the apartment, walk through each room and see what is still available. On your website, in the sales gallery and on phones. Coded in Tivat, and you own the code.',
    hu: 'A látványtervei interaktívvá válnak: a vevő rámutat egy emeletre, belép a lakásba, bejárja az összes szobát, és látja, mi szabad még. Az Ön weboldalán, az értékesítési irodában és telefonon. Tivatban kódolva, és a kód az Öné.',
  },
  answer: {
    fr: 'Une maquette 3D interactive transforme les rendus d’un programme en visite : l’acheteur survole un étage, ouvre un appartement, passe d’une pièce à l’autre et voit les lots encore disponibles, sur le site du promoteur, en salle de vente et sur téléphone. NateSystem la conçoit et la code à Tivat, au Monténégro, pour les promoteurs immobiliers et leurs équipes de vente. Le promoteur possède le code.',
    en: 'An interactive 3D sales tool turns a development’s renders into a visit: buyers hover a floor, open an apartment, move from room to room and see which units are still available, on the developer’s website, in the sales gallery and on a phone. NateSystem designs and codes it in Tivat, Montenegro, for real estate developers and their sales teams. The developer owns the code.',
    hu: 'Egy interaktív 3D értékesítési eszköz bejárássá alakítja egy projekt látványterveit: a vevő rámutat egy emeletre, megnyit egy lakást, szobáról szobára halad, és látja, mely lakások szabadok még, a fejlesztő weboldalán, az értékesítési irodában és telefonon. A NateSystem a montenegrói Tivatban tervezi és kódolja ingatlanfejlesztőknek és értékesítési csapataiknak. A kód a fejlesztő tulajdonában van.',
  },
  updated: '2026-12-05',
  whoTitle: {
    fr: ['Pour ceux qui vendent ', 'un programme sur plan.'],
    en: ['For those selling ', 'a development off-plan.'],
    hu: ['Azoknak, akik ', 'még a tervezési fázisban értékesítenek.'],
  },
  buildsTitle: {
    fr: ['Ce qu’on construit ', 'pour un programme.'],
    en: ['What we build ', 'for a development.'],
    hu: ['Amit építünk ', 'egy ingatlanprojekthez.'],
  },
  forWho: [
    {
      title: { fr: 'Promoteurs', en: 'Developers', hu: 'Ingatlanfejlesztők' },
      text: {
        fr: 'Résidences, villas, programmes en bord de mer : montrer le projet avant qu’il existe, et ce qui reste à vendre.',
        en: 'Residences, villas, seafront developments: show the project before it exists, and what is left to sell.',
        hu: 'Lakóparkok, villák, tengerparti projektek: mutassa meg a projektet, mielőtt felépülne, és azt is, mi eladó még.',
      },
    },
    {
      title: { fr: 'Équipes de vente et agences', en: 'Sales teams and agencies', hu: 'Értékesítési csapatok és ügynökségek' },
      text: {
        fr: 'Un seul outil pour présenter le programme, filtrer les lots et noter les demandes, au bureau comme en visite.',
        en: 'One tool to present the development, filter units and log enquiries, in the office or on a site visit.',
        hu: 'Egyetlen eszköz a projekt bemutatására, a lakások szűrésére és a megkeresések rögzítésére, az irodában és a helyszíni bejáráson is.',
      },
    },
    {
      title: { fr: 'Acheteurs à distance', en: 'Remote buyers', hu: 'Távoli vevők' },
      text: {
        fr: 'Pour les acheteurs qui ne peuvent pas venir : ils explorent la résidence dans leur langue, depuis leur téléphone.',
        en: 'For buyers who cannot come: they explore the residence in their language, from their phone.',
        hu: 'Azoknak a vevőknek, akik nem tudnak eljönni: a saját nyelvükön, a telefonjukról fedezik fel a lakóparkot.',
      },
    },
  ],
  pain: {
    fr: 'Sur plan, l’acheteur doit imaginer. Les plans en PDF et quelques images ne disent pas si le salon voit la mer, ni ce qui reste au troisième étage. Et le tableau des disponibilités, envoyé par e-mail, n’est déjà plus à jour.',
    en: 'Off-plan, buyers have to imagine. PDF plans and a few images do not say whether the living room sees the sea, or what is left on the third floor. And the availability sheet sent by email is already out of date.',
    hu: 'A tervezési fázisban a vevőnek el kell képzelnie mindent. A PDF-alaprajzok és néhány kép nem mondják meg, hogy a nappaliból látszik-e a tenger, vagy mi maradt még a harmadik emeleten. Az e-mailben elküldött elérhetőségi táblázat pedig már elavult.',
  },
  builds: [
    {
      title: { fr: 'La façade qui s’éclaire', en: 'A facade that lights up', hu: 'A kivilágosodó homlokzat' },
      text: {
        fr: 'Sur le rendu de votre résidence, chaque étage s’éclaire au passage de la souris ou du doigt, avec ses lots, leur statut et leur prix.',
        en: 'On the render of your residence, each floor lights up under the cursor or a finger, with its units, their status and their price.',
        hu: 'A lakópark látványtervén minden emelet kivilágosodik, amikor az egér vagy az ujj fölé ér, a lakásaival, azok állapotával és árával.',
      },
    },
    {
      title: { fr: 'Le choix du lot', en: 'Choosing a unit', hu: 'A lakás kiválasztása' },
      text: {
        fr: 'Chaque appartement est cliquable : chambres, surface, terrasse, étage, vue, prix. Des filtres pour ne voir que ce qui correspond.',
        en: 'Every apartment is clickable: bedrooms, area, terrace, floor, view, price. Filters to see only what fits.',
        hu: 'Minden lakás kattintható: hálószobák, alapterület, terasz, emelet, kilátás, ár. Szűrők, hogy csak azt lássa, ami megfelel.',
      },
    },
    {
      title: { fr: 'De l’étage à la pièce', en: 'From floor to room', hu: 'Az emelettől a szobáig' },
      text: {
        fr: 'La coupe 3D de l’appartement, puis chaque pièce à 360°, et la vue depuis la terrasse, qui change avec l’étage.',
        en: 'A 3D cutaway of the apartment, then each room in 360°, and the view from the terrace, which changes with the floor.',
        hu: 'A lakás 3D metszete, aztán minden szoba 360°-ban, és a kilátás a teraszról, amely emeletenként változik.',
      },
    },
    {
      title: { fr: 'Les disponibilités en direct', en: 'Live availability', hu: 'Élő elérhetőség' },
      text: {
        fr: 'Disponible, réservé, vendu : votre équipe met à jour un seul endroit, et la façade suit.',
        en: 'Available, reserved, sold: your team updates one place, and the facade follows.',
        hu: 'Szabad, foglalt, eladva: a csapata egyetlen helyen frissít, és a homlokzat követi.',
      },
    },
    {
      title: { fr: 'Les demandes de visite', en: 'Viewing requests', hu: 'Megtekintési kérések' },
      text: {
        fr: 'Une demande arrive avec le lot que l’acheteur regardait, et part à la bonne personne de l’équipe.',
        en: 'An enquiry arrives with the unit the buyer was looking at, and goes to the right person on the team.',
        hu: 'A megkeresés azzal a lakással együtt érkezik, amelyet a vevő nézett, és a csapat megfelelő tagjához kerül.',
      },
    },
    {
      title: { fr: 'Après la vente', en: 'After the sale', hu: 'Az eladás után' },
      text: {
        fr: 'Si vous le souhaitez, un espace acquéreur pour suivre l’avancement du chantier, les documents et les échéances.',
        en: 'If you want one, a buyer space to follow construction progress, documents and the payment schedule.',
        hu: 'Ha szeretné, egy vevői felület, ahol követhető az építkezés előrehaladása, a dokumentumok és a fizetési ütemezés.',
      },
    },
  ],
  compare: {
    title: {
      fr: ['Des images à regarder, ', 'ou à explorer ?'],
      en: ['Images to look at, ', 'or to explore?'],
      hu: ['Képek nézegetésre, ', 'vagy felfedezésre?'],
    },
    marketLabel: { fr: 'Plans, images et films', en: 'Plans, images and films', hu: 'Alaprajzok, képek és filmek' },
    intro: {
      fr: 'Des rendus et un film donnent l’ambiance d’un programme, mais l’acheteur les regarde sans pouvoir choisir. Les mêmes rendus, devenus interactifs, le laissent choisir son étage, comparer les lots et voir ce qui est encore libre.',
      en: 'Renders and a film convey the feel of a development, but buyers can only look at them. The same renders, made interactive, let them choose a floor, compare units and see what is still free.',
      hu: 'A látványtervek és egy film átadják egy projekt hangulatát, de a vevő csak nézni tudja őket. Ugyanezek a látványtervek interaktívvá téve lehetővé teszik, hogy emeletet válasszon, lakásokat hasonlítson össze, és lássa, mi szabad még.',
    },
    rows: [
      {
        criterion: { fr: 'Ce que voit l’acheteur', en: 'What buyers see', hu: 'Amit a vevő lát' },
        market: { fr: 'Des images et des plans en PDF', en: 'Images and PDF plans', hu: 'Képek és PDF-alaprajzok' },
        custom: { fr: 'La résidence étage par étage, puis pièce par pièce', en: 'The residence floor by floor, then room by room', hu: 'A lakópark emeletről emeletre, aztán szobáról szobára' },
      },
      {
        criterion: { fr: 'Les disponibilités', en: 'Availability', hu: 'Az elérhetőség' },
        market: { fr: 'Un tableau envoyé par e-mail', en: 'A spreadsheet sent by email', hu: 'E-mailben küldött táblázat' },
        custom: { fr: 'À jour en direct, au même endroit', en: 'Live, in one place', hu: 'Élőben naprakész, egy helyen' },
      },
      ROW_OWN,
      ROW_CHANGE,
    ],
  },
  faq: [
    {
      q: { fr: 'Que faut-il pour commencer ?', en: 'What do you need to start?', hu: 'Mire van szükség a kezdéshez?' },
      a: {
        fr: 'Les rendus et les plans de votre architecte. S’il manque des vues, on en parle pendant l’audit.',
        en: 'Your architect’s renders and plans. If some views are missing, we talk about it during the audit.',
        hu: 'Az építésze látványterveire és tervrajzaira. Ha hiányzik néhány nézet, az audit során megbeszéljük.',
      },
    },
    {
      q: { fr: 'Ça marche sur téléphone ?', en: 'Does it work on phones?', hu: 'Működik telefonon?' },
      a: {
        fr: 'Oui. Tout se passe dans le navigateur, sur ordinateur, tablette et téléphone, sans rien installer.',
        en: 'Yes. Everything runs in the browser, on desktop, tablet and phone, with nothing to install.',
        hu: 'Igen. Minden a böngészőben fut, számítógépen, táblagépen és telefonon, telepítés nélkül.',
      },
    },
    {
      q: { fr: 'Et les rendus photo-réalistes ?', en: 'What about photoreal renders?', hu: 'És a fotorealisztikus látványtervek?' },
      a: {
        fr: 'Ils sont la base de l’outil : chaque étage, chaque lot et chaque pièce de vos rendus devient cliquable. La démo ci-dessus utilise des images générées par IA pour un programme fictif.',
        en: 'They are the base of the tool: every floor, unit and room in your renders becomes clickable. The demo above uses AI-generated images for a fictional development.',
        hu: 'Ezek az eszköz alapjai: a látványtervein minden emelet, lakás és szoba kattinthatóvá válik. A fenti demó MI által generált képeket használ egy fiktív projekthez.',
      },
    },
    FAQ_WHERE,
    FAQ_OWN,
    FAQ_START,
  ],
}

/* HOTELS reste écrit plus haut mais n'est plus publié : les hôtels sont hors métier (07/12/2026), sa page est redirigée. */
export const PILLARS: Pillar[] = [YACHTING, CHARTER, CONCIERGE, PROPERTIES, DEVELOPERS]

/** Les trois adresses d'une page (français, anglais, hongrois), pour le drapeau de langue et le sitemap. */
export const PILLAR_PAIRS: { fr: string; en: string; hu: string }[] = PILLARS.map((p) => p.path)
