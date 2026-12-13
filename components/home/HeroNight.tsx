'use client'

import { useEffect, useRef, useState } from 'react'
import Link from '@/components/ui/Link'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import { AUDIT_LINK } from '@/lib/constants'

/**
 * LE HERO DE LA CHARTE (13/12/2026), sur la maquette du site de Louis Aimé
 * (page 16 de sa charte) : la chaîne de tuiles sur le dégradé de la marque,
 * la carte du fondateur en verre en haut à gauche, le titre aligné à droite,
 * le grand « Nate System » en bas. Nathan : « suis tout au pixel près, laisse
 * quand même ma vidéo et mes headlines / social proof ».
 *
 * Ce qui vient de Nathan : la vidéo (dans la carte, elle s'ouvre en grand au
 * clic), le titre, le sous-titre, l'appel à l'audit et les trois preuves. Le
 * sous-titre, l'appel et les preuves vivent sous le grand nom, sur le bas
 * clair du dégradé : la maquette ne laisse pas de place dans l'écran.
 *
 * Les mesures viennent de la maquette redressée en 1440 × 900. Sur ordinateur,
 * tout est exprimé dans cette unité (--u), qui suit la largeur ou la hauteur
 * de l'écran, la plus petite des deux. Sous 1024 px, la page s'empile.
 */

const VIDEO = '/vsl-hospitality.mp4'

