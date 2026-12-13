/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  /* La date du build, lue par le hero (« projets du prochain trimestre ») :
     la même valeur au rendu serveur et à l'hydratation, puis le navigateur
     la remet à jour avec sa propre date. */
  env: { NS_BUILD_DATE: new Date().toISOString() },
  trailingSlash: true,
  /* La barre finale est ajoutée par nos redirections, après les anciennes
     adresses (voir la fin de redirects()) : sinon une chaîne de deux 308. */
  skipTrailingSlashRedirect: true,

  /* LES REDIRECTIONS (migration du 07/12/2026, plan validé par Nathan :
     ~/Business/Commercial/seo/site-plan-2026-12-07.md).

     Anglais à la racine, français sous /fr/, hongrois sous /hu/. Chaque
     ancienne adresse a UNE redirection permanente vers sa nouvelle adresse,
     jamais une chaîne : les destinations finissent par « / » (le site tourne
     en trailingSlash), et les anciennes règles pointent directement sur la
     cible finale. L'ordre compte : les règles précises passent avant les
     règles génériques. Vérification : scripts/check-redirects.mjs. */
  async redirects() {
    const r = (source, destination) => ({ source, destination, permanent: true })
    const alt = (list) => list.join('|')

    /* Pages françaises qui passent sous /fr/ avec le même slug. */
    const FR_MOVED = [
      'a-propos', 'agence-logiciel-sur-mesure', 'application-web-sur-mesure', 'audit-gratuit',
      'creation-site-internet-sur-mesure', 'crm-sur-mesure', 'logiciel-conciergerie-de-luxe',
      'logiciel-gestion-sur-mesure', 'logiciel-gestion-villas-de-luxe', 'logiciel-gestion-yacht-sur-mesure',
      'logiciel-promoteur-immobilier', 'logiciel-sur-mesure-vs-saas', 'mentions-legales', 'methode',
      'plateforme-sur-mesure', 'politique-anti-spam', 'visualisation-3d-interactive',
    ]
    const FR_GUIDES = [
      'releve-proprietaire', 'conciergerie-demandes-whatsapp',
      'logiciel-conciergerie-sur-mesure-ou-du-marche', 'logiciel-gestion-yacht-sur-mesure-ou-du-marche',
    ]
    /* Pages hors métier (point 8 et décisions C, D du 07/12) : vers l'accueil de la langue. */
    const OFF_NICHE_FR = [
      'agence-logiciel-ia-lyon', 'logiciel-hotel-de-luxe-sur-mesure', 'prix-logiciel-sur-mesure', 'v2',
      'logiciel-interne-annecy', 'logiciel-interne-chambery', 'logiciel-interne-clermont-ferrand',
      'logiciel-interne-grenoble', 'logiciel-interne-lyon', 'logiciel-interne-saint-etienne',
      'logiciel-interne-villeurbanne', 'logiciel-sur-mesure-club-sportif', 'logiciel-sur-mesure-conseil',
      'logiciel-sur-mesure-enseignement-superieur', 'logiciel-sur-mesure-restauration',
    ]
    /* Sections hors métier, avec leurs sous-pages, dans toutes les langues. */
    const OFF_NICHE_TREES = ['atelier', 'bibliotheque', 'outils', 'tools', 'reviews']
    /* 13/12/2026 : Chromosome et Vendéglátás Menedzsment reviennent (demande de Nathan). */
    const OFF_NICHE_CASES = ['iut-saint-etienne']
    /* Articles redirigés vers le blog : retirés de Google le 19/11 (lib/seo-pruned.ts)
       et l'article hôtel (décision F). Même liste que REDIRECTED_BLOG_SLUGS. */
    const BLOG_GONE = [
      '10-meilleurs-outils-ia-automatisation-operations-2026', '7-signes-entreprise-prete-infrastructure-ia',
      'agents-ia-vs-chatgpt-quelle-difference', 'automatisation-pme-guide-2026',
      'cest-quoi-ia-agentique-guide-pme-cas-usage', 'cest-quoi-un-erp-pme',
      'combien-coute-chatbot-agent-ia-entreprise', 'comment-automatiser-onboarding-client-ia',
      'crm-agence-immobiliere-sur-mesure', 'ia-generative-vs-agents-ia-autonomes-guide-dirigeants',
      'integrer-ia-entreprise-guide-pme', 'logiciel-gestion-entreprise-nettoyage-proprete',
      'logiciel-gestion-traiteur-evenementiel', 'logiciel-installateur-photovoltaique-crm',
      'logiciel-sur-mesure-cabinet-avocats', 'logiciel-sur-mesure-expertise-comptable',
      'make-vs-zapier-vs-n8n-comparatif', 'rgpd-ia-ou-vont-les-donnees-entreprise', 'supabase-vs-airtable-pme',
      'logiciel-gestion-hotel-independant-pms',
    ]
    /* Pages anglaises qui gardent leur slug en passant à la racine. Une liste
       et pas « /en/:path+ → /:path+/ » : sur Vercel, le builder Next prend
       toute 308 vers « /$1/ » pour la règle de barre finale et la remonte en
       tête (@vercel/next, trailingSlashRedirects), avant les règles précises. */
    const EN_SAME = [
      'adriatic', 'app-development', 'book', 'custom-software-development', 'interactive-3d-visualization',
      'luxury-concierge-software', 'luxury-villa-management-software', 'montenegro', 'montenegro/kotor',
      'montenegro/tivat', 'platform-development', 'rdv-confirme', 'real-estate-developer-software', 'services',
      'services/audit', 'services/logiciel-sur-mesure', 'web-design-development', 'yacht-management-software',
    ]
    /* Slugs anglais qui changent (lib/routes.ts, EN_SLUGS). */
    const EN_RENAMED = [
      ['a-propos', 'about'], ['methode', 'method'], ['audit-gratuit', 'free-audit'],
      ['mentions-legales', 'legal-notice'], ['politique-anti-spam', 'anti-spam-policy'],
    ]

    /* Toutes les adresses qui ont une redirection ci-dessous, en expressions
       régulières sans barre initiale : la règle de barre finale les ignore.
       Construite depuis les mêmes tableaux que les règles, pour rester à jour. */
    const OLD_PATHS = [
      'en(?:/.*)?', 'blog(?:/.*)?', 'case-studies(?:/.*)?', 'playbook(?:/.*)?',
      `(?:${alt(OFF_NICHE_TREES)})(?:/.*)?`,
      alt([
        'schools', 'comment-choisir-prestataire-logiciel-ia', 'erp-vs-logiciel-sur-mesure',
        'crm-agence-immobiliere-sur-mesure', 'glossaire', 'resources', 'services/ia', 'services/formation',
        ...FR_MOVED, ...OFF_NICHE_FR,
      ]),
      `guides/(?:${alt([...FR_GUIDES, 'lexique-yachting-conciergerie-villas'])})`,
      `fr/(?:${alt([...OFF_NICHE_FR, ...OFF_NICHE_TREES])})(?:/.*)?`,
      `fr/(?:${alt(['services/ia', 'services/formation', 'glossaire', 'resources', 'guides/lexique-yachting-conciergerie-villas'])})`,
      `fr/realisations/(?:${alt(OFF_NICHE_CASES)})`,
      `fr/blog/(?:${alt(BLOG_GONE)})`,
      `hu/(?:${alt(OFF_NICHE_TREES)})(?:/.*)?`,
      'hu/services/(?:ia|formation)',
      `hu/case-studies/(?:${alt(OFF_NICHE_CASES)})`,
    ].join('|')

    return [
      /* ── Anciennes règles, repointées sur leur cible finale ── */
      r('/schools', '/'), // lien posté sur LinkedIn (30/09/2026)
      r('/playbook/:path*', '/fr/guides/'), // playbooks retirés le 29/09/2026
      r('/comment-choisir-prestataire-logiciel-ia', '/fr/blog/comment-choisir-prestataire-logiciel-ia/'),
      r('/erp-vs-logiciel-sur-mesure', '/fr/blog/erp-vs-logiciel-sur-mesure/'),
      r('/crm-agence-immobiliere-sur-mesure', '/fr/blog/'),

      /* ── Anglais : /en/… passe à la racine ── */
      r('/en', '/'),
      ...EN_RENAMED.map(([fr, en]) => r(`/en/${fr}`, `/${en}/`)),
      r(`/en/case-studies/:slug(${alt(OFF_NICHE_CASES)})`, '/work/'),
      r('/en/case-studies/:slug', '/work/:slug/'),
      r('/en/case-studies', '/work/'),
      r('/en/guides/yachting-concierge-villa-glossary', '/glossary/'),
      r('/en/glossaire', '/glossary/'),
      r('/en/resources', '/guides/'),
      r('/en/services/ia', '/'),
      r('/en/services/formation', '/method/'),
      r('/en/luxury-hotel-software', '/'),
      ...OFF_NICHE_TREES.map((t) => r(`/en/${t}/:path*`, '/')),
      r(`/en/blog/:slug(${alt(BLOG_GONE)})`, '/fr/blog/'),
      r('/en/blog/:slug', '/fr/blog/:slug/'),
      r('/en/blog', '/fr/blog/'),
      ...EN_SAME.map((p) => r(`/en/${p}`, `/${p}/`)),
      r('/en/guides/:slug', '/guides/:slug/'),
      r('/en/:path+', '/'), // le reste de /en/ n'a jamais existé : l'accueil

      /* ── Français : l'ancienne racine passe sous /fr/ ── */
      ...FR_MOVED.map((p) => r(`/${p}`, `/fr/${p}/`)),
      ...FR_GUIDES.map((g) => r(`/guides/${g}`, `/fr/guides/${g}/`)),
      r('/guides/lexique-yachting-conciergerie-villas', '/fr/lexique/'),
      r('/glossaire', '/fr/lexique/'),
      r('/resources', '/fr/guides/'),
      r(`/case-studies/:slug(${alt(OFF_NICHE_CASES)})`, '/fr/realisations/'),
      r('/case-studies/:slug', '/fr/realisations/:slug/'),
      r('/case-studies', '/fr/realisations/'),
      r('/services/ia', '/fr/'),
      r('/services/formation', '/fr/methode/'),
      ...OFF_NICHE_FR.map((p) => r(`/${p}`, '/fr/')),
      ...OFF_NICHE_TREES.map((t) => r(`/${t}/:path*`, '/fr/')),
      r(`/blog/:slug(${alt(BLOG_GONE)})`, '/fr/blog/'),
      r('/blog/:slug', '/fr/blog/:slug/'),
      r('/blog', '/fr/blog/'),

      /* ── Sous /fr/ : ce qui n'existe plus en français ── */
      r(`/fr/:p(${alt([...OFF_NICHE_FR, ...OFF_NICHE_TREES])})/:path*`, '/fr/'),
      r('/fr/services/ia', '/fr/'),
      r('/fr/services/formation', '/fr/methode/'),
      r('/fr/glossaire', '/fr/lexique/'),
      r('/fr/resources', '/fr/guides/'),
      r('/fr/guides/lexique-yachting-conciergerie-villas', '/fr/lexique/'),
      r(`/fr/realisations/:slug(${alt(OFF_NICHE_CASES)})`, '/fr/realisations/'),
      r(`/fr/blog/:slug(${alt(BLOG_GONE)})`, '/fr/blog/'),

      /* ── Hongrois : adresses inchangées, sauf le hors métier (décision D) ── */
      ...OFF_NICHE_TREES.map((t) => r(`/hu/${t}/:path*`, '/hu/')),
      r('/hu/services/ia', '/hu/'),
      r('/hu/services/formation', '/hu/methode/'),
      r(`/hu/case-studies/:slug(${alt(OFF_NICHE_CASES)})`, '/hu/case-studies/'),

      /* ── La barre finale, EN DERNIER ──
         Ce sont les deux règles que Next pose de lui-même avec trailingSlash,
         mais il les pose AVANT les nôtres : /a-propos faisait 308 vers
         /a-propos/, puis 308 vers /fr/a-propos/, une chaîne. Coupées
         (skipTrailingSlashRedirect) et reposées ici, après les anciennes
         adresses, elles ne servent plus qu'aux pages qui n'ont pas bougé.
         Reprises de next/dist/lib/load-custom-routes.js (Next 14.2). */
      {
        source: '/:file((?!\\.well-known(?:/.*)?)(?:[^/]+/)*[^/]+\\.\\w+)/',
        destination: '/:file',
        permanent: true,
        missing: [{ type: 'header', key: 'x-nextjs-data' }],
      },
      // Deux conditions s'ajoutent à la règle de Next :
      // · « ne finit pas par / » : nos règles acceptent une barre finale
      //   optionnelle (redirect-status.js, modifyRouteRegex), celle-ci doit
      //   ignorer les adresses qui l'ont déjà, sinon elle boucle ;
      // · « n'est pas une ancienne adresse » : sur Vercel, cette règle est
      //   remontée en tête (voir EN_SAME). Sans l'exclusion, /a-propos ferait
      //   308 vers /a-propos/ puis vers /fr/a-propos/. Avec, l'ordre ne compte
      //   plus : une ancienne adresse sans barre tombe sur sa propre règle.
      r(`/:notfile((?!\\.well-known(?:/.*)?)(?!.*/$)(?!(?:${OLD_PATHS})$)(?:[^/]+/)*[^/\\.]+)`, '/:notfile/'),
    ]
  },

  /* Pages de présentation envoyées à un prospect précis : du HTML statique
     dans public/pour/<slug>/. Next ne sert pas index.html tout seul pour un
     dossier, d'où la réécriture. Elles sont en noindex dans leur <head>. */
  async rewrites() {
    return [
      {
        source: '/pour/:slug/',
        destination: '/pour/:slug/index.html',
      },
      /* La démo Vela Residences (04/12/2026) : une appli exportée en statique
         dans public/demo/vela/ (~/Projects/Prototypes/vela-residences,
         STATIC_EXPORT=1). Même raison : chaque page est un index.html. */
      {
        source: '/demo/vela/',
        destination: '/demo/vela/index.html',
      },
      {
        source: '/demo/vela/:path+/',
        destination: '/demo/vela/:path+/index.html',
      },
    ]
  },
}

export default nextConfig
