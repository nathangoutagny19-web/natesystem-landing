'use client'

import { useEffect, useState } from 'react'
import Link from '@/components/ui/Link'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import { AUDIT_LINK, CALENDLY_URL } from '@/lib/constants'
import { doorOf, lastDoor, rememberRef, lastRef } from '@/lib/doors'
import VslPlayer from '@/components/ui/VslPlayer'

/**
 * LE HERO CLAIR DE L'ACCUEIL (13/12/2026). Nathan, devant kargul.studio :
 * « niveau clarté, inspire-toi d'eux ». Choix faits ce jour-là : le titre
 * « studio + secteurs », la mise en page centrée avec la vidéo dessous, la
 * petite phrase des projets du prochain trimestre en étiquette ; le grand
 * « Nate System » de la maquette de Louis quitte le hero.
 *
 * De haut en bas, centré, sur le dégradé de la charte : l'étiquette, le
 * titre, la phrase, deux boutons carrés, la preuve (13 organisations et
 * quatre logos), puis la vidéo de Nathan en grand et les trois promesses
 * sur le bas clair du dégradé. Tout ce qui explique le métier tient dans
 * le premier écran ; la vidéo dépasse en bas pour inviter à descendre.
 */

/* La preuve, sous les boutons : « +13 » organisations clientes et tous leurs
   logos sur une ligne (Nathan, 13/12/2026 : « mets tous les logos sur cette
   ligne et mets +13, pas que 13 »). Ce sont les logos de la bande des
   clients (ClientsBar), mêmes accords ; la bande ne suit donc plus le hero.
   Pas d'étoiles tant qu'aucune note publique n'existe. Logos passés en blanc
   par le CSS. `size` : la hauteur d'affichage, réglée à l'œil pour que tous
   pèsent pareil. */
const TRUST_LOGOS = [
  { name: 'Services Exclusifs', src: '/logos/services-exclusifs.webp', w: 224, h: 150, size: 50 },
  { name: 'Wandering Yacht', src: '/logos/wandering-yacht.webp', w: 150, h: 150, size: 46 },
  { name: 'Dubrovnik Yachting', src: '/logos/dubrovnik-yachting.webp', w: 492, h: 117, size: 30 },
  { name: 'The Chefs International', src: '/logos/the-chefs.png', w: 450, h: 330, size: 50 },
  { name: 'Les Chartreux', src: '/logos/chartreux-dark.png', w: 471, h: 346, size: 66 },
  { name: 'Université Jean Monnet', src: '/logos/ujm.webp', w: 268, h: 150, size: 42 },
  { name: 'Chromosome', src: '/logos/chromosome.webp', w: 208, h: 150, size: 42 },
  { name: 'Vendéglátás Menedzsment', src: '/logos/vendeglatas.webp', w: 450, h: 103, size: 22 },
  { name: 'SimpleTeam', src: '/logos/simpleteam.webp', w: 108, h: 122, size: 30 },
  { name: 'Association Aloess', src: '/logos/aloess.webp', w: 400, h: 123, size: 24 },
]

/* L'étiquette annonce les projets du trimestre qui suit (Nathan aime « la
   petite phrase de FOMO » de Kargul). Elle se calcule, pour ne jamais
   afficher un trimestre passé : la date du build sert au rendu serveur et à
   l'hydratation (même texte des deux côtés), puis le navigateur la remplace
   par la sienne.
   Le voyant est vert, tout le temps (Nathan, 13/12/2026 au soir, après un
   essai vert ou orange selon le mois du trimestre). Un clic sur l'étiquette
   ouvre Calendly, avec le même suivi que les autres boutons (lib/doors.ts). */
function nextQuarter(date: Date) {
  const q = Math.floor(date.getMonth() / 3) + 2
  return q > 4 ? { q: 1, y: date.getFullYear() + 1 } : { q, y: date.getFullYear() }
}
const BUILD_DATE = new Date(process.env.NS_BUILD_DATE ?? '2026-12-13T00:00:00Z')

/* Les pages locales (Tivat, Kotor, Monténégro, Adriatique) reprennent le hero
   de l'accueil (Nathan, 8 novembre 2026 : « remets la même hero »), avec leur
   propre étiquette au-dessus du titre. Leur H1 est le titre local plus bas :
   ici, le titre garde la même apparence mais n'est plus balisé H1. */
