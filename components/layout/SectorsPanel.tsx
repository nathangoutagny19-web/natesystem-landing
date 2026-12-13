'use client'

import { useEffect, useRef, useState } from 'react'
import Link from '@/components/ui/Link'
import { makeD } from '@/lib/lang'
import type { Lang } from '@/lib/i18n'
import { SECTOR_LIST, sectorHash, type SectorSlug, sectorHref } from '@/lib/sectors'
import { BUILD_LIST, buildHref } from '@/lib/capabilities'

/**
 * LE PANNEAU « SECTEURS » DU MENU (14 novembre 2026). Nathan, sur la première
 * version (une petite liste déroulante) : « 0/10, ça fait pas luxe du tout,
 * il faut que ça vaille un site à 400 000 € ».
 *
 * Un panneau pleine largeur qui se déplie sous la barre : à gauche la phrase
 * de la cible, au centre les quatre secteurs en grande serif numérotée, à
 * droite une carte sombre où le dessin du secteur survolé se trace en grand.
 * Le reste de la page se voile. Aucune photo de banque, aucun chiffre.
 *
 * Rendu hors de .nav-links (qui est décalé par un transform) pour pouvoir
 * prendre toute la largeur ; le voile est rendu hors du header, que le flou
 * du mode clair transformerait en bloc conteneur.
 *
 * `kind` (1er décembre 2026, studio) : le même panneau sert « Ce qu'on
 * construit » (applications, plateformes, logiciels, sites) et « Secteurs ».
 *
 * 13 décembre 2026, charte de Louis Aimé. Nathan sur la version précédente
 * (filets, carte au dessin tracé) : « dégueulasse ces lignes icônes et tout ».
 * Plus de dessin ni de filet : une grille de cinq cases en Public Sans Light,
 * la sixième porte le lien « Tous les… » sur le dégradé bleu-gris de la
 * charte. Le survol éclaire la case, rien ne bouge de place.
 */
