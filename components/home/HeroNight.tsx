'use client'

import Link from '@/components/ui/Link'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import { AUDIT_LINK } from '@/lib/constants'
import VslPlayer from '@/components/ui/VslPlayer'
import { MAP, LAND_PATH } from '@/components/about/map-dots'
import { BASE, DESTS, arc } from '@/components/about/WorldMap'

/**
 * LE HERO, VERSION NUIT (refonte du 14 novembre 2026).
 *
 * Inspiré de la tenue de Gourmet (fond nuit, grande serif droite, un passage
 * en italique rouge, beaucoup d'air) mais avec ce qui n'appartient qu'à nous :
 * en fond, la carte en points de la page À propos et ses traits rouges qui
 * partent de Tivat ; à côté du titre, la vidéo de Nathan. Le titre, le
 * sous-titre et la ligne de preuve sont ceux déjà validés (lib/i18n.ts).
 */

export default function HeroNight() {
  const { lang, t } = useLang()
  const d = makeD(lang)

  return (
    <section className="hn v3-night" aria-labelledby="hn-title">
      {/* La carte, en filigrane à droite. */}
      <svg className="hn-map" viewBox={`0 0 ${MAP.width} ${MAP.height}`} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <path d={LAND_PATH} className="hn-land" />
        {DESTS.map((p, i) => (
          <path key={p.key} d={arc(p.p)} pathLength={1} className="hn-arc" style={{ animationDelay: `${0.6 + 0.18 * i}s` }} />
        ))}
        {DESTS.map((p, i) => (
          <circle key={`d-${p.key}`} cx={p.p.x} cy={p.p.y} r={3.2} className="hn-dot" style={{ animationDelay: `${1.5 + 0.18 * i}s` }} />
        ))}
        <circle cx={BASE.x} cy={BASE.y} r={10} className="hn-pulse" />
        <circle cx={BASE.x} cy={BASE.y} r={4.4} className="hn-base" />
      </svg>

      <div className="hn-inner">
        <div className="hn-text">
          <p
            className="v3-label ns-in"
            style={{ animationDelay: '0s', animationDuration: '0.8s', '--ns-y': '12px' } as React.CSSProperties}
          >
            {t('hero.label')}
          </p>

          <h1
            id="hn-title"
            className="font-serif hn-title ns-in"
            style={{ animationDelay: '0.1s', animationDuration: '0.9s', '--ns-y': '24px' } as React.CSSProperties}
          >
            {t('hero.titlePrefix')} {t('hero.titleWords')} {d('est unique.', 'is unique.', 'egyedi.')}{' '}
            <em className="hn-accent">{d('Votre logiciel devrait l’être aussi.', 'Your software should be too.', 'A szoftvere is legyen az.')}</em>
          </h1>

          <p
            className="font-sans hn-sub ns-in"
            style={{ animationDelay: '0.25s', animationDuration: '0.9s', '--ns-y': '16px' } as React.CSSProperties}
          >
            {t('hero.sub')}
          </p>

          <div
            className="hn-ctas ns-in"
            style={{ animationDelay: '0.38s', animationDuration: '0.9s', '--ns-y': '16px' } as React.CSSProperties}
          >
            <Link href={localizedHref(AUDIT_LINK, lang)} className="v3-pill">
              {t('hero.ctaAudit')} <span aria-hidden="true">→</span>
            </Link>
            <Link href={localizedHref('/case-studies', lang)} className="v3-link hn-link">
              {d('Voir nos réalisations', 'See our work', 'Munkáink')}
            </Link>
          </div>

          {/* LA PROMESSE, OPTION A (validée par Nathan le 02/12/2026) : les trois
              bénéfices sous le titre. Remplace la ligne « 40 h rapportées ·
              Réactivité ×2 · Une expérience client unique » : Nathan ne veut plus
              que les 40 h soient nuancées, et « ×2 » n'avait pas de source. */}
          <ul
            className="font-mono hn-proof ns-in"
            style={{ animationDelay: '0.6s', animationDuration: '1s', '--ns-y': '0px' } as React.CSSProperties}
          >
            {[
              d('40\u00A0h par mois rendues à l’équipe', '40 hours a month given back to the team', 'Havi 40 óra visszaadva a csapatnak'),
              d('Une expérience client à la hauteur', 'A client experience that matches your standards', 'Az Ön színvonalához méltó ügyfélélmény'),
              d('Des clients qui reviennent', 'Clients who come back', 'Visszatérő ügyfelek'),
            ].map((b) => (
              <li key={b} className="hn-proof-item">
                <span className="hn-proof-dot" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="hn-video ns-in"
          style={{ animationDelay: '0.3s', animationDuration: '1s', '--ns-y': '30px' } as React.CSSProperties}
        >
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
        .hn {
          position: relative; overflow: hidden;
          min-height: min(100vh, 960px);
          padding: clamp(132px, 15vw, 176px) 24px clamp(72px, 9vw, 112px);
          display: flex; align-items: center;
        }
        .hn-map {
          position: absolute; right: -6%; top: 50%; width: 118%; max-width: 1700px; height: auto;
          transform: translateY(-42%);
          pointer-events: none;
          -webkit-mask-image: linear-gradient(to right, transparent 0%, transparent 40%, rgba(0, 0, 0, 0.55) 54%, #000 68%);
          mask-image: linear-gradient(to right, transparent 0%, transparent 40%, rgba(0, 0, 0, 0.55) 54%, #000 68%);
        }
        .hn-land { fill: none; stroke: rgba(240, 240, 242, 0.5); stroke-width: 2; stroke-linecap: round; opacity: 0.32; }
        .hn-arc {
          fill: none; stroke: var(--accent); stroke-width: 1.3; stroke-linecap: round; opacity: 0.85;
          stroke-dasharray: 1; stroke-dashoffset: 1;
          animation: hnDraw 1.8s cubic-bezier(0.55, 0, 0.2, 1) forwards;
        }
        @keyframes hnDraw { to { stroke-dashoffset: 0; } }
        .hn-dot { fill: var(--accent); opacity: 0; animation: hnIn 0.6s ease forwards; }
        @keyframes hnIn { to { opacity: 1; } }
        .hn-base { fill: #0e0e12; stroke: #f0f0f2; stroke-width: 2; }
        .hn-pulse { fill: var(--accent); opacity: 0; transform-box: fill-box; transform-origin: center; animation: hnPulse 3s ease-out 2.4s infinite; }
        @keyframes hnPulse { 0% { opacity: 0.4; transform: scale(0.5); } 100% { opacity: 0; transform: scale(2.8); } }

        .hn-inner {
          position: relative; z-index: 1; width: 100%; max-width: 1240px; margin: 0 auto;
          display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: clamp(40px, 6vw, 88px); align-items: center;
        }
        .hn :global(.hn-title) {
          margin: 26px 0 0; font-weight: 400; color: #f0f0f2;
          font-size: clamp(40px, 5.1vw, 74px); line-height: 1.02; letter-spacing: -0.015em;
        }
        .hn-accent { font-style: italic; color: var(--accent); }
        .hn :global(.hn-sub) {
          margin: 30px 0 0; max-width: 540px;
          font-size: clamp(15.5px, 1.4vw, 17.5px); font-weight: 300; line-height: 1.7; color: rgba(240, 240, 242, 0.68);
        }
        .hn :global(.hn-ctas) { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 28px; margin-top: 38px; }
        .hn :global(.hn-ctas) :global(.hn-link) { color: #f0f0f2; }
        .hn :global(.hn-proof) {
          display: flex; flex-direction: column; gap: 10px; margin: 40px 0 0; padding: 0; list-style: none; max-width: 620px;
          font-size: 11px; letter-spacing: 1.3px; text-transform: uppercase; line-height: 1.6; color: rgba(240, 240, 242, 0.72);
        }
        .hn :global(.hn-proof-item) { display: flex; align-items: flex-start; gap: 10px; }
        .hn-proof-dot { flex: none; width: 6px; height: 6px; margin-top: 5px; border-radius: 50%; background: var(--accent); }
        .hn :global(.hn-video) { width: 100%; }
        .hn :global(.hn-video) > :global(*) { max-width: 100%; }

        @media (max-width: 960px) {
          .hn { min-height: 0; align-items: flex-start; }
          .hn-inner { grid-template-columns: 1fr; }
          .hn-map { width: 190%; right: -70%; top: 26%; opacity: 0.8; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hn-arc { animation: none; stroke-dashoffset: 0; }
          .hn-dot { animation: none; opacity: 1; }
          .hn-pulse { animation: none; }
        }
      `}</style>
    </section>
  )
}