export default function HeroNight() {
  const { lang, t } = useLang()
  const d = makeD(lang)
  const [video, setVideo] = useState(false)
  const videoLabel = `${t('hero.vslLabel')} · 51 s`

  return (
    <section className="hc" aria-labelledby="hn-title">
      <div className="hc-stage">
        {/* Le rendu 3D de Louis. Sur téléphone, un recadrage sur le centre de
            la chaîne (20 Ko au lieu de 54). */}
        <picture className="hc-art">
          <source media="(max-width: 1023px)" srcSet="/charte/tuiles-mobile.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/charte/tuiles-1920.webp"
            srcSet="/charte/tuiles-1280.webp 1280w, /charte/tuiles-1920.webp 1920w, /charte/tuiles-2560.webp 2560w"
            sizes="179vw"
            width={2560}
            height={1440}
            alt=""
            fetchPriority="high"
          />
        </picture>

        <div className="hc-card ns-in" style={{ animationDelay: '0.25s', '--ns-y': '14px' } as React.CSSProperties}>
          <button type="button" className="hc-photo" onClick={() => setVideo(true)} aria-label={videoLabel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/charte/nathan-video.webp" alt="" width={400} height={384} />
            <span className="hc-play" aria-hidden="true">
              <svg width="9" height="10" viewBox="0 0 9 10"><path d="M0 0l9 5-9 5z" fill="currentColor" /></svg>
              <span className="hc-play-l">{t('hero.vslLabel')} · </span>51 s
            </span>
          </button>
          <div className="hc-card-text">
            <p className="hc-quote">
              {d(
                '“Je m’appelle Nathan Goutagny. Je conçois chaque outil moi‑même, de A à Z.”',
                '“I’m Nathan Goutagny. I design every tool myself, from start to finish.”',
                '„Nathan Goutagny vagyok. Minden eszközt magam tervezek, az elejétől a végéig.”'
              )}
            </p>
            <Link href={localizedHref('/a-propos', lang)} className="hc-more">
              {d('Découvrir Nathan', 'Meet Nathan', 'Ismerje meg Nathant')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <h1 id="hn-title" className="hc-title ns-in" style={{ animationDelay: '0.1s', '--ns-y': '14px' } as React.CSSProperties}>
          {/* Les groupes ne se coupent pas sur ordinateur : la phrase tombe
              en trois lignes qui se lisent, comme celle de la maquette. */}
          <span className="hc-nw">{t('hero.titlePrefix')} {t('hero.titleWords')}</span>{' '}
          <span className="hc-nw">{d('est unique.', 'is unique.', 'egyedi.')}</span>{' '}
          <span className="hc-nw">{d('Votre logiciel', 'Your software', 'A szoftvere')}</span>{' '}
          <span className="hc-nw">{d('devrait l’être aussi.', 'should be too.', 'is legyen az.')}</span>
        </h1>

        <p className="hc-giant ns-in" aria-hidden="true" style={{ animationDelay: '0.35s', animationDuration: '1.1s', '--ns-y': '24px' } as React.CSSProperties}>
          Nate System
        </p>
      </div>

      <div className="hc-band">
        <div className="hc-intro">
          <p className="hc-label">{t('hero.label')}</p>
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

      <VideoDialog open={video} onClose={() => setVideo(false)} label={videoLabel} closeLabel={d('Fermer', 'Close', 'Bezárás')} />

      <style jsx>{`
        /* ——— L'unité de la maquette : 1 px de la maquette 1440 × 900 ——— */
        .hc {
          --u: max(0.72px, min(calc(100vw / 1440), calc(100vh / 900), 1.6px));
          position: relative; overflow: hidden; color: #F6F7F7;
          /* Le même dégradé que le rendu, calé sur lui : là où l'image
             s'arrête, le fond continue sans raccord. */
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
        .hc-art :global(img) {
          position: absolute; max-width: none;
          width: calc(2570 * var(--u)); height: auto;
          left: calc(47.4% - 1285 * var(--u)); top: calc(-272 * var(--u));
          pointer-events: none; user-select: none;
        }

        /* La carte du fondateur, en verre. */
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
        .hc-photo {
          position: relative; display: block; padding: 0; border: 0; cursor: pointer;
          width: 100%; height: calc(192 * var(--u)); margin-top: calc(2 * var(--u));
          border-radius: calc(8 * var(--u)); overflow: hidden; background: #0b1418;
        }
        .hc-photo :global(img) {
          position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .hc-photo:hover :global(img) { transform: scale(1.04); }
        .hc-play {
          position: absolute; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 8px;
          padding: calc(26 * var(--u)) calc(12 * var(--u)) calc(10 * var(--u));
          background: linear-gradient(180deg, rgba(1, 1, 1, 0), rgba(1, 1, 1, 0.62));
          color: #F6F7F7; font-family: var(--font-sans); font-weight: 400;
          font-size: max(11px, calc(12.5 * var(--u))); letter-spacing: 0.01em; text-align: left;
        }
        .hc-photo:focus-visible { outline: 1px solid #F6F7F7; outline-offset: 3px; }
        .hc-card-text { position: relative; min-width: 0; }
        .hc-quote {
          margin: calc(18 * var(--u)) 0 0; max-width: calc(300 * var(--u));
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
           Le texte d'abord sur la nuit, puis la carte, puis la chaîne et le
           grand nom qui fondent vers la page. */
        @media (max-width: 1023px) {
          .hc {
            display: flex; flex-direction: column;
            padding: 104px 20px 64px;
            background-size: auto; background-position: 0 0;
            background-image: linear-gradient(180deg,
              #010101 0, #0c161a 40%,
              #283f49 calc(100% - 64vw - 64px),
              #84a2a6 calc(100% - 1vw - 64px),
              #c8dbd8 calc(100% - 20px));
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
          .hc-proof { order: 5; grid-template-columns: 1fr; row-gap: 10px; margin-top: 32px; max-width: 600px; }
          .hc-proof li {
            border: 0; padding: 0 0 0 26px; position: relative;
            font-size: 14.5px; color: rgba(246, 247, 247, 0.82);
          }
          .hc-proof li::before {
            content: ''; position: absolute; left: 0; top: 0.75em; width: 14px; height: 1px; background: #8DA9AD;
          }
          .hc-card {
            order: 6; position: relative; left: auto; top: auto; width: 100%; max-width: 600px; height: auto;
            margin-top: 40px; padding: 10px; gap: 18px; border-radius: 14px;
            grid-template-columns: 116px minmax(0, 1fr);
          }
          .hc-photo { height: 112px; margin: 0; border-radius: 8px; }
          .hc-play { padding: 18px 8px 7px; font-size: 11px; gap: 6px; }
          .hc-play-l { display: none; }
          .hc-quote { margin: 4px 0 0; font-size: 14.5px; line-height: 1.45; }
          .hc-card-text :global(.hc-more) { position: static; display: inline-block; margin-top: 10px; font-size: 13px; }
          .hc-art { order: 7; display: block; margin: 36px -20px 0; }
          .hc-art :global(img) { position: static; display: block; width: 100%; height: auto; }
          .hc-giant {
            order: 8; position: relative; top: auto; left: auto; text-align: center;
            margin: -16vw -20px 0; font-size: 17vw; letter-spacing: -0.02em;
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .hc { padding-left: 48px; padding-right: 48px; }
          .hc-art { margin-left: -48px; margin-right: -48px; }
          .hc-giant { margin-left: -48px; margin-right: -48px; }
        }
      `}</style>
    </section>
  )
}

/* La vidéo en grand, dans une fenêtre native (Échap ferme, le focus reste
   dedans). Le fichier n'est demandé qu'à l'ouverture. */
function VideoDialog({ open, onClose, label, closeLabel }: { open: boolean; onClose: () => void; label: string; closeLabel: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (open && !dlg.open) dlg.showModal()
    if (!open && dlg.open) dlg.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="hv"
      aria-label={label}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      <div className="hv-box">
        <button type="button" className="hv-close" onClick={onClose} aria-label={closeLabel}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.2" /></svg>
        </button>
        {open && (
          <video src={VIDEO} poster="/vsl-hospitality-poster.jpg" controls autoPlay playsInline preload="auto" />
        )}
      </div>
      <style jsx>{`
        .hv {
          width: 100vw; height: 100vh; max-width: none; max-height: none;
          margin: 0; padding: 0; border: 0; background: transparent;
        }
        .hv[open] { display: flex; align-items: center; justify-content: center; }
        .hv::backdrop { background: rgba(1, 1, 1, 0.88); backdrop-filter: blur(6px); }
        .hv-box { position: relative; width: min(1120px, 92vw); aspect-ratio: 16 / 9; background: #010101; }
        .hv-box video { display: block; width: 100%; height: 100%; }
        .hv-close {
          position: absolute; right: 0; top: -44px; width: 36px; height: 36px;
          display: grid; place-items: center; padding: 0; cursor: pointer;
          background: transparent; color: #F6F7F7; border: 1px solid rgba(246, 247, 247, 0.3);
        }
        .hv-close:hover { border-color: #F6F7F7; }
      `}</style>
    </dialog>
  )
}