export function SectorsPanel({
  kind = 'sectors',
  open,
  lang,
  href,
  onEnter,
  onLeave,
  onPick,
}: {
  kind?: 'sectors' | 'builds'
  open: boolean
  lang: Lang
  /** Construit le lien localisé (/services, /en/services…). */
  href: (path: string) => string
  onEnter: () => void
  onLeave: () => void
  onPick: (slug?: SectorSlug) => void
}) {
  const d = makeD(lang)
  const builds = kind === 'builds'
  const items = builds
    ? BUILD_LIST.map((b) => ({ key: b.key, name: b.name[lang], line: b.line[lang], href: buildHref(b, lang), slug: undefined as SectorSlug | undefined }))
    : SECTOR_LIST.map((s) => ({ key: s.slug, name: s.name[lang], line: s.line[lang], href: sectorHref(s.slug, lang), slug: s.slug as SectorSlug | undefined }))
  const all = builds
    ? { href: href('/services'), label: d('Tous nos services', 'All our services', 'Összes szolgáltatás') }
    : { href: href('/services') + '#secteurs', label: d('Tous les secteurs', 'All industries', 'Összes ágazat') }

  return (
    <div
      className={`smp ns-dark${open ? ' smp-open' : ''}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      aria-hidden={!open}
    >
      <div className="smp-inner">
        <div className="smp-intro">
          {builds ? (
            <>
              <span className="smp-eyebrow">{d('Services', 'Services', 'Szolgáltatások')}</span>
              <p className="font-serif smp-title">
                {d('Ce que le studio ', 'What the studio ', 'Amit a stúdió ')}
                <span className="accent">{d('code sur mesure.', 'codes to measure.', 'egyedileg fejleszt.')}</span>
              </p>
            </>
          ) : (
            <>
              <span className="smp-eyebrow">{d('Secteurs', 'Industries', 'Ágazatok')}</span>
              <p className="font-serif smp-title">
                {d('Les maisons qui servent ', 'Businesses that serve ', 'Vállalkozások, amelyek ')}
                <span className="accent">{d('une clientèle exigeante.', 'demanding clients.', 'igényes ügyfeleket szolgálnak ki.')}</span>
              </p>
            </>
          )}
        </div>

        <ol className="smp-grid">
          {items.map((s, i) => (
            <li key={s.key} style={{ ['--i' as string]: i }}>
              <Link href={s.href} className="smp-cell" tabIndex={open ? 0 : -1} onClick={() => onPick(s.slug)}>
                <span className="smp-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif smp-name">{s.name}</span>
                <span className="font-sans smp-line">{s.line}</span>
                <span className="smp-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li style={{ ['--i' as string]: items.length }}>
            <Link href={all.href} className="smp-cell smp-all" tabIndex={open ? 0 : -1} onClick={() => onPick()}>
              <span className="font-serif smp-all-label">{all.label}</span>
              <span className="smp-all-arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        </ol>
      </div>

      <style jsx>{`
        .smp {
          position: absolute; top: 100%; left: 0; right: 0; z-index: 2;
          background: #010101; color: #F6F7F7;
          box-shadow: 0 48px 80px -40px rgba(1,1,1,0.35);
          clip-path: inset(0 0 100% 0); opacity: 0; visibility: hidden;
          transition: clip-path 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s ease, visibility 0s linear 0.55s;
        }
        .smp-open {
          clip-path: inset(0 0 0 0); opacity: 1; visibility: visible;
          transition: clip-path 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s ease, visibility 0s;
        }
        .smp-inner {
          max-width: 1280px; margin: 0 auto; padding: 52px 32px 56px;
          display: grid; grid-template-columns: 290px minmax(0, 1fr); gap: 72px; align-items: start;
        }

        .smp-eyebrow {
          font-family: var(--font-sans); font-size: 10.5px; font-weight: 400;
          letter-spacing: 2.6px; text-transform: uppercase; color: #8DA9AD;
        }
        .smp-title { margin: 20px 0 0; font-size: 31px; font-weight: 300; line-height: 1.14; color: #F6F7F7; }
        .smp-title .accent { color: #8DA9AD; font-style: normal; }

        .smp-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px;
        }
        .smp-grid li { display: flex; }
        /* Un nombre impair de cases : « Tous nos services » prend toute la ligne (13/12/2026, six services). */
        .smp-grid li:last-child:nth-child(odd) { grid-column: span 2; }
        .smp-open .smp-grid li { animation: smpIn 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: calc(var(--i) * 45ms + 120ms); }
        @keyframes smpIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

        .smp-grid :global(.smp-cell) {
          position: relative; flex: 1; display: flex; flex-direction: column;
          min-height: 128px; padding: 20px 56px 22px 22px;
          text-decoration: none; color: inherit;
          background: rgba(219, 234, 229, 0.035);
          transition: background-color 0.25s ease;
        }
        .smp-grid :global(.smp-cell:hover),
        .smp-grid :global(.smp-cell:focus-visible) { background: rgba(219, 234, 229, 0.085); outline: none; }
        .smp-num {
          font-family: var(--font-sans); font-size: 11px; font-weight: 400; letter-spacing: 1.6px;
          font-variant-numeric: tabular-nums; color: #8DA9AD;
        }
        .smp-name { margin-top: 14px; font-size: 24px; font-weight: 300; line-height: 1.15; color: #F6F7F7; }
        .smp-line { margin-top: 8px; font-size: 13.5px; font-weight: 300; line-height: 1.5; color: rgba(246, 247, 247, 0.62); }
        .smp-arrow {
          position: absolute; top: 18px; right: 22px; font-size: 17px; color: #F6F7F7;
          opacity: 0; transition: opacity 0.25s ease;
        }
        .smp-grid :global(.smp-cell:hover) .smp-arrow,
        .smp-grid :global(.smp-cell:focus-visible) .smp-arrow { opacity: 1; }

        /* La sixième case : le lien vers tout, sur le dégradé de la charte. */
        .smp-grid :global(.smp-all) {
          justify-content: flex-end; flex-direction: row; align-items: flex-end; gap: 12px;
          padding-right: 22px;
          background: linear-gradient(32deg, #162329 0%, #2a4550 45%, #3D616D 72%, #8DA9AD 120%);
          transition: filter 0.25s ease;
        }
        .smp-grid :global(.smp-all:hover),
        .smp-grid :global(.smp-all:focus-visible) {
          background: linear-gradient(32deg, #162329 0%, #2a4550 45%, #3D616D 72%, #8DA9AD 120%);
          filter: brightness(1.12);
        }
        .smp-all-label { margin-right: auto; font-size: 22px; font-weight: 300; line-height: 1.2; color: #F6F7F7; }
        .smp-all-arrow { font-size: 18px; color: #F6F7F7; }

        @media (max-width: 1180px) {
          .smp-inner { grid-template-columns: 230px minmax(0, 1fr); gap: 40px; }
          .smp-title { font-size: 27px; }
        }
        @media (max-width: 900px) {
          .smp-inner { grid-template-columns: 1fr; padding: 28px 24px 32px; }
          .smp-intro { display: none; }
          .smp-grid { grid-template-columns: 1fr; }
          .smp-grid :global(.smp-cell) { min-height: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .smp, .smp-open { transition: opacity 0.2s ease, visibility 0s; clip-path: none; }
          .smp-open .smp-grid li { animation: none; }
        }
      `}</style>
    </div>
  )
}

/** Le voile posé sur la page quand le panneau est ouvert. Hors du header. */
export function SectorsVeil({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`smv${open ? ' smv-on' : ''}`} onClick={onClose} aria-hidden="true">
      <style jsx>{`
        .smv {
          position: fixed; left: 0; right: 0; top: 64px; bottom: 0; z-index: 99;
          background: rgba(1,1,1,0.22);
          backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px);
          opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
        }
        .smv-on { opacity: 1; pointer-events: auto; }
        @media (max-width: 767px) { .smv { display: none; } }
      `}</style>
    </div>
  )
}

/** Garde le panneau ouvert le temps de passer de « Secteurs » au panneau. */
export function useHoverPanel(delay = 180) {
  const [open, setOpen] = useState(false)
  /* Une ref, pas un état : le passage « Secteurs » → panneau se joue entre
     deux rendus, il faut annuler le bon minuteur. */
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cancel = () => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }
  const openNow = () => {
    cancel()
    setOpen(true)
  }
  const closeSoon = () => {
    cancel()
    timer.current = setTimeout(() => setOpen(false), delay)
  }
  const closeNow = () => {
    cancel()
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return { open, openNow, closeSoon, closeNow, cancel }
}
