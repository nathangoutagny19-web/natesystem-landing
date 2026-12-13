'use client'

import Link from '@/components/ui/Link'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import { AUDIT_LINK } from '@/lib/constants'
import VslPlayer from '@/components/ui/VslPlayer'

/**
 * LE HERO DE LA CHARTE (13/12/2026), sur la maquette du site de Louis Aimé
 * (page 16 de sa charte) : le dégradé de la marque, la carte en verre en haut
 * à gauche (les clients, à la place du portrait de la maquette), le titre aligné à droite, le grand « Nate System »
 * en bas. Nathan : « suis tout au pixel près, laisse quand même ma vidéo et
 * mes headlines / social proof ».
 *
 * Au centre, à la place de la chaîne de tuiles de la maquette : la vidéo de
 * Nathan (son choix du 13/12/2026, « remplace par ma vidéo, au milieu »). Elle
 * se pose sur le haut du grand nom.
 *
 * Le sous-titre, l'appel à l'audit et les trois preuves vivent sous le grand
 * nom, sur le bas clair du dégradé ; les logos clients suivent.
 *
 * Les mesures viennent de la maquette redressée en 1440 × 900. Sur ordinateur,
 * tout est exprimé dans cette unité (--u), qui suit la largeur ou la hauteur
 * de l'écran, la plus petite des deux. Sous 1024 px, la page s'empile.
 */

/* La carte en verre en haut à gauche montre la preuve sociale (choix de
   Nathan, 13/12/2026) : le nombre d'organisations clientes et quatre de leurs
   logos. Le chiffre vient de la liste qu'il a validée ; on le change ici s'il
   bouge. Pas d'étoiles tant qu'aucune note publique n'existe. Les logos
   viennent de la bande des clients (ClientsBar), passés en blanc par le CSS ;
   celui des Chartreux est la version sans halo, plus nette en petit. */
const CARD_LOGOS = [
  { name: 'Wandering Yacht', src: '/logos/wandering-yacht.webp', w: 150, h: 150 },
  { name: 'Les Chartreux', src: '/logos/chartreux-dark.png', w: 471, h: 346 },
  { name: 'Université Jean Monnet', src: '/logos/ujm.webp', w: 268, h: 150 },
  { name: 'The Chefs International', src: '/logos/the-chefs.png', w: 450, h: 330 },
]

/* Les pages locales (Tivat, Kotor, Monténégro, Adriatique) reprennent le hero
   de l'accueil (Nathan, 8 novembre 2026 : « remets la même hero »), avec leur
   propre étiquette. Leur H1 est le titre local plus bas : ici, le slogan garde
   la même apparence mais n'est plus balisé H1 (titleAs="p"). */
type HeroNightProps = { label?: string; titleAs?: 'h1' | 'p' }

