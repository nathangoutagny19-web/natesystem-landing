'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { makeD } from '@/lib/lang'
import type { Lang } from '@/lib/i18n'

/**
 * LA DÉMO VELA RESIDENCES DANS LA PAGE (4 décembre 2026).
 *
 * Nathan a rejeté la maquette en volumes (« une merde ») et montré ses
 * références : des rendus photo-réalistes, un étage qui s'éclaire au survol,
 * la coupe de l'appartement, puis chaque pièce. La démo est une appli à part
 * (~/Projects/Prototypes/vela-residences), exportée en fichiers statiques dans
 * public/demo/vela/ : elle ne pèse rien sur cette page tant qu'on n'y arrive pas.
 *
 * Ordinateur : la démo jouable, directement dans un cadre arrondi (iframe,
 * chargée paresseusement). Plus de fausse barre de navigateur au-dessus :
 * Nathan, 4 décembre, « c'est quoi ce truc noir en haut, non surtout pas ». Téléphone : la façade et un bouton qui ouvre la démo en
 * plein écran, parce qu'un site dans un cadre de 350 px ne se joue pas.
 * Programme fictif, images générées par IA : la légende le dit.
 */
export default function VelaEmbed({ lang, caption }: { lang: Lang; caption: string }) {
  const [wide, setWide] = useState(false)
  const d = makeD(lang)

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
        <div className="ve-screen">
          {wide ? (
            <iframe
              src="/demo/vela/"
              title={d('Démo interactive : Vela Residences, programme fictif', 'Interactive demo: Vela Residences, a fictional development', 'Interaktív demó: Vela Residences, fiktív projekt')}
              loading="lazy"
              className="ve-iframe"
              allow="fullscreen"
            />
          ) : (
            <a href="/demo/vela/" className="ve-poster">
              <Image
                src="/demo/vela/img/vela-facade.jpg"
                alt={d('Vela Residences, une tour fictive sur la baie de Tivat, au coucher du soleil', 'Vela Residences, a fictional tower on the Bay of Tivat at sunset', 'Vela Residences, egy fiktív torony a Tivati-öbölben, naplementekor')}
                fill
                sizes="92vw"
                /* Sur téléphone, cette affiche est la plus grande image du haut
                   de page (LCP) : elle se charge tout de suite. */
                loading="eager"
                fetchPriority="high"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
              />
              <span className="font-sans ve-open">{d('Ouvrir la démo', 'Open the demo', 'A demó megnyitása')} →</span>
            </a>
          )}
        </div>
      </div>
      <figcaption className="font-sans ve-cap">
        <span className="ve-cap-dot" aria-hidden="true" />
        {caption}
        <a href="/demo/vela/" target="_blank" rel="noopener" className="ve-full">
          {d('Plein écran ↗', 'Full screen ↗', 'Teljes képernyő ↗')}
        </a>
      </figcaption>

      <style jsx>{`
        .ve { margin: 0; width: 100%; display: flex; flex-direction: column; align-items: center; }
        .ve-frame {
          width: 100%; border-radius: 14px; overflow: hidden; background: #0C1215;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 60px 110px -50px rgba(0, 0, 0, 0.85), 0 0 140px -50px rgba(var(--accent-rgb),0.25);
        }
        .ve-screen { position: relative; width: 100%; aspect-ratio: 16 / 10; background: #0C1215; }
        .ve-screen :global(.ve-iframe) { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
        .ve-poster { position: absolute; inset: 0; display: block; }
        .ve-open {
          position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%); white-space: nowrap;
          padding: 13px 22px; background: #EDF2F1; color: #1c1a17; font-size: 12px; font-weight: 600; letter-spacing: 1.6px; text-transform: uppercase;
          box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.6);
        }
        .ve-cap {
          margin-top: 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 9px 14px;
          font-size: 11px; letter-spacing: 1.8px; text-transform: uppercase; color: rgba(246,247,247,0.6); text-align: center;
        }
        .ve-cap-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent,#3D616D); }
        .ve-full { color: rgba(246,247,247,0.85); border-bottom: 1px solid rgba(246,247,247,0.35); padding-bottom: 1px; }
        .ve-full:hover { color: #fff; }
        @media (max-width: 899px) {
          .ve-screen { aspect-ratio: 4 / 5; }
          .ve-full { display: none; }
        }
      `}</style>
    </figure>
  )
}
