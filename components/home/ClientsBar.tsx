'use client'

/**
 * ClientsBar, sober logo strip rendered just under the hero CTA.
 *
 * Replaces the inline trust line in Hero. Lives as its own component so
 * adding logos later is a config-only change (no JSX to touch).
 *
 * Visual rules (per Nathan's spec, B2B premium register, Linear/Resend
 * style, NOT NateSystem-accent territory; we deliberately stay in
 * neutrals so the eye doesn't pingpong between the hero CTA and this
 * row):
 *   • Top label  , JetBrains Mono 11px uppercase, wide tracking, muted
 *   • Row        , 3 references, gap 64px desktop / 24px mobile (2×2)
 *   • Each item  , exact 32px height, neutral grey at 70% opacity,
 *                   200ms ease-out hover lift to full text colour.
 *   • Logos      , grayscale + currentColor so the wordmark adopts
 *                   the row's neutral hue.
 *   • Wordmarks  , Instrument Serif italic 22px, vertically centred
 *                   on the same 32px line as the SVG logos.
 *
 * Localized label uses i18n keys (`reviews.*` namespace was hero-only
 * before; this is generic, added under `clients.label`).
 */

import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'

// `compact` shrinks a specific logo below the row height, for WIDE horizontal
// logos (icon + wordmark + baseline) that would otherwise read heavier than the
// compact icon-based marks even at equal height.
type ClientRef =
  | { name: string; type: 'logo'; src: string; href: string; compact?: boolean }
  // 'logo-white' is a transparent WHITE logo (alpha-cut, no background box).
  // It's tinted per-theme via CSS brightness() so it reads as neutral grey on
  // the light theme and white/light-grey on the dark theme, same optical
  // weight as the grayscale logos, but without the invert() trick that mangles
  // detailed artwork.
  | { name: string; type: 'logo-white'; src: string; href: string; compact?: boolean }
  | { name: string; type: 'wordmark'; href: string }
  // 'photo' est une rencontre, pas une marque : une vraie photo prise sur
  // place, traitee comme un logo pour qu'elle tienne dans la rangee sans
  // la casser. Noir et blanc au repos comme les logos, couleur au survol,
  // et elle mene au cas client au lieu du site du client. `internal` dit
  // qu'on reste sur le site : pas de target _blank, et le prefixe de
  // langue s'applique.
  | { name: string; type: 'photo'; src: string; href: string; internal: true; caption: Record<Lang, string> }