export default function HeroNight({ label, titleAs = 'h1' }: HeroNightProps = {}) {
  const { lang, t } = useLang()
  const d = makeD(lang)
  const Title = titleAs

  return (
    <section className="hc" aria-labelledby="hn-title">
      <div className="hc-stage">
        <div className="hc-card ns-in" style={{ animationDelay: '0.25s', '--ns-y': '14px' } as React.CSSProperties}>
          <ul className="hc-logos" aria-label={d('Quelques clients', 'Some of our clients', 'Néhány ügyfelünk')}>
            {CARD_LOGOS.map((l) => (
              <li key={l.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="eager" decoding="async" />
              </li>
            ))}
          </ul>
          <div className="hc-card-text">
            <p className="hc-count">
              <span className="hc-count-n">13</span>{' '}
              <span className="hc-count-t">
                {d(
                  'organisations nous ont confié un projet.',
                  'organisations have trusted us with a project.',
                  'szervezet bízott ránk projektet.'
                )}
              </span>
            </p>
            <Link href={localizedHref('/case-studies', lang)} className="hc-more">
              {d('Voir leurs projets', 'See their projects', 'Projektjeik')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <Title id="hn-title" className="hc-title ns-in" style={{ animationDelay: '0.1s', '--ns-y': '14px' } as React.CSSProperties}>
          {/* Les groupes ne se coupent pas sur ordinateur : la phrase tombe
              en trois lignes qui se lisent, comme celle de la maquette. */}
          <span className="hc-nw">{t('hero.titlePrefix')} {t('hero.titleWords')}</span>{' '}
          <span className="hc-nw">{d('est unique.', 'is unique.', 'egyedi.')}</span>{' '}
          <span className="hc-nw">{d('Votre logiciel', 'Your software', 'A szoftvere')}</span>{' '}
          <span className="hc-nw">{d('devrait l’être aussi.', 'should be too.', 'is legyen az.')}</span>
        </Title>

        {/* La vidéo de Nathan, au centre. Le fichier n'est demandé qu'au clic. */}
        <div className="hc-video ns-in" style={{ animationDelay: '0.3s', animationDuration: '1s', '--ns-y': '20px' } as React.CSSProperties}>
          <VslPlayer
            src="/vsl-hospitality.mp4"
            poster="/vsl-hospitality-poster.jpg"
            priority
            label={t('hero.vslLabel')}
            duration="51 s"
            title={t('hero.vslTitle')}
          />
        </div>

        <p className="hc-giant ns-in" aria-hidden="true" style={{ animationDelay: '0.35s', animationDuration: '1.1s', '--ns-y': '24px' } as React.CSSProperties}>
          Nate System
        </p>
      </div>

      <div className="hc-band">
        <div className="hc-intro">
          <p className="hc-label">{label ?? t('hero.label')}</p>
          <p className="hc-sub">{t('hero.sub')}</p>
        </div>
        <div className="hc-ctas">
          <Link href={localizedHref(AUDIT_LINK, lang)} className="v3-pill hc-cta">
            {t('hero.ctaAudit')} <span aria-hidden="true">→</span>
          </Link>
          <Link href={localizedHref('/case-studies', lang)} className="hc-link">
            {d('Voir nos réalisations', 'See our work', 'Munkáink')}
          </Link>
        </div>
        {/* LA PROMESSE, OPTION A (validée par Nathan le 02/12/2026). */}
        <ul className="hc-proof">
          {[
            d('40 h par mois rendues à l’équipe', '40 hours a month given back to the team', 'Havi 40 óra visszaadva a csapatnak'),
            d('Une expérience client à la hauteur', 'A client experience that matches your standards', 'Az Ön színvonalához méltó ügyfélélmény'),
            d('Des clients qui reviennent', 'Clients who come back', 'Visszatérő ügyfelek'),
          ].map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        /* ——— L'unité de la maquette : 1 px de la maquette 1440 × 900 ——— */
        .hc {
          --u: max(0.72px, min(calc(100vw / 1440), calc(100vh / 900), 1.6px));
          position: relative; overflow: hidden; color: #F6F7F7;
          /* Le dégradé de la marque, relevé sur le rendu de Louis : du Noir
             profond en haut à la Brume en bas. */
          background-color: #c8dbd8;
          background-image: linear-gradient(180deg,
            #020202 0%, #080e0f 6.9%, #152227 18.9%, #20353e 27.8%, #365661 41.7%,
            #66858e 62.5%, #77959a 69.4%, #86a4a8 76.4%, #96b0b3 81.4%,
            #a4bdbc 86.8%, #b9cdcc 93.75%, #c8dbd8 100%);
          background-repeat: no-repeat;
          background-size: 100% calc(1446 * var(--u));
          background-position: 0 calc(-272 * var(--u));
        }
        @supports (height: 100svh) {
          .hc { --u: max(0.72px, min(calc(100vw / 1440), calc(100svh / 900), 1.6px)); }
        }
        /* Le bas se fond dans la page qui suit. */
        .hc::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 120px; pointer-events: none;
          background: linear-gradient(180deg, rgba(200, 219, 216, 0), var(--bg));
        }

        /* ——— L'écran de la maquette ——— */
        .hc-stage { position: relative; height: calc(900 * var(--u)); }

        /* La carte en verre : les clients. */
        .hc-card {
          position: absolute; z-index: 2;
          left: calc(52 * var(--u)); top: calc(116 * var(--u));
          width: calc(556 * var(--u)); height: calc(212 * var(--u));
          padding: calc(10 * var(--u));
          display: grid; grid-template-columns: calc(200 * var(--u)) minmax(0, 1fr); gap: calc(25 * var(--u));
          border-radius: calc(14 * var(--u));
          background: rgba(219, 234, 229, 0.06);
          border: 1px solid rgba(219, 234, 229, 0.16);
          backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
        }
        /* Les logos, deux par deux, à la place de la photo de la maquette. */
        .hc-logos {
          list-style: none; margin: calc(2 * var(--u)) 0 0; padding: 0;
          height: calc(192 * var(--u));
          display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: calc(8 * var(--u));
        }
        .hc-logos li {
          display: grid; place-items: center; min-width: 0; min-height: 0;
          border-radius: calc(8 * var(--u));
          background: rgba(1, 1, 1, 0.22);
          border: 1px solid rgba(219, 234, 229, 0.1);
        }
        .hc-logos img {
          display: block; width: auto; height: auto; max-width: 84%; max-height: 62%;
          filter: brightness(0) invert(1); opacity: 0.86;
        }
        .hc-card-text { position: relative; min-width: 0; }
        .hc-count { margin: calc(8 * var(--u)) 0 0; max-width: calc(300 * var(--u)); }
        .hc-count-n {
          display: block;
          font-family: var(--font-serif); font-weight: 300;
          font-size: max(40px, calc(72 * var(--u))); line-height: 1; letter-spacing: -0.02em;
          color: #F6F7F7;
        }
        .hc-count-t {
          display: block; margin-top: calc(10 * var(--u));
          font-family: var(--font-sans); font-weight: 300;
          font-size: max(13px, calc(20 * var(--u))); line-height: 1.35;
          color: rgba(246, 247, 247, 0.94);
        }
        .hc-card-text :global(.hc-more) {
          position: absolute; left: 0; bottom: calc(16 * var(--u));
          font-family: var(--font-sans); font-weight: 300;
          font-size: max(12px, calc(15 * var(--u))); color: rgba(246, 247, 247, 0.62);
          text-decoration: none; transition: color 0.2s ease;
        }
        .hc-card-text :global(.hc-more):hover { color: #F6F7F7; }

        /* Le titre, à droite. */
        .hc :global(.hc-title) {
          position: absolute; z-index: 2; margin: 0;
          right: calc(78 * var(--u)); top: calc(121 * var(--u));
          width: calc(610 * var(--u));
          text-align: right; text-wrap: balance;
          font-family: var(--font-serif); font-weight: 300;
          font-size: calc(37 * var(--u)); line-height: 1.3; letter-spacing: -0.004em;
          color: #F6F7F7;
        }
        .hc-title :global(.hc-nw) { white-space: nowrap; }

        /* La vidéo, au centre, posée sur le haut du grand nom. */
        .hc-video {
          position: absolute; z-index: 3;
          left: calc(50% - 330 * var(--u)); top: calc(358 * var(--u));
          width: calc(660 * var(--u));
        }
        .hc-video :global(.vsl-frame) {
          max-width: none; border-radius: calc(14 * var(--u));
          border-color: rgba(219, 234, 229, 0.18);
          box-shadow: 0 calc(30 * var(--u)) calc(80 * var(--u)) calc(-24 * var(--u)) rgba(1, 1, 1, 0.6);
        }

        /* Le grand nom, en bas de l'écran. */
        .hc-giant {
          position: absolute; z-index: 1; left: calc(50% - 693 * var(--u)); margin: 0;
          top: calc(666 * var(--u));
          white-space: nowrap; pointer-events: none;
          font-family: var(--font-serif); font-weight: 200;
          font-size: calc(236 * var(--u)); line-height: 1; letter-spacing: -0.018em;
          color: rgba(246, 247, 247, 0.92);
        }

        /* ——— Sous l'écran : le sous-titre, l'audit, les preuves ——— */
        .hc-band {
          position: relative; z-index: 2;
          display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: end;
          column-gap: calc(64 * var(--u));
          padding: calc(56 * var(--u)) calc(78 * var(--u)) 150px calc(52 * var(--u));
          color: #010101;
        }
        .hc-label {
          margin: 0; font-family: var(--font-sans); font-weight: 400;
          font-size: 13.5px; letter-spacing: 0.01em; color: #162329;
        }
        .hc-sub {
          margin: 14px 0 0; max-width: 680px;
          font-family: var(--font-sans); font-weight: 300;
          font-size: clamp(17px, calc(20 * var(--u)), 24px); line-height: 1.55; color: #010101;
        }
        .hc-ctas { display: flex; align-items: center; gap: 28px; flex-wrap: wrap; justify-content: flex-end; }
        .hc-band :global(.hc-cta) { --btn-bg: #010101; --btn-fg: #F6F7F7; --btn-bg-hover: #162329; }
        .hc-band :global(.hc-link) {
          font-family: var(--font-sans); font-size: 15px; font-weight: 400; color: #010101;
          text-decoration: none; border-bottom: 1px solid rgba(1, 1, 1, 0.4); padding-bottom: 3px;
          transition: border-color 0.2s ease;
        }
        .hc-band :global(.hc-link):hover { border-color: #010101; }
        .hc-proof {
          grid-column: 1 / -1; list-style: none; margin: 48px 0 0; padding: 0;
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: calc(40 * var(--u));
        }
        .hc-proof li {
          padding-top: 16px; border-top: 1px solid rgba(1, 1, 1, 0.22);
          font-family: var(--font-sans); font-weight: 400; font-size: 15px; line-height: 1.5; color: #010101;
        }

        /* ——— Tablette et téléphone : la page s'empile ———
           Le titre, le sous-titre et l'audit sur la nuit, puis la vidéo, les
           preuves, la carte, et le grand nom qui fond vers la page. */
        @media (max-width: 1023px) {
          .hc {
            display: flex; flex-direction: column;
            padding: 104px 20px 64px;
            background-size: auto; background-position: 0 0;
            background-image: linear-gradient(180deg,
              #010101 0, #0c161a 38%, #1f343c 70%,
              #4b6c76 calc(100% - 17vw - 64px),
              #9db7b8 calc(100% - 24px));
          }
          .hc::after { height: 56px; }
          .hc-stage, .hc-band, .hc-intro { display: contents; }
          .hc-label { order: 1; color: rgba(246, 247, 247, 0.6); font-size: 12.5px; }
          .hc :global(.hc-title) {
            order: 2; position: static; width: auto; max-width: 640px; margin-top: 14px;
            text-align: left; font-size: clamp(30px, 6.4vw, 44px); line-height: 1.18;
          }
          .hc-title :global(.hc-nw) { white-space: normal; }
          .hc-sub { order: 3; color: rgba(246, 247, 247, 0.74); font-size: 16px; line-height: 1.65; margin-top: 20px; max-width: 600px; }
          .hc-ctas { order: 4; justify-content: flex-start; margin-top: 28px; gap: 16px 24px; }
          .hc-band :global(.hc-cta) { --btn-bg: #F6F7F7; --btn-fg: #010101; --btn-bg-hover: #DBEAE5; }
          .hc-band :global(.hc-link) { color: #F6F7F7; border-color: rgba(246, 247, 247, 0.4); }
          .hc-video { order: 5; position: relative; left: auto; top: auto; width: 100%; max-width: 640px; margin-top: 36px; }
          .hc-video :global(.vsl-frame) { border-radius: 12px; }
          .hc-proof { order: 6; grid-template-columns: 1fr; row-gap: 10px; margin-top: 32px; max-width: 600px; }
          .hc-proof li {
            border: 0; padding: 0 0 0 26px; position: relative;
            font-size: 14.5px; color: rgba(246, 247, 247, 0.82);
          }
          .hc-proof li::before {
            content: ''; position: absolute; left: 0; top: 0.75em; width: 14px; height: 1px; background: #8DA9AD;
          }
          .hc-card {
            order: 7; position: relative; left: auto; top: auto; width: 100%; max-width: 600px; height: auto;
            margin-top: 36px; padding: 10px; gap: 18px; border-radius: 14px;
            grid-template-columns: 128px minmax(0, 1fr);
          }
          .hc-logos { height: 124px; margin: 0; gap: 6px; }
          .hc-logos li { border-radius: 6px; }
          .hc-count { margin: 2px 0 0; max-width: none; }
          .hc-count-n { font-size: 40px; }
          .hc-count-t { margin-top: 6px; font-size: 14.5px; line-height: 1.45; }
          .hc-card-text :global(.hc-more) { position: static; display: inline-block; margin-top: 10px; font-size: 13px; }
          .hc-giant {
            order: 8; position: relative; top: auto; left: auto; text-align: center;
            margin: 40px -20px 0; font-size: 17vw; letter-spacing: -0.02em;
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .hc { padding-left: 48px; padding-right: 48px; }
          .hc-giant { margin-left: -48px; margin-right: -48px; }
        }
      `}</style>
    </section>
  )
}