type HeroNightProps = { label?: string; titleAs?: 'h1' | 'p' }

export default function HeroNight({ label, titleAs = 'h1' }: HeroNightProps = {}) {
  const { lang, t } = useLang()
  const d = makeD(lang)
  const Title = titleAs
  const [nq, setNq] = useState(() => nextQuarter(BUILD_DATE))
  useEffect(() => {
    const now = nextQuarter(new Date())
    setNq((cur) => (cur.q === now.q && cur.y === now.y ? cur : now))
  }, [])
  /* Le lien Calendly : les UTM de base au rendu serveur, puis la porte et
     l'accroche de prospection une fois dans le navigateur. */
  const [bookHref, setBookHref] = useState(`${CALENDLY_URL}?utm_source=natesystem.com&utm_medium=site-${lang}&utm_campaign=general&utm_content=%2F`)
  useEffect(() => {
    const here = window.location.pathname
    const door = doorOf(here) ? { door: doorOf(here)!, path: here } : lastDoor()
    rememberRef(window.location.search)
    const p = new URLSearchParams({
      utm_source: 'natesystem.com',
      utm_medium: `site-${lang}`,
      utm_campaign: door?.door ?? 'general',
      utm_content: door?.path ?? here,
    })
    const hook = lastRef()
    if (hook) p.set('utm_term', hook)
    setBookHref(`${CALENDLY_URL}?${p.toString()}`)
  }, [lang])
  const ordFr = nq.q === 1 ? '1er' : `${nq.q}e`
  const badge = d(
    `Réservations ouvertes : ${ordFr} trimestre ${nq.y}`,
    `Now booking projects for Q${nq.q} ${nq.y}`,
    `Most foglalunk projekteket ${nq.y} ${nq.q}. negyedévére`
  )

  return (
    <section className="hc" aria-labelledby="hn-title">
      <div className="hc-top">
        <a href={bookHref} target="_blank" rel="noopener" className="hc-badge ns-in" style={{ animationDelay: '0.05s', '--ns-y': '8px' } as React.CSSProperties}>
          <span className="hc-dot" aria-hidden="true" />
          {badge}
          <span className="hc-badge-go" aria-hidden="true">→</span>
        </a>
        {label && <p className="hc-label">{label}</p>}

        <Title id="hn-title" className="hc-title ns-in" style={{ animationDelay: '0.1s', '--ns-y': '14px' } as React.CSSProperties}>
          {t('hero.headline')}
        </Title>

        <p className="hc-sub ns-in" style={{ animationDelay: '0.18s', '--ns-y': '10px' } as React.CSSProperties}>{t('hero.sub')}</p>

        <div className="hc-ctas ns-in" style={{ animationDelay: '0.24s', '--ns-y': '10px' } as React.CSSProperties}>
          <Link href={localizedHref(AUDIT_LINK, lang)} className="v3-pill hc-cta">
            {t('hero.ctaAudit')} <span aria-hidden="true">→</span>
          </Link>
          <Link href={localizedHref('/case-studies', lang)} className="hc-ghost">
            {d('Voir nos réalisations', 'See our work', 'Munkáink')}
          </Link>
        </div>
        {/* 23/12/2026 (Nathan, après l'audit Dalton) : la propriété du code sur sa
            propre ligne, juste sous les boutons, et les trois promesses
            (option A, validée le 02/12/2026) remontées de sous la vidéo. */}
        <p className="hc-own ns-in" style={{ animationDelay: '0.27s', '--ns-y': '10px' } as React.CSSProperties}>
          {d('Le code et les données vous appartiennent.', 'You own the code and the data.', 'A kód és az adatok az Önéi.')}
        </p>
        <ul className="hc-proof ns-in" style={{ animationDelay: '0.3s', '--ns-y': '10px' } as React.CSSProperties}>
          {[
            d('40 h par mois rendues à l’équipe', '40 hours a month given back to the team', 'Havi 40 óra visszaadva a csapatnak'),
            d('Une expérience client à la hauteur', 'A client experience that matches your standards', 'Az Ön színvonalához méltó ügyfélélmény'),
            d('Des clients qui reviennent', 'Clients who come back', 'Visszatérő ügyfelek'),
          ].map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <div className="hc-trust ns-in" style={{ animationDelay: '0.32s', '--ns-y': '10px' } as React.CSSProperties}>
          <p className="hc-trust-t">
            <span className="hc-trust-n">{d('+13', '13+', '13+')}</span>{' '}
            {/* « établissements et organisations », jamais « organisations »
                seules : neuf des établissements comptés sont ceux d'un même
                client. Formule et nombre arrêtés par Nathan le 01/10/2026. */}
            {d(
              'établissements et organisations nous ont fait confiance',
              'establishments and organisations have trusted us',
              'intézmény és szervezet bízott meg minket'
            )}
          </p>
          <ul className="hc-logos" aria-label={d('Quelques clients', 'Some of our clients', 'Néhány ügyfelünk')}>
            {TRUST_LOGOS.map((l) => (
              <li key={l.src} style={{ ['--h' as string]: `${l.size}px` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="eager" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hc-media">
        {/* La vidéo de Nathan. Le fichier n'est demandé qu'au clic. */}
        <div className="hc-video ns-in" style={{ animationDelay: '0.38s', animationDuration: '1s', '--ns-y': '20px' } as React.CSSProperties}>
          <VslPlayer
            src="/vsl-hospitality.mp4"
            poster="/vsl-hospitality-poster.jpg"
            priority
            label={t('hero.vslLabel')}
            duration="51 s"
            title={t('hero.vslTitle')}
          />
        </div>
      </div>

      <style jsx>{`
        .hc {
          position: relative; overflow: hidden; color: #F6F7F7;
          padding: 172px 24px 150px;
          /* Le dégradé de la marque : la nuit derrière le texte, la Brume en
             bas, derrière les promesses. */
          background-color: #c8dbd8;
          background-image: linear-gradient(180deg,
            #010101 0%, #070c0e 14%, #111d22 30%, #1b2e35 42%, #2c4851 52%,
            #4b6c76 63%, #6f8f96 73%, #93adb0 83%, #b6cbca 92%, #c8dbd8 100%);
        }
        /* Le bas se fond dans la page qui suit. */
        .hc::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 120px; pointer-events: none;
          background: linear-gradient(180deg, rgba(200, 219, 216, 0), var(--bg));
        }

        .hc-top {
          position: relative; z-index: 2; max-width: 1080px; margin: 0 auto;
          display: flex; flex-direction: column; align-items: center; text-align: center;
        }

        /* L'étiquette : les projets du prochain trimestre. */
        .hc-badge {
          display: inline-flex; align-items: center; gap: 10px; margin: 0;
          padding: 8px 14px 8px 12px;
          background: rgba(219, 234, 229, 0.07); border: 1px solid rgba(219, 234, 229, 0.18);
          font-family: var(--font-sans); font-size: 14px; font-weight: 400; line-height: 1.3;
          color: rgba(246, 247, 247, 0.88); text-decoration: none;
          transition: border-color 0.2s, background 0.2s, color 0.2s;
        }
        .hc-badge:hover, .hc-badge:focus-visible { border-color: rgba(219, 234, 229, 0.45); background: rgba(219, 234, 229, 0.11); color: #F6F7F7; }
        .hc-badge-go { margin-left: -2px; opacity: 0.6; transition: transform 0.2s, opacity 0.2s; }
        .hc-badge:hover .hc-badge-go { opacity: 1; transform: translateX(3px); }
        /* Le seul vert du site : un voyant, pas une couleur de marque. */
        .hc-dot {
          position: relative; flex: none; width: 8px; height: 8px; background: #3DDC84;
          --hc-glow: rgba(61, 220, 132, 0.55);
          animation: hcPulse 2s ease-out infinite;
        }
        @keyframes hcPulse {
          0% { box-shadow: 0 0 0 0 var(--hc-glow); }
          70% { box-shadow: 0 0 0 7px rgba(0, 0, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 0, 0, 0); }
        }
        .hc-label {
          margin: 22px 0 0; font-family: var(--font-sans); font-size: 12px; font-weight: 400;
          letter-spacing: 2px; text-transform: uppercase; color: #8DA9AD;
        }

        .hc :global(.hc-title) {
          margin: 30px 0 0; max-width: 1100px;
          font-family: var(--font-serif); font-weight: 300;
          font-size: clamp(36px, 4vw, 60px); line-height: 1.08; letter-spacing: -0.02em;
          text-wrap: balance; color: #F6F7F7;
        }
        .hc-sub {
          margin: 26px 0 0; max-width: 660px;
          font-family: var(--font-sans); font-weight: 300;
          font-size: clamp(16.5px, 1.3vw, 19px); line-height: 1.6; color: rgba(246, 247, 247, 0.72);
          text-wrap: pretty;
        }

        .hc-ctas { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 12px; margin-top: 38px; }
        .hc-ctas :global(.hc-cta) { --btn-bg: #F6F7F7; --btn-fg: #010101; --btn-bg-hover: #DBEAE5; }
        .hc-ctas :global(.hc-ghost) {
          display: inline-flex; align-items: center; padding: 15px 27px;
          font-family: var(--font-sans); font-size: 15px; font-weight: 500; color: #F6F7F7; text-decoration: none;
          border: 1px solid rgba(246, 247, 247, 0.32); background: transparent;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }
        .hc-ctas :global(.hc-ghost):hover { background: rgba(246, 247, 247, 0.08); border-color: rgba(246, 247, 247, 0.6); }

        /* La preuve : 13 organisations et quatre logos, en ligne. */
        /* La rangée de logos déborde la colonne du titre (1080 px) pour tenir sur une ligne. */
        .hc-trust { margin-top: 68px; display: flex; flex-direction: column; align-items: center; width: min(1280px, calc(100vw - 48px)); }
        .hc-trust-t {
          margin: 0; font-family: var(--font-sans); font-size: 14.5px; font-weight: 300;
          color: rgba(246, 247, 247, 0.62);
        }
        .hc-trust-n { font-weight: 500; color: #F6F7F7; }
        .hc-logos {
          list-style: none; margin: 22px 0 0; padding: 0;
          display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 18px 40px;
          max-width: 1280px;
        }
        .hc-logos li { display: flex; align-items: center; height: 64px; }
        .hc-logos img {
          display: block; width: auto; height: var(--h); max-width: 128px; object-fit: contain;
          filter: brightness(0) invert(1); opacity: 1; /* blanc plein depuis le 23/12/2026 (audit Dalton : logos trop pâles) */
        }

        /* La vidéo en grand (les trois promesses sont sous les boutons depuis le 23/12/2026). */
        .hc-media { position: relative; z-index: 2; max-width: 940px; margin: 84px auto 0; }
        .hc-video :global(.vsl-frame) {
          max-width: none; border-radius: 4px;
          border-color: rgba(219, 234, 229, 0.18);
          box-shadow: 0 40px 90px -30px rgba(1, 1, 1, 0.55);
        }
        .hc-own {
          margin: 18px 0 0; font-family: var(--font-sans); font-weight: 400;
          font-size: 15px; line-height: 1.5; color: #F6F7F7;
        }
        .hc-proof {
          list-style: none; margin: 30px 0 0; padding: 0;
          display: flex; justify-content: center; flex-wrap: wrap; gap: 10px 36px;
        }
        .hc-proof li {
          display: inline-flex; align-items: center; gap: 11px;
          font-family: var(--font-sans); font-weight: 300; font-size: 15px; line-height: 1.5; color: rgba(246, 247, 247, 0.82);
        }
        .hc-proof li::before { content: ''; flex: none; width: 6px; height: 6px; background: #8DA9AD; }

        @media (max-width: 767px) {
          .hc { padding: 116px 20px 96px; }
          .hc-badge { font-size: 13px; }
          .hc-top { align-items: flex-start; text-align: left; }
          .hc :global(.hc-title) { margin-top: 24px; font-size: clamp(31px, 8.4vw, 40px); line-height: 1.12; }
          .hc-sub { margin-top: 20px; font-size: 16px; }
          .hc-ctas { justify-content: flex-start; margin-top: 28px; }
          .hc-ctas :global(.hc-cta), .hc-ctas :global(.hc-ghost) { width: 100%; justify-content: center; }
          .hc-trust { margin-top: 44px; align-items: flex-start; width: auto; }
          .hc-logos { justify-content: flex-start; gap: 16px 28px; }
          .hc-logos li { height: 52px; }
          .hc-logos img { height: calc(var(--h) * 0.8); max-width: 104px; }
          .hc-media { margin-top: 48px; }
          .hc-own { margin-top: 16px; font-size: 14.5px; }
          .hc-proof { flex-direction: column; align-items: flex-start; gap: 10px; margin-top: 22px; }
          .hc-proof li { font-size: 14.5px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hc-dot { animation: none; }
        }
      `}</style>
    </section>
  )
}