// Vendéglátás Menedzsment Kft. is the Hungarian hospitality reference. Its
// official logo (the header logo of vendeglatasmenedzsment.hu, 450 px,
// transparent) replaced the wordmark on 08/11/2026. Wide like Aloess, so
// `compact`.
const clients: ClientRef[] = [
  /* LES DEUX PREMIERS CLIENTS QUI NE CONNAISSAIENT PAS NATHAN, en tête de
     rangée (8 novembre 2026). Accord oral d'Achille (Services Exclusifs)
     d'après Nathan.
     Wandering Yacht : ACCORD ÉCRIT de Ray, sur WhatsApp, le 16/11/2026 à
     17 h 18 : « If you want to put the logo on your website as a business
     partner, sure. » Il couvre le logo sur le site, comme partenaire. Leur
     contrat (art. 8) demandait cet accord écrit. Les réseaux sociaux ne sont
     pas couverts par cette réponse.
     Logo Wandering Yacht : leur monogramme officiel en 512 px, celui de leur
     site (favicon de wanderingyacht.com), récupéré le 08/11/2026. */
  { name: 'Services Exclusifs', type: 'logo', src: '/logos/services-exclusifs.webp', href: 'https://services-exclusifs.ch/' },
  { name: 'Wandering Yacht', type: 'logo', src: '/logos/wandering-yacht.webp', href: 'https://www.wanderingyacht.com/' },
  /* The Chefs International : ajouté le 29/11/2026 sur ORDRE de Nathan
     (« ajoute le logo : ordre »). Même fondatrice que Wandering Yacht
     (Judith Freiha) ; le travail livré est la page « Chef's Experience » du
     site de Wandering Yacht. Pas d'accord écrit de The Chefs au moment de
     l'ajout : signalé à Nathan, qui a tranché. Logo officiel blanc
     (The-Chefs-logo-big.png de thechefs.vip, 450 px), teinté par le CSS. */
  { name: 'The Chefs International', type: 'logo-white', src: '/logos/the-chefs.png', href: 'https://thechefs.vip/' },
  /* ⚠︎ LES RENCONTRES (photos) NE DÉFILENT PLUS DANS LA RANGÉE DE LOGOS
     depuis le 8 novembre 2026 (Nathan : « dans la bande de logos supprime
     les images »). La rangée ne montre que des logos, partout. Les photos ne
     servent plus qu'à la seconde ligne de /rdv-confirme (`split`) ; sur
     l'accueil, les poignées de main et le podcast vivent dans la bande noire
     (StatementBand).

     ⚠︎ LES TROIS RENCONTRES MENENT AU CAS, PAS AU SITE DU CLIENT. C'est
     toute la difference avec les logos au-dessus : un logo dit qui nous
     fait confiance et renvoie chez lui, une rencontre dit ce qu'on a fait
     et renvoie a la preuve.

     ⚠︎ LE CAS DES CHARTREUX N'A PAS DE SLUG, et c'est normal : il ne vit
     pas dans lib/case-studies.ts comme les deux autres, mais dans son
     propre composant, components/case-studies/ChartreuxCase.tsx, rendu en
     tete de la page /case-studies. Sa photo pointe donc sur la page
     elle-meme, ou il est le premier bloc. Chercher un
     /case-studies/chartreux donnerait un 404. */
  {
    name: 'Les Chartreux',
    type: 'logo-white',
    src: '/logos/chartreux-light.webp', // transparent white artwork, tinted by CSS per theme
    href: 'https://www.leschartreux.net/',
  },
  { name: 'Université Jean Monnet', type: 'logo', src: '/logos/ujm.webp', href: 'https://www.univ-st-etienne.fr/fr/index.html' },
  {
    name: 'Institut des Chartreux, sur la terrasse à Lyon',
    caption: {
      fr: 'Institut des Chartreux, sur la terrasse à Lyon',
      en: 'Institut des Chartreux, on the terrace in Lyon',
      hu: 'Institut des Chartreux, a lyoni teraszon',
    },
    type: 'photo',
    src: '/realisations/bandeau/chartreux.webp',
    href: '/case-studies',
    internal: true,
  },
  { name: 'Chromosome', type: 'logo', src: '/logos/chromosome.webp', href: 'https://chromosome-saint-etienne.fr/' },
  { name: 'Vendéglátás Menedzsment Kft.', type: 'logo', src: '/logos/vendeglatas.webp', href: 'https://vendeglatasmenedzsment.hu/', compact: true },
  {
    name: 'Kis Zoltán, à Budapest',
    caption: { fr: 'Kis Zoltán, à Budapest', en: 'Zoltán Kis, in Budapest', hu: 'Kis Zoltán, Budapesten' },
    type: 'photo',
    src: '/realisations/bandeau/zoltan.webp',
    href: '/case-studies', // l'étude Budapest est redirigée (hors métier, 07/12/2026)
    internal: true,
  },
  // SimpleTeam, blue 'S' wordmark. Rendered as `logo-white`: the alpha-cut
  // artwork is flattened to a solid silhouette by CSS (brightness(0)) so it
  // reads neutral, then tinted per theme, black on light, white on dark,
  // never the raw blue, which would clash with the neutral row.
  { name: 'SimpleTeam', type: 'logo-white', src: '/logos/simpleteam.webp', href: 'https://simple-team.com/' },
  // Goutagny Élagage retiré de la rangée le 8 novembre 2026 (Nathan).
  {
    name: 'Catherine F., pendant le podcast',
    caption: { fr: 'Catherine F., pendant le podcast', en: 'Catherine F., during the podcast', hu: 'Catherine F., a podcast közben' },
    type: 'photo',
    src: '/realisations/bandeau/catherine.webp',
    href: '/case-studies', // l'étude Chromosome est redirigée (hors métier, 07/12/2026)
    internal: true,
  },
  // Association Aloess, wide horizontal logo (icon + "aloess" + baseline);
  // `compact` trims its height so it doesn't dominate the compact marks.
  { name: 'Association Aloess', type: 'logo', src: '/logos/aloess.webp', href: 'https://www.aloess.org/', compact: true },
]

const logos = clients.filter((c) => c.type !== 'photo')
const photos = clients.filter((c): c is Extract<ClientRef, { type: 'photo' }> => c.type === 'photo')

/* `hideLabel` sert à la landing /atelier, qui pose son propre titre au-dessus
   du carrousel : sans ça, deux intitulés diraient la même chose à deux pas
   l'un de l'autre. Le reste du site n'y touche pas. La liste de logos, elle,
   reste ici et nulle part ailleurs, pour qu'un ajout se fasse en un endroit. */
