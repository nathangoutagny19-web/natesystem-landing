'use client'

import Image from 'next/image'

/**
 * UNE MAQUETTE PROPRE : un écran dans un cadre de navigateur ou de téléphone
 * (1er décembre 2026).
 *
 * Nathan, 8 novembre 2026, sur des captures de démo posées en petit dans des
 * tuiles : « c'est dégueulasse ». Le 1er décembre, il valide l'inverse en
 * principe : montrer le travail, mais en vraies maquettes, en grand, sur fond
 * nuit. Règle de vérité : une démo porte toujours la légende « données
 * fictives » ; un vrai site client n'est montré qu'avec l'accord du client.
 */
export default function DeviceMockup({
  kind,
  src,
  alt,
  caption,
  host,
  ratio,
  priority = false,
  tone = 'dark',
}: {
  kind: 'browser' | 'phone'
  src: string
  alt: string
  caption?: string
  /** L'adresse affichée dans la barre du navigateur. */
  host?: string
  /** Largeur / hauteur de la capture, par exemple '1440 / 820'. */
  ratio: string
  priority?: boolean
  /** Le fond sous la maquette : nuit (pages secteur et services) ou clair (pages de cas). */
  tone?: 'dark' | 'light'
}) {
  return (
    <figure className="dm">
      {kind === 'browser' ? (
        <div className="dm-browser">
          <div className="dm-bar" aria-hidden="true">
            <span className="dm-dot" />
            <span className="dm-dot" />
            <span className="dm-dot" />
            {host && <span className="font-sans dm-host">{host}</span>}
          </div>
          <div className="dm-screen" style={{ aspectRatio: ratio }}>
            <Image src={src} alt={alt} fill sizes="(max-width: 900px) 92vw, 640px" priority={priority} style={{ objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        </div>
      ) : (
        <div className="dm-phone">
          <div className="dm-phone-screen" style={{ aspectRatio: ratio }}>
            <Image src={src} alt={alt} fill sizes="300px" priority={priority} style={{ objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        </div>
      )}
      {caption && <figcaption className={`font-sans dm-cap${tone === 'light' ? ' dm-cap-light' : ''}`}>{caption}</figcaption>}

      <style jsx>{`
        .dm { margin: 0; display: flex; flex-direction: column; align-items: center; }
        .dm-browser {
          width: 100%; border-radius: 12px; overflow: hidden; background: #131F24;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07), 0 50px 90px -40px rgba(0, 0, 0, 0.75), 0 0 120px -40px rgba(var(--accent-rgb),0.25);
        }
        .dm-bar { display: flex; align-items: center; gap: 7px; height: 34px; padding: 0 14px; background: #131F24; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
        .dm-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); }
        .dm-host {
          margin: 0 auto; transform: translateX(-24px); padding: 3px 14px; border-radius: 999px;
          background: rgba(255, 255, 255, 0.06); font-size: 11px; letter-spacing: 0.3px; color: rgba(246,247,247,0.6);
        }
        .dm-screen { position: relative; width: 100%; background: #EDF2F1; }
        .dm-phone {
          position: relative; width: min(290px, 68vw); padding: 10px; border-radius: 46px; background: #010101;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 50px 90px -40px rgba(0, 0, 0, 0.8), 0 0 120px -30px rgba(var(--accent-rgb),0.3);
        }
        .dm-phone-screen { position: relative; width: 100%; border-radius: 36px; overflow: hidden; background: #EDF2F1; }
        .dm-cap { margin-top: 18px; font-size: 11px; letter-spacing: 1.8px; text-transform: uppercase; color: rgba(246,247,247,0.5); text-align: center; }
        .dm-cap-light { color: var(--text-muted); }
      `}</style>
    </figure>
  )
}
