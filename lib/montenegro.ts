/**
 * LE CONTENU DES PAGES MONTÉNÉGRO, 8 novembre 2026. En anglais, plus une page
 * française depuis le 13/12/2026 : Tivat, à /fr/agence-site-web-tivat, jumelle
 * de /montenegro/tivat (LOCAL_ROUTE_PAIRS). Son texte est écrit en français,
 * pas traduit de l'anglais, et vouvoie.
 *
 * Nathan veut sortir premier sur les recherches Tivat / Kotor / Montenegro,
 * pour le site web, le développement, le logiciel, la création de contenu,
 * les réseaux sociaux et la publicité. Chaque page a son propre texte : des
 * pages copiées d'une ville à l'autre seraient traitées par Google comme des
 * pages satellites et déclassées.
 *
 * Règles : aucun prix ni délai, aucun chiffre inventé, aucun nom de prospect
 * ou de client sous NDA, pas de grand tiret. « Agency » est autorisé depuis le
 * 8 novembre 2026 (Nathan) : c'est le mot que les gens tapent. Les douleurs viennent de la recherche terrain de la session
 * prospection (6:10prospection/03-recherche-marche/).
 */

import { LOCAL_ROUTE_PAIRS } from './routes'

export type MontenegroPageData = {
  /** Adresse publique, sans slash final. */
  path: '/montenegro' | '/montenegro/tivat' | '/montenegro/kotor' | '/adriatic' | '/fr/agence-site-web-tivat'
  title: string
  description: string
  eyebrow: string
  h1: string
  intro: string
  breadcrumb: { name: string; href: string }[]
  areaServed: string[]
  servicesTitle: string
  services: { title: string; text: string; items: string[] }[]
  painsTitle: string
  pains: string[]
  painsOutro?: string
  localTitle: string
  local: string[]
  related: { label: string; href: string }[]
  why: { title: string; text: string }[]
  faq: { q: string; a: string }[]
  ctaTitle: string
  ctaText: string
}

const WHY: MontenegroPageData['why'] = [
  {
    title: 'One partner, everything connected',
    text: 'Your website, your booking tool, your social media and your ads are built by the same people and share the same data. A request from Instagram lands in the same place as a request from your site.',
  },
  {
    title: 'You own it',
    text: 'The code, the website and the data belong to you. If you ever leave, you take everything with you. No locked subscription.',
  },
  {
    title: 'Built around how you work',
    text: 'We start from the way you already serve your guests, then build around it. Your team does not have to bend to a generic tool.',
  },
]

const SERVICES_BASE = {
  website: {
    title: 'Website design and development',
    items: [
      'Fast, bilingual or multilingual websites',
      'Booking and enquiry forms connected to your team',
      'SEO, so guests find you on Google',
    ],
  },
  software: {
    title: 'Custom software',
    items: [
      'Bookings, guests and owners in one place',
      'Suppliers, crew and tasks followed day by day',
      'Quotes, invoices and reports generated, not retyped',
    ],
  },
  content: {
    title: 'Content creation and social media',
    items: [
      'Photo and video of your yachts, villas or venue',
      'Instagram and reels that look like your brand',
      'A steady publishing rhythm you do not have to chase',
    ],
  },
  ads: {
    title: 'Ads and lead generation',
    items: [
      'Meta and Google ads aimed at the guests you want',
      'Landing pages built for each campaign',
      'Every lead tracked from the click to the booking',
    ],
  },
}