/* `split` sert à la page de confirmation (/rdv-confirme) : les logos défilent sur
   une ligne, les rencontres (photos) tiennent sur une seconde ligne, fixe et plus
   grande, pour qu'on voie les visages. La home garde la ligne unique. */
export default function ClientsBar({ hideLabel = false, split = false }: { hideLabel?: boolean; split?: boolean }) {
  const { lang } = useLang()

  /* Nathan, 8 novembre 2026 : dire qu'on travaille avec eux, qu'on les a
     équipés et qu'on les accompagne, pas seulement qu'ils « utilisent nos
     outils ». */
  const label = makeD(lang)(
    'ÉQUIPÉS ET ACCOMPAGNÉS PAR NATESYSTEM',
    'EQUIPPED AND SUPPORTED BY NATESYSTEM',
    'A NATESYSTEM FELSZERELÉSÉVEL ÉS TÁMOGATÁSÁVAL'
  )

  return (
    <section
      aria-label={label}
      style={{ padding: '48px 24px' }}
    >
      <div
        className="mx-auto"
        style={{ maxWidth: 1100 }}
      >
        {!hideLabel && (
          <p
            className="font-mono text-center clients-label"
            style={{
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              opacity: 0.5,
              marginBottom: 32,
              fontWeight: 300,
            }}
          >
            {label}
          </p>
        )}

        {/* One continuous carousel on every viewport, all references stay on
            ONE line and scroll left forever (track duplicated for a seamless
            loop). Pauses on hover so a visitor can read a logo. */}
        <div className="clients-marquee-wrap" aria-hidden="false">
          <ul className="clients-marquee">
            {[...logos, ...logos].map((c, i) => (
              <li key={`${c.name}-${i}`} className="clients-item">
                <ClientItem c={c} lang={lang} />
              </li>
            ))}
          </ul>
        </div>

        {split && (
          <ul className="clients-meetings">
            {photos.map((c) => (
              <li key={c.name}>
                <a href={localizedHref(c.href, lang)} aria-label={c.caption[lang]} className="clients-meeting">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.src} alt={c.caption[lang]} loading="lazy" />
                  <span className="font-mono">{c.caption[lang]}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style>{`
        .clients-meetings {
          list-style: none;
          margin: 36px 0 0;
          padding: 0;
          display: flex;
          justify-content: center;
          gap: 28px;
          flex-wrap: wrap;
        }
        .clients-meeting {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .clients-meeting img {
          width: 167px;
          height: 120px;
          object-fit: cover;
          border-radius: 8px;
          display: block;
          filter: grayscale(100%) contrast(1.04);
          opacity: 0.85;
          transition: filter 220ms ease-out, opacity 220ms ease-out;
        }
        .clients-meeting:hover img,
        .clients-meeting:focus-visible img {
          filter: grayscale(0%) contrast(1);
          opacity: 1;
        }
        .clients-meeting span {
          font-size: 10.5px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: var(--text-muted);
          max-width: 167px;
          text-align: center;
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .clients-meeting img { width: 125px; height: 90px; }
          .clients-meeting span { max-width: 125px; }
          .clients-meetings { gap: 16px; }
        }
        .clients-item {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 46px;
          color: #51737D;
          opacity: 0.78;
          transition: color 200ms ease-out, opacity 200ms ease-out, transform 200ms ease-out;
        }
        .clients-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          color: inherit;
          text-decoration: none;
        }
        .clients-item:hover {
          color: var(--text);
          opacity: 1;
        }
        .clients-logo {
          /* Match the visual weight of the long Hungarian wordmark.
             max-width caps short logos so they don’t blow up on wide
             screens; height covers the typical case. */
          height: 46px;
          width: auto;
          max-height: 46px;
          max-width: 200px;
          object-fit: contain;
          filter: grayscale(100%);
          opacity: inherit;
        }
        /* Wide horizontal logos: trimmed so their optical weight matches the
           compact icon-based marks. */
        .clients-logo--sm {
          height: 34px;
          max-height: 34px;
          max-width: 170px;
        }
        html:not(.light) .clients-logo {
          filter: grayscale(100%) invert(1) brightness(0.95);
        }
        /* White transparent logo (alpha-cut, no background box). One asset,
           tinted by theme: darkened to neutral grey on the light theme so it
           reads against the ivory background, left white/light on the dark
           theme. Matches the optical weight of the grayscale logos. */
        .clients-logo--white {
          filter: brightness(0) opacity(0.72);
        }
        html:not(.light) .clients-logo--white {
          filter: brightness(0) invert(1) opacity(0.85);
        }
        .clients-item:hover .clients-logo--white {
          filter: brightness(0) opacity(1);
        }
        html:not(.light) .clients-item:hover .clients-logo--white {
          filter: brightness(0) invert(1) opacity(1);
        }
        /* La rencontre prend la hauteur de la rangee et un format fixe, pour
           qu’elle pese exactement comme un logo. object-fit: cover recadre
           au centre : les photos n’ont pas toutes le meme rapport. */
        /* ⚠︎ LES SOURCES SONT DEJA AU FORMAT DE LA CASE, 1,391 pour
           1. object-fit: cover recadre depuis le CENTRE : sur les photos
           carrees d’origine, 1200x1200, il coupait les tetes. Les trois
           fichiers de public/realisations/bandeau/ sont donc recadres a
           la main, cadres sur les visages et la poignee de main, et cover
           n’a plus rien a rogner. Les originaux carres restent intacts,
           ils servent au carrousel, a /atelier et aux pages de cas. */
        .clients-photo {
          height: 46px;
          width: 64px;
          object-fit: cover;
          border-radius: 5px;
          display: block;
          filter: grayscale(100%) contrast(1.04);
          opacity: 0.72;
          transition: filter 220ms ease-out, opacity 220ms ease-out;
        }
        .clients-item:hover .clients-photo,
        .clients-link:focus-visible .clients-photo {
          filter: grayscale(0%) contrast(1);
          opacity: 1;
        }
        .clients-wordmark {
          font-size: 19px;
          line-height: 1.2;
          font-weight: 300;
          color: inherit;
          white-space: nowrap;
          text-align: center;
        }

        /* Continuous carousel on EVERY viewport, all references on one line,
           scrolling left forever. Edges faded so logos appear/vanish smoothly
           instead of being hard-clipped. */
        .clients-marquee-wrap {
          display: block;
          overflow: hidden;
          width: 100%;
          max-width: 100%;
          -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
          mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }
        .clients-marquee {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          align-items: center;
          width: max-content;
          gap: 80px;
          animation: clientsScroll 32s linear infinite;
          will-change: transform;
        }
        .clients-marquee .clients-item {
          flex: 0 0 auto;
        }
        /* Pause the scroll while the visitor hovers the strip. */
        .clients-marquee-wrap:hover .clients-marquee {
          animation-play-state: paused;
        }
        @keyframes clientsScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          .clients-marquee-wrap {
            max-width: 100vw;
            -webkit-mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
            mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
          }
          .clients-marquee {
            gap: 48px;
            animation-duration: 13s;
          }
          .clients-marquee .clients-item {
            height: 38px;
          }
          .clients-logo {
            height: 38px;
            max-height: 38px;
            max-width: 150px;
          }
          .clients-logo--sm {
            height: 28px;
            max-height: 28px;
            max-width: 130px;
          }
          .clients-photo {
            height: 38px;
            width: 53px;
          }
          .clients-wordmark {
            font-size: 15px;
          }
        }

        /* References must stay discoverable, so we keep scrolling even under
           reduced-motion, just much slower. */
        @media (prefers-reduced-motion: reduce) {
          .clients-marquee { animation-duration: 90s; }
        }
      `}</style>
    </section>
  )
}

function ClientItem({ c, lang }: { c: ClientRef; lang: Lang }) {
  /* ⚠︎ UN LIEN INTERNE NE S'OUVRE PAS DANS UN ONGLET. Les logos mènent
     chez le client, donc _blank ; les rencontres mènent à une page du
     site, donc même onglet, et avec le préfixe de langue sinon un
     visiteur anglophone retombe en français. */
  const interne = c.type === 'photo'
  return (
    <a
      href={interne ? localizedHref(c.href, lang) : c.href}
      target={interne ? undefined : '_blank'}
      rel={interne ? undefined : 'noopener noreferrer'}
      aria-label={c.type === 'photo' ? c.caption[lang] : c.name}
      className="clients-link"
    >
      {c.type === 'photo' ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={c.src} alt={c.caption[lang]} className="clients-photo" loading="lazy" />
      ) : c.type === 'logo' ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={c.src} alt={c.name} className={`clients-logo${c.compact ? ' clients-logo--sm' : ''}`} />
      ) : c.type === 'logo-white' ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={c.src} alt={c.name} className={`clients-logo clients-logo--white${c.compact ? ' clients-logo--sm' : ''}`} />
      ) : (
        <span className="clients-wordmark font-serif">{c.name}</span>
      )}
    </a>
  )
}
