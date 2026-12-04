'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

/**
 * LA DÉMO VELA RESIDENCES DANS LA PAGE (4 décembre 2026).
 *
 * Nathan a rejeté la maquette en volumes (« une merde ») et montré ses
 * références : des rendus photo-réalistes, un étage qui s'éclaire au survol,
 * la coupe de l'appartement, puis chaque pièce. La démo est une appli à part
 * (~/Projects/Prototypes/vela-residences), exportée en fichiers statiques dans
 * public/demo/vela/ : elle ne pèse rien sur cette page tant qu'on n'y arrive pas.
 *
 * Ordinateur : la démo jouable dans un cadre de navigateur (iframe, chargée
 * paresseusement). Téléphone : la façade et un bouton qui ouvre la démo en
 * plein écran, parce qu'un site dans un cadre de 350 px ne se joue pas.
 * Programme fictif, images générées par IA : la légende le dit.
 */
export default function VelaEmbed({ lang, caption }: { lang: 'fr' | 'en'; caption: string }) {
  const [wide, setWide] = useState(false)
  const fr = lang === 'fr'

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  return (
    <figure className="ve">
      <div className="ve-frame">
        <div className="ve-bar" aria-hidden="true">
          <span className="ve-dot" />
          <span className="ve-dot" />
          <span className="ve-dot" />
          <span className="font-sans ve-host">Vela Residences</span>
        </div>
        <div className="ve-screen">
          {wide ? (
            <iframe
              src="/demo/vela/"
              title={fr ? 'Démo interactive : Vela Residences, programme fictif' : 'Interactive demo: Vela Residences, a fictional development'}
              loading="lazy"
              className="ve-iframe"
              allow="fullscreen"
            />
          ) : (
            <a href="/demo/vela/" className="ve-poster">
              <Image
                src="/demo/vela/img/vela-facade.jpg"
                alt={fr ? 'Vela Residences, une tour fictive sur la baie de Tivat, au coucher du soleil' : 'Vela Residences, a fictional tower on the Bay of Tivat at sunset'}
                fill
                sizes="92vw"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
              <span className="font-sans ve-open">{fr ? 'Ouvrir la démo' : 'Open the demo'} →</span>
            </a>
          )}
        </div>
      </div>
      <figcaption className="font-sans ve-cap">
        <span className="ve-cap-dot" aria-hidden="true" />
        {caption}
        <a href="/demo/vela/" target="_blank" rel="noopener" className="ve-full">
          {fr ? 'Plein écran ↗' : 'Full screen ↗'}
        </a>
      </figcaption>

      <style jsx>{`
        .ve { margin: 0; width: 100%; display: flex; flex-direction: column; align-items: center; }
        .ve-frame {
          width: 100%; border-radius: 14px; overflow: hidden; background: #1b1b21;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 60px 110px -50px rgba(0, 0, 0, 0.85), 0 0 140px -50px rgba(230, 57, 70, 0.25);
        }
        .ve-bar { display: flex; align-items: center; gap: 7px; height: 36px; padding: 0 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
        .ve-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); }
        .ve-host {
          margin: 0 auto; transform: translateX(-24px); padding: 3px 14px; border-radius: 999px;
          background: rgba(255, 255, 255, 0.06); font-size: 11px; letter-spacing: 0.3px; color: rgba(240, 240, 242, 0.6);
        }
        .ve-screen { position: relative; width: 100%; aspect-ratio: 16 / 10; background: #0e1220; }
        .ve-screen :global(.ve-iframe) { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
        .ve-poster { position: absolute; inset: 0; display: block; }
        .ve-open {
          position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); white-space: nowrap;
          padding: 13px 22px; background: #f6f1e8; color: #1c1a17; font-size: 12px; font-weight: 600; letter-spacing: 1.6px; text-transform: uppercase;
          box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.6);
        }
        .ve-cap {
          margin-top: 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 9px 14px;
          font-size: 11px; letter-spacing: 1.8px; text-transform: uppercase; color: rgba(240, 240, 242, 0.6); text-align: center;
        }
        .ve-cap-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent, #e63946); }
        .ve-full { color: rgba(240, 240, 242, 0.85); border-bottom: 1px solid rgba(240, 240, 242, 0.35); padding-bottom: 1px; }
        .ve-full:hover { color: #fff; }
        @media (max-width: 899px) {
          .ve-screen { aspect-ratio: 4 / 5; }
          .ve-full { display: none; }
        }
      `}</style>
    </figure>
  )
}