export const MONTENEGRO_PAGES: Record<MontenegroPageData['path'], MontenegroPageData> = {
  '/montenegro': {
    path: '/montenegro',
    title: 'Software & Web Development Studio in Montenegro | NateSystem',
    description:
      'Development studio based in Tivat: apps, platforms, software and websites coded to measure for businesses in Montenegro and abroad. You own the code.',
    eyebrow: 'Montenegro · Tivat · Kotor · Budva',
    h1: 'A custom software and web development studio in Montenegro.',
    intro:
      'Based in Tivat, NateSystem is a custom development studio. We build apps, platforms, business software and websites, and we also handle content and ads. We specialise in businesses that give their clients a unique experience: yacht charter and management, villas, concierge services, boutique hotels and tours. Everything is connected, and everything is yours.',
    breadcrumb: [
      { name: 'NateSystem', href: '/' },
      { name: 'Montenegro', href: '/montenegro' },
    ],
    areaServed: ['Montenegro', 'Tivat', 'Kotor', 'Budva', 'Herceg Novi', 'Porto Montenegro', 'Switzerland', 'France', 'Hungary'],
    servicesTitle: 'What we build for Montenegro businesses',
    services: [
      {
        ...SERVICES_BASE.website,
        text: 'Most guests decide in seconds whether a website feels right. We design and develop sites that look like your level of service, load fast and turn visits into enquiries.',
      },
      {
        ...SERVICES_BASE.software,
        text: 'When bookings, owners, suppliers and payments live in WhatsApp, Excel and one person’s head, things slip. We build the tool that holds it all, around the way your team already works.',
      },
      {
        ...SERVICES_BASE.content,
        text: 'The Bay of Kotor and Porto Montenegro sell themselves on camera, if someone films them. We produce the photos, videos and posts that keep your accounts alive through the season.',
      },
      {
        ...SERVICES_BASE.ads,
        text: 'Ads bring guests only if the page behind them converts and every lead gets an answer. We run the campaigns and connect them to your website and your booking tool.',
      },
    ],
    painsTitle: 'What we hear from businesses on the coast',
    pains: [
      'Everything goes through the founder: the phone, WhatsApp, the suppliers, the last-minute changes.',
      'Requests arrive on WhatsApp, Instagram, email and booking platforms, and nobody sees them all in one place.',
      'Extras are delivered in July and forgotten on the invoice.',
      'Owners and guests ask where things stand, and the answer takes an hour to put together.',
      'The guest’s preferences live in one person’s memory. When that person is off, the service drops.',
    ],
    painsOutro: 'Often the demand is there. It is the operations that stop you from taking on more clients.',
    localTitle: 'Tivat, Kotor, Budva: one coast, different businesses',
    local: [
      'Tivat lives around Porto Montenegro and the yachting season: charters, yacht management, superyacht agents and the suppliers who serve them. Kotor and its bay draw cruise guests, boutique hotels, villas and private tours. Budva runs on summer volume.',
      'The tools and the message are not the same for each. A yacht manager needs expenses per boat and reports for owners. A villa company needs availability, cleaning and owner statements. A tour operator needs bookings, guides and reviews. We build for the business in front of us, not for a template.',
    ],
    related: [
      { label: 'Web design and software in Tivat', href: '/montenegro/tivat' },
      { label: 'Web design and software in Kotor', href: '/montenegro/kotor' },
      { label: 'Yacht charter software for the Adriatic', href: '/adriatic' },
      { label: 'Custom app development', href: '/app-development' },
      { label: 'Custom software development', href: '/custom-software-development' },
      { label: 'Web design and development', href: '/web-design-development' },
    ],
    why: WHY,
    faq: [
      {
        q: 'Are you a web design agency in Montenegro?',
        a: 'Yes. We are a web design, software and marketing agency for luxury hospitality, and we design and develop websites for yacht, villa, concierge, hotel and tour businesses in Tivat, Kotor, Budva and the rest of the coast, connected to their bookings and their team.',
      },
      {
        q: 'Can you also handle social media, content and ads?',
        a: 'Yes. We produce photo and video content, run your social media and manage Meta and Google ads, connected to your website so every lead is tracked.',
      },
      {
        q: 'Who owns the website and the software?',
        a: 'You do. The code, the website and the data belong to you, and you keep everything if you ever stop working with us.',
      },
      {
        q: 'How do we start?',
        a: 'With a free audit: you leave your website, we look at where your organisation loses time and guests, and we send you what we found. No commitment and no call required.',
      },
    ],
    ctaTitle: 'See where your business loses time and guests.',
    ctaText: 'Leave your website. We look at it, and at how your requests are handled, then send you our audit. Free, no commitment.',
  },

  '/montenegro/tivat': {
    path: '/montenegro/tivat',
    title: 'Software & Web Development Studio in Tivat | NateSystem',
    description:
      'Custom software, app and web development studio based in Tivat, for yacht charter and management and for businesses around Porto Montenegro. You own the code.',
    eyebrow: 'Based in Tivat · Porto Montenegro',
    h1: 'A software, app and web development studio in Tivat.',
    intro:
      'Based in Tivat, NateSystem is a custom development studio: apps, platforms, business software and websites for charter companies, yacht managers, superyacht agents, villas and concierge services around Porto Montenegro, and for any business in Tivat that wants a tool of its own. We also handle content and ads. Everything is connected and owned by you. And we work worldwide, with clients in Montenegro, Switzerland, France and Hungary.',
    breadcrumb: [
      { name: 'NateSystem', href: '/' },
      { name: 'Montenegro', href: '/montenegro' },
      { name: 'Tivat', href: '/montenegro/tivat' },
    ],
    areaServed: ['Tivat', 'Porto Montenegro', 'Montenegro', 'Switzerland', 'France', 'Hungary'],
    servicesTitle: 'What we build in Tivat',
    services: [
      {
        ...SERVICES_BASE.software,
        title: 'Software for yacht charter and yacht management',
        text: 'Owners want to know what was spent on their boat and why. Captains need supplies on board on time. We build the tool that follows each yacht: expenses with their invoices, owner approvals, crew, check-ins and the monthly report.',
        items: [
          'Expenses and invoices per yacht, ready for the owner',
          'Supplier orders and deliveries followed in one place',
          'Owner and captain access to what concerns them',
        ],
      },
      {
        ...SERVICES_BASE.website,
        text: 'A yacht or villa website has to feel as premium as the service. We design and develop it, in English and other languages, with enquiry forms that reach the right person.',
      },
      {
        ...SERVICES_BASE.content,
        text: 'Porto Montenegro, the bay at sunset, the boat underway: the content is there. We film it, edit it and publish it so your accounts stay active through the season.',
      },
      {
        ...SERVICES_BASE.ads,
        text: 'We run Meta and Google campaigns for charter and villa demand, send them to pages built to convert, and track every enquiry to the booking.',
      },
    ],
    painsTitle: 'What yacht and luxury businesses in Tivat tell us',
    pains: [
      'Every request goes through the owner first, on several phones and WhatsApp lines, day and night. You are always catching up.',
      'Each line of a yacht’s invoice needs its cost, commission and fees. The captain wants one clean price, the accountant wants the detail.',
      'Nobody can say what a given yacht spent last season, how often it came, or on what.',
      'The monthly owner statement is a project in itself, and owners are hard to reach.',
      'Suppliers and last-minute changes: who accepted, who declined, and the taxi needed in ten minutes.',
      'Generic yachting software that forces the team to work its way, and a fear of depending on a platform you do not own.',
    ],
    painsOutro: 'What they want is to keep their speed and grow without hiring, not to lose their evenings.',
    localTitle: 'Built for the Porto Montenegro season',
    local: [
      'Tivat runs on a season: boats arrive, crews change, owners visit, suppliers are booked weeks ahead and then changed the day before. The busiest weeks are the ones where nothing can slip.',
      'We are based in Tivat and already work with a yacht company here. We know the rhythm of the marina, the owners who want reports and the captains who want answers, and we build tools that fit that pace.',
      'From Tivat, we also work for clients in Switzerland, France and Hungary: concierge and property services, schools, hospitality groups and consultants. Same method, same ownership of the code.',
    ],
    related: [
      { label: 'All of Montenegro', href: '/montenegro' },
      { label: 'Web design and software in Kotor', href: '/montenegro/kotor' },
      { label: 'Yacht charter software for the Adriatic', href: '/adriatic' },
      { label: 'Custom app development', href: '/app-development' },
      { label: 'Custom software development', href: '/custom-software-development' },
      { label: 'Web design and development', href: '/web-design-development' },
    ],
    why: WHY,
    faq: [
      {
        q: 'Is NateSystem based in Tivat?',
        a: 'Yes. NateSystem is a software, app and web development studio based in Tivat, Montenegro, and works worldwide, with clients in Montenegro, Switzerland, France and Hungary.',
      },
      {
        q: 'Do you build software for yacht management companies in Tivat?',
        a: 'Yes. We build custom tools for yacht charter and management: expenses per yacht, owner reports, supplier orders, crew and check-ins, around the way your team already works.',
      },
      {
        q: 'Can you redesign our yacht charter website?',
        a: 'Yes. We design and develop the website, connect its enquiry forms to your team and your software, and take care of SEO so clients find you.',
      },
      {
        q: 'Do you also do content and ads for Porto Montenegro businesses?',
        a: 'Yes. We produce photo and video content, run social media and manage Meta and Google ads, all connected to your website.',
      },
      {
        q: 'Who owns the result?',
        a: 'You do. The code, the website and the data are yours.',
      },
    ],
    ctaTitle: 'See where your yacht or villa business loses time.',
    ctaText: 'Leave your website. We look at it, and at how your requests and suppliers are handled, then send you our audit. Free, no commitment.',
  },

  '/montenegro/kotor': {
    path: '/montenegro/kotor',
    title: 'Web Design & Software Development in Kotor | NateSystem',
    description:
      'Web design, software and marketing agency for boutique hotels, villas, tours and concierge services in Kotor and the Bay of Kotor. You own the code.',
    eyebrow: 'Kotor · Bay of Kotor',
    h1: 'Websites, apps and software for hotels, villas and tours in Kotor.',
    intro:
      'A web design, software and marketing agency for boutique hotels in the Old Town, villas around the bay, private tours and concierge services. We build the website guests book on, the software your team runs on, and the content and ads that bring guests in.',
    breadcrumb: [
      { name: 'NateSystem', href: '/' },
      { name: 'Montenegro', href: '/montenegro' },
      { name: 'Kotor', href: '/montenegro/kotor' },
    ],
    areaServed: ['Kotor', 'Bay of Kotor', 'Perast', 'Montenegro'],
    servicesTitle: 'What we build in Kotor',
    services: [
      {
        ...SERVICES_BASE.website,
        text: 'Your guests compare you with every other place in the bay in a few seconds. We design and develop a website that shows your level of service, loads fast and takes direct bookings and enquiries.',
      },
      {
        ...SERVICES_BASE.software,
        title: 'Software for hotels, villas and tours',
        text: 'Availability, guests, cleaning, guides, transfers and owner statements: we build the tool that keeps them in one place, so the team stops rebuilding the same information every day.',
        items: [
          'Bookings and availability in one view',
          'Tasks for cleaning, guides and transfers, day by day',
          'Owner statements and invoices generated, not retyped',
        ],
      },
      {
        ...SERVICES_BASE.content,
        text: 'The Old Town, the bay, Perast at golden hour. We produce photo and video content that shows your place at its best, and keep your accounts publishing.',
      },
      {
        ...SERVICES_BASE.ads,
        text: 'We run Meta and Google campaigns to bring direct bookings, so you depend less on the commissions of booking platforms, and we track every enquiry.',
      },
    ],
    painsTitle: 'What hotels, villas and tour businesses in Kotor tell us',
    pains: [
      'Bookings come from platforms, WhatsApp, email and walk-ins, and someone reconciles them by hand.',
      'Availability is checked property by property, owner by owner.',
      'Extras sold during the stay are forgotten on the final invoice.',
      'Guest preferences live in one person’s head, so returning guests repeat themselves.',
      'Owners are not kept informed on time, and their statements are done by hand.',
    ],
    painsOutro: 'Often the demand is there. It is the operations that stop you from taking on more guests.',
    localTitle: 'Built for the Bay of Kotor',
    local: [
      'Kotor runs at two speeds: cruise days that fill the Old Town for a few hours, and guests who stay in the bay for a week. Hotels, villas and tour operators serve both, often with a small team.',
      'That is exactly where the right website and the right tool make the difference: more direct bookings, fewer hours rebuilding the same information, and a guest experience that does not depend on who is on shift.',
    ],
    related: [
      { label: 'All of Montenegro', href: '/montenegro' },
      { label: 'Web design and software in Tivat', href: '/montenegro/tivat' },
    ],
    why: WHY,
    faq: [
      {
        q: 'Do you build websites for hotels and villas in Kotor?',
        a: 'Yes. We design and develop websites for boutique hotels, villas and tour operators in Kotor and around the bay, with direct booking and enquiry forms connected to your team.',
      },
      {
        q: 'Can you help us get more direct bookings?',
        a: 'That is the aim of the website, the content and the ads together: bring guests to your own site, make it easy to book, and answer every enquiry.',
      },
      {
        q: 'Do you build software for tours and villa management?',
        a: 'Yes. Bookings, availability, guides, cleaning, transfers and owner statements, built around how your team already works.',
      },
      {
        q: 'Who owns the website and the software?',
        a: 'You do. The code, the website and the data belong to you.',
      },
    ],
    ctaTitle: 'See where your business loses time and direct bookings.',
    ctaText: 'Leave your website. We look at it, and at how your bookings and requests are handled, then send you our audit. Free, no commitment.',
  },
  /* LA PAGE ADRIATIQUE (19/11/2026). Charter et gestion de yachts, Monténégro
     et Croatie. Règle posée par Nathan le 19/11 : la Croatie se fait À
     DISTANCE, jamais « sur place ». Aucun client croate, aucun chiffre, aucune
     intégration promise avec les logiciels de réservation du marché. */
  '/adriatic': {
    path: '/adriatic',
    title: 'Yacht Charter Software for the Adriatic | NateSystem',
    description:
      'Bespoke software for yacht charter and management companies in Montenegro and Croatia, built from Tivat. Owner statements, APA, check-ins. You own the code.',
    eyebrow: 'Adriatic · Montenegro · Croatia',
    h1: 'Bespoke software for yacht charter companies in the Adriatic.',
    intro:
      'NateSystem builds custom software for yacht charter and yacht management companies on the Adriatic, from the Bay of Kotor to Dubrovnik, Split and the Croatian islands. We are based in Tivat, Montenegro. In Montenegro we meet you on site; with companies in Croatia we work remotely, by video call and shared screen. The tool is built around the way your team already works, and you own the code.',
    breadcrumb: [
      { name: 'NateSystem', href: '/' },
      { name: 'Adriatic', href: '/adriatic' },
    ],
    areaServed: ['Adriatic Sea', 'Montenegro', 'Croatia', 'Tivat', 'Bay of Kotor', 'Dubrovnik', 'Split'],
    servicesTitle: 'What we build for charter and management companies',
    services: [
      {
        title: 'Charter operations, boat by boat',
        text: 'Saturday is the hard day: boats come back, boats go out, and the base has a few hours in between. We build the tool that follows each boat through the week, next to the booking system you already use for availability and agents.',
        items: [
          'Check-in and check-out per boat, with photos and notes',
          'Cleaning, repairs and base tasks between two charters',
          'Extras and deposits followed through to the final invoice',
        ],
      },
      {
        title: 'Yacht management and owner statements',
        text: 'Owners want to know what their boat earned and what it cost. Charter income, expenses, invoices and approvals go into one place, and the monthly statement is generated instead of rebuilt in a spreadsheet.',
        items: [
          'Expenses and invoices per yacht',
          'Owner approval before the work starts',
          'The monthly owner statement, ready to send',
        ],
      },
      {
        title: 'Crewed charters and APA',
        text: 'On a crewed charter the APA is spent fast, in several places, by several people. We build the tracking that ties every receipt to the right charter, so the statement is ready when the guests step off.',
        items: [
          'Receipts captured on board by the crew',
          'The APA balance visible during the charter',
          'The final statement for the client, without retyping',
        ],
      },
      {
        title: 'Requests, quotes and clients',
        text: 'Requests arrive by email, WhatsApp and through brokers, in several languages. They go into one list with one person in charge of each, and quotes reuse what you already know about the boat and the client.',
        items: [
          'Every request in one list, with who follows it',
          'Quotes built from the boat and season data',
          'The client history kept, whoever is on shift',
        ],
      },
    ],
    painsTitle: 'Where charter operations usually lose time',
    pains: [
      'Check-in notes on paper or in someone’s phone, and nobody finds them when the boat comes back damaged.',
      'Extras and damage found at check-out, then missing from the invoice.',
      'The owner statement rebuilt every month from the booking system, the bank and a spreadsheet.',
      'Requests from brokers and direct clients spread across email and WhatsApp.',
      'A booking system that handles availability well, and everything else kept in spreadsheets around it.',
    ],
    painsOutro: 'That work around the booking system is the part we build.',
    localTitle: 'Based in Tivat, working along the coast',
    local: [
      'We are based in Tivat, on the Bay of Kotor, and already build software for a yacht company here. In Montenegro, we come to your office or your base.',
      'With charter and management companies in Croatia, we work remotely: video calls, shared screens and regular check-ins through the season. Same method, same ownership of the code.',
    ],
    related: [
      { label: 'Web design and software in Tivat', href: '/montenegro/tivat' },
      { label: 'All of Montenegro', href: '/montenegro' },
    ],
    why: [
      WHY[1],
      WHY[2],
      {
        title: 'The person who listens writes the code',
        text: 'Nathan Goutagny, the founder, runs the audit and builds the tool. No sales rep and no junior developer in between.',
      },
    ],
    faq: [
      {
        q: 'Do you build software for yacht charter companies in Croatia?',
        a: 'Yes, remotely. We are based in Tivat, Montenegro, and work with companies in Croatia by video call and shared screen. In Montenegro, we meet on site.',
      },
      {
        q: 'Do we have to replace our booking system?',
        a: 'No. You keep the booking system you use for availability and agents, and we build what is missing around it: check-ins, extras, owner statements, APA, requests. Whether the two can exchange data depends on the system, and we check it during the audit.',
      },
      {
        q: 'Can you track the APA on crewed charters?',
        a: 'Yes. We build it around your process: receipts captured on board and tied to the charter, the balance visible during the trip, and the final statement generated at the end.',
      },
      {
        q: 'Who owns the software?',
        a: 'You do. The code and the data are yours, and you keep everything if you stop working with us.',
      },
      {
        q: 'How do we start?',
        a: 'With a free audit. We look at how your boats, requests and owners are handled today, and you leave with what we found. No commitment.',
      },
    ],
    ctaTitle: 'See where your charter operation loses time.',
    ctaText: 'Book a slot for the free audit. We look at how your boats, requests and owners are handled today, and you leave with what we found. Free, no commitment.',
  },

  /* TIVAT EN FRANÇAIS (13/12/2026), jumelle de /montenegro/tivat. Même
     structure, texte écrit en français et centré sur le site web. Mêmes
     règles qu'en haut du fichier ; la société de yachting cliente reste sans
     nom, comme en anglais. */
  '/fr/agence-site-web-tivat': {
    path: '/fr/agence-site-web-tivat',
    title: 'Agence de création de site web à Tivat, Monténégro | NateSystem',
    description:
      'Agence installée à Tivat : sites web sur mesure, rapides et multilingues, reliés à vos demandes et à votre équipe. Le site et le code sont à vous.',
    eyebrow: 'Basés à Tivat · Porto Montenegro',
    h1: 'Une agence de création de site web à Tivat, au Monténégro.',
    intro:
      'NateSystem est une agence de création de site web et de logiciels sur mesure, installée à Tivat. Nous concevons des sites pour les sociétés de charter et de gestion de yachts, les villas, les conciergeries, et pour toute entreprise de Tivat qui veut un site à son image, relié à ses demandes et à son équipe. Le fondateur est français : vous parlez en français avec celui qui construit votre site. Nous nous occupons aussi des contenus et de la publicité, et le site comme le code vous appartiennent.',
    breadcrumb: [
      { name: 'NateSystem', href: '/fr' },
      { name: 'Agence site web à Tivat', href: '/fr/agence-site-web-tivat' },
    ],
    areaServed: ['Tivat', 'Porto Montenegro', 'Kotor', 'Monténégro', 'Suisse', 'France', 'Hongrie'],
    servicesTitle: 'Ce que nous créons à Tivat',
    services: [
      {
        title: 'Création de site web',
        text: 'Un client se fait une idée de votre maison en quelques secondes, sur son téléphone. Nous dessinons et développons un site à la hauteur de votre service : rapide, dans les langues de vos clients, avec des formulaires qui arrivent directement à la bonne personne.',
        items: [
          'Sites rapides, bilingues ou multilingues',
          'Formulaires de demande et de réservation reliés à votre équipe',
          'Référencement naturel, pour qu’on vous trouve sur Google',
        ],
      },
      {
        title: 'Logiciel sur mesure, relié au site',
        text: 'Une demande arrivée par le site ne devrait pas finir recopiée dans un tableur. Nous construisons l’outil qui suit vos réservations, vos propriétaires, vos fournisseurs et vos paiements, et nous le branchons sur le site, autour de la façon dont votre équipe travaille déjà.',
        items: [
          'Dépenses et factures par yacht ou par villa, prêtes pour le propriétaire',
          'Commandes aux fournisseurs et livraisons suivies au même endroit',
          'Devis, factures et relevés générés, pas ressaisis',
        ],
      },
      {
        title: 'Contenus et réseaux sociaux',
        text: 'Le bateau qui quitte Porto Montenegro, la baie en fin de journée : à Tivat, les images ne manquent pas, encore faut-il les tourner. Nous faisons les photos et les vidéos, puis nous publions à un rythme que vous n’avez pas à relancer.',
        items: [
          'Photo et vidéo de vos yachts, de vos villas ou de votre lieu',
          'Instagram et reels à l’image de votre marque',
          'Une publication régulière, toute la saison',
        ],
      },
      {
        title: 'Publicité et demandes',
        text: 'Une campagne n’amène des clients que si la page qui la reçoit donne envie de réserver, et si chaque demande obtient une réponse. Nous menons vos campagnes Meta et Google, nous créons la page de chacune, et nous suivons chaque demande jusqu’à la réservation.',
        items: [
          'Campagnes Meta et Google tournées vers les clients que vous visez',
          'Une page dédiée à chaque campagne',
          'Chaque demande suivie, du clic à la réservation',
        ],
      },
    ],
    painsTitle: 'Ce que nous entendons chez les entreprises de Tivat',
    pains: [
      'Les demandes arrivent par WhatsApp, Instagram, l’e-mail et le formulaire du site, et personne ne les voit toutes au même endroit.',
      'Tout passe par le dirigeant, sur plusieurs téléphones et plusieurs lignes WhatsApp, le jour comme la nuit.',
      'Les extras livrés en juillet sont oubliés sur la facture.',
      'Personne ne sait dire ce qu’un yacht a dépensé la saison dernière, ni pour quoi.',
      'Le relevé mensuel du propriétaire est un chantier à chaque fois, et les propriétaires sont difficiles à joindre.',
      'Un logiciel de yachting générique qui impose sa façon de travailler, et la crainte de dépendre d’une plateforme qui ne vous appartient pas.',
    ],
    painsOutro: 'Ils veulent garder leur réactivité et prendre plus de clients sans embaucher, et sans y laisser leurs soirées.',
    localTitle: 'Au rythme de la saison à Porto Montenegro',
    local: [
      'À Tivat, tout se joue sur la saison : les bateaux arrivent, les équipages changent, les propriétaires passent, les fournisseurs sont réservés des semaines à l’avance puis changés la veille. Les semaines les plus chargées sont celles où rien ne doit lâcher, le site compris.',
      'Nous sommes installés à Tivat et travaillons déjà avec une société de yachting ici : on peut se voir sur place, autour de Porto Montenegro ou de Kotor.',
      'Depuis Tivat, nous travaillons aussi à distance pour des clients en Suisse, en France et en Hongrie : conciergeries, services aux propriétés, écoles, consultants. La méthode est la même, et le code vous appartient toujours.',
    ],
    related: [
      { label: 'Création de site internet sur mesure', href: '/fr/creation-site-internet-sur-mesure' },
      { label: 'Application web sur mesure', href: '/fr/application-web-sur-mesure' },
      { label: 'Logiciel de gestion sur mesure', href: '/fr/logiciel-gestion-sur-mesure' },
      { label: 'Plateforme sur mesure', href: '/fr/plateforme-sur-mesure' },
    ],
    why: [
      {
        title: 'Un seul interlocuteur, en français',
        text: 'Nathan Goutagny, le fondateur, mène l’audit et construit votre site. Pas de commercial ni de développeur junior entre vous et lui, et pas de barrière de langue.',
      },
      {
        title: 'Tout est relié',
        text: 'Le site, l’outil de réservation, les réseaux sociaux et la publicité sont faits par les mêmes personnes et partagent les mêmes données. Une demande venue d’Instagram arrive au même endroit qu’une demande venue du site.',
      },
      {
        title: 'Le site est à vous',
        text: 'Le code, le site et les données vous appartiennent. Si vous partez un jour, vous emportez tout. Aucun abonnement qui vous retient.',
      },
    ],
    faq: [
      {
        q: 'Êtes-vous une agence de création de site web à Tivat ?',
        a: 'Oui. NateSystem est une agence de création de site web et de logiciels sur mesure installée à Tivat, au Monténégro. Nous travaillons pour les sociétés de yachting, les villas, les conciergeries et les entreprises de la côte, et à distance pour des clients en Suisse, en France et en Hongrie.',
      },
      {
        q: 'Pouvez-vous refaire le site de notre société de charter ou de nos villas ?',
        a: 'Oui. Nous dessinons et développons le site, relions ses formulaires à votre équipe et à vos outils, et nous occupons du référencement pour qu’on vous trouve sur Google.',
      },
      {
        q: 'Le site peut-il être en français, en anglais et dans d’autres langues ?',
        a: 'Oui. Nous construisons des sites bilingues ou multilingues, avec une adresse par langue, pour que Google montre à chacun la bonne version.',
      },
      {
        q: 'Vous occupez-vous aussi des contenus et de la publicité ?',
        a: 'Oui. Nous faisons les photos et les vidéos, gérons vos réseaux sociaux et vos campagnes Meta et Google, et tout arrive sur votre site, où chaque demande est suivie.',
      },
      {
        q: 'À qui appartiennent le site et le code ?',
        a: 'À vous. Le code, le site et les données vous appartiennent, et vous gardez tout si vous arrêtez de travailler avec nous.',
      },
      {
        q: 'Comment commencer ?',
        a: 'Par un audit gratuit. Vous nous montrez votre site et la façon dont vos demandes sont traitées aujourd’hui, et vous repartez avec l’audit, que nous travaillions ensemble ensuite ou non.',
      },
    ],
    ctaTitle: 'Voyez où votre entreprise perd du temps et des demandes.',
    ctaText: 'Réservez un créneau : nous regardons votre site et la façon dont vos demandes sont traitées, et vous repartez avec ce que nous avons trouvé. Sans engagement.',
  },
}

/** Métadonnées d'une page Monténégro. Canonique toujours sur elle-même.
 *  Une page avec jumelle (LOCAL_ROUTE_PAIRS, aujourd'hui Tivat EN ↔ FR)
 *  déclare les deux langues des deux côtés, x-default sur l'anglais, avec le
 *  code fr sans région du reste du site ; les autres déclarent seulement l'anglais. */
export function montenegroMetadata(path: MontenegroPageData['path']) {
  const d = MONTENEGRO_PAGES[path]
  const abs = (p: string) => `https://www.natesystem.com${p}/`
  const url = abs(path)
  const pair = LOCAL_ROUTE_PAIRS.find((p) => p.en === path || p.fr === path)
  const fr = path.startsWith('/fr/')
  const languages = pair
    ? { en: abs(pair.en), fr: abs(pair.fr), 'x-default': abs(pair.en) }
    : { en: url, 'x-default': url }
  return {
    title: d.title,
    description: d.description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: d.title,
      description: d.description,
      url,
      type: 'website' as const,
      locale: fr ? 'fr_FR' : 'en_US',
      ...(pair ? { alternateLocale: [fr ? 'en_US' : 'fr_FR'] } : {}),
      siteName: 'NateSystem',
      images: [{ url: '/og-image-2026-11.png', width: 1200, height: 630, alt: 'NateSystem' }],
    },
    twitter: { card: 'summary_large_image' as const, title: d.title, description: d.description, images: ['/og-image-2026-11.png'] },
  }
}
