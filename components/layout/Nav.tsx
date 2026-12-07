'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Link from '@/components/ui/Link'
import { useLang } from '@/components/providers/LangProvider'
import { useTheme } from '@/components/providers/ThemeProvider'
import { AUDIT_LINK } from '@/lib/constants'
import { localizedHref } from '@/lib/routes'
import { LANG_LABEL, makeD } from '@/lib/lang'
import { PREFIXED_LANGS } from '@/lib/i18n'
import ScreenMock from '@/components/ui/ScreenMock'
import { SECTOR_LIST, SECTOR_EVENT, sectorHash, type SectorSlug, sectorHref } from '@/lib/sectors'
import { SectorsPanel, SectorsVeil, useHoverPanel } from '@/components/layout/SectorsPanel'
import { BUILD_LIST, buildHref } from '@/lib/capabilities'

/* Ouvre le secteur sur la page Services quand on y est déjà (sinon la page
   le lit dans l'adresse en arrivant). */
const announceSector = (slug: SectorSlug) => {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(SECTOR_EVENT, { detail: slug }))
}

/* ——— SVG Icons (monoline, 18px) ——— */
const icons = {
  calculator: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" /><line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="10" y2="10" /><line x1="14" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="10" y2="14" /><line x1="14" y1="14" x2="16" y2="14" />
      <line x1="8" y1="18" x2="16" y2="18" />
    </svg>
  ),
  brain: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a5 5 0 0 1 5 5c0 1.5-.7 2.9-1.8 3.8A5 5 0 0 1 17 15a5 5 0 0 1-5 5 5 5 0 0 1-5-5c0-1.6.8-3.1 2-4A5 5 0 0 1 7 7a5 5 0 0 1 5-5z" />
      <path d="M12 2v20" />
    </svg>
  ),
  clipboard: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M9 2h6a1 1 0 0 1 1 1v1H8V3a1 1 0 0 1 1-1z" />
      <line x1="10" y1="10" x2="14" y2="10" /><line x1="10" y1="14" x2="14" y2="14" />
    </svg>
  ),
  map: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  ),
  check: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" /><polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  clock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  caseStudy: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  blog: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
    </svg>
  ),
  laptop: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  ),
  package: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 9.4 7.55 4.24" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  book: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  building: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-4" />
      <line x1="9" y1="9" x2="9" y2="9.01" />
      <line x1="9" y1="12" x2="9" y2="12.01" />
      <line x1="9" y1="15" x2="9" y2="15.01" />
      <line x1="9" y1="18" x2="9" y2="18.01" />
    </svg>
  ),
  scale: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
      <path d="M2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </svg>
  ),
  receipt: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2-3-2-3 2-3-2z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="14" y2="13" />
    </svg>
  ),
}

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="chevron-icon">
    <path d="M2.5 3.75L5 6.25L7.5 3.75" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** `tone="dark"` : la barre posée sur une section nuit (l'accueil, refonte du 14/11/2026). */
export default function Nav({ tone }: { tone?: 'dark' } = {}) {
  const { lang, setLang, t } = useLang()
  const d = makeD(lang)
  /* Les href sont écrits en français. Sous /en ils sont préfixés ici, sinon le
     premier clic d'un visiteur anglophone le renvoie dans l'arbre français. */
  const l = (path: string) => localizedHref(path, lang)
  /* L'index des guides remplace Ressources en anglais et en français (07/12/2026) ;
     le hongrois garde sa page Ressources. */
  const guidesHref = lang === 'hu' ? l('/resources') : lang === 'fr' ? '/fr/guides/' : '/guides/'
  const guidesLabel = lang === 'hu' ? t('nav.resources') : 'Guides'
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  /* Le panneau « Secteurs » (14 novembre 2026, version luxe). */
  const sec = useHoverPanel()
  /* Le panneau « Ce qu'on construit » (studio, 1er décembre 2026). Un seul
     panneau ouvert à la fois : ouvrir l'un ferme l'autre. */
  const bld = useHoverPanel()
  const openBuilds = () => { sec.closeNow(); bld.openNow() }
  const openSectors = () => { bld.closeNow(); sec.openNow() }
  const anyOpen = sec.open || bld.open

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <>
      {/* ——— Full-width nav bar ——— */}
      <header className={`nav-bar ${scrolled ? 'nav-scrolled' : ''}${anyOpen ? ' nav-menu-open' : ''}${tone === 'dark' ? ' nav-dark' : ''}`}>
        <div className="nav-inner">
          {/* Logo */}
          {/* Le logo écrit en entier, « NateSystem » et le point rouge (Nathan,
              14 novembre 2026 : « mon autre logo, avec toute l'écriture »). Sur
              les écrans moyens, le monogramme N. prend le relais. */}
          <Link href={l('/')} className="nav-logo nav-wordmark" aria-label="NateSystem">
            <span className="nav-wm-full">NateSystem</span>
            <span className="nav-wm-short" aria-hidden="true">N</span>
            <span className="nav-logo-dot" />
          </Link>

          {/* Center links, desktop. Menu cible : Notre approche · Services ·
              Réalisations · Ressources. « Notre approche » = page /methode (Lot 2).
              Ressources = lien direct (pas de méga). */}
          {/* Refonte du 9 novembre 2026 : quatre entrées, pas de menu
              déroulant, pas d'« Accueil » (le logo y mène). Les quatre pages
              de service détaillées restent en ligne pour le référencement,
              liées depuis la page Services seulement. /methode devient une
              section de Services. */}
          {/* 14 novembre 2026 : « Secteurs » entre Services et Réalisations, les
              quatre secteurs de la cible de Nathan (lib/sectors.ts), chacun
              ouvre son détail sur la page Services. */}
          <nav className="nav-links">
            {/* 1er décembre 2026 : « Services » ouvre le panneau des quatre
                types de développement (applications, plateformes, logiciels,
                sites). Nathan a gardé le mot « Services » le même jour. */}
            <div className={`nav-sec-trigger${bld.open ? ' is-open' : ''}`} onMouseEnter={openBuilds} onMouseLeave={bld.closeSoon}>
              <Link
                href={l('/services')}
                className="nav-link nav-link-dropdown"
                aria-expanded={bld.open}
                onFocus={openBuilds}
                onBlur={bld.closeSoon}
                onClick={bld.closeNow}
              >
                {d('Services', 'Services', 'Szolgáltatások')} <Chevron />
              </Link>
            </div>
            <div className={`nav-sec-trigger${sec.open ? ' is-open' : ''}`} onMouseEnter={openSectors} onMouseLeave={sec.closeSoon}>
              <Link
                href={l('/services') + '#secteurs'}
                className="nav-link nav-link-dropdown"
                aria-expanded={sec.open}
                onFocus={openSectors}
                onBlur={sec.closeSoon}
                onClick={sec.closeNow}
              >
                {d('Secteurs', 'Industries', 'Ágazatok')} <Chevron />
              </Link>
            </div>
            <Link href={l('/case-studies')} className="nav-link">{t('nav.realisations')}</Link>
            <Link href={guidesHref} className="nav-link">{guidesLabel}</Link>
            <Link href={l('/a-propos')} className="nav-link">{t('nav.about')}</Link>
          </nav>

          {/* Right side, lang + CTA */}
          <div className="nav-right">
            {/* Lang */}
            <div ref={langRef} className={`lang-dropdown ${langOpen ? 'open' : ''}`}>
              <button className="lang-current" onClick={() => setLangOpen(!langOpen)}>
                <span className={`lang-flag lang-flag-${lang}`} />
                <span>{lang.toUpperCase()}</span>
                <Chevron />
              </button>
              {/* Les trois langues sont générées depuis la liste : en ajouter
                  une quatrième ne demandera pas de toucher à ce menu. */}
              <div className="lang-options">
                {(['fr', ...PREFIXED_LANGS] as const).map((l) => (
                  <button
                    key={l}
                    className={`lang-option ${lang === l ? 'active' : ''}`}
                    onClick={() => { setLang(l); setLangOpen(false) }}
                  >
                    <span className={`lang-flag lang-flag-${l}`} /> {LANG_LABEL[l]}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA unique : l'audit gratuit, jamais « Réserver un appel »
                (Nathan, 9 novembre 2026). */}
            <Link href={l(AUDIT_LINK)} className="nav-cta-btn">
              {t('nav.ctaCall')}
            </Link>
          </div>
        </div>
        <SectorsPanel
          kind="builds"
          open={bld.open}
          lang={lang}
          href={l}
          onEnter={bld.openNow}
          onLeave={bld.closeSoon}
          onPick={() => bld.closeNow()}
        />
        <SectorsPanel
          open={sec.open}
          lang={lang}
          href={l}
          onEnter={sec.openNow}
          onLeave={sec.closeSoon}
          onPick={(slug) => {
            sec.closeNow()
            if (slug) announceSector(slug)
          }}
        />
      </header>
      <SectorsVeil open={anyOpen} onClose={() => { sec.closeNow(); bld.closeNow() }} />

      {/* ——— Barre mobile (8 novembre 2026, sur le modèle de frontal.so) :
          une vraie barre fixe avec fond, le logo, l'audit gratuit toujours
          à portée de pouce, et le menu. Avant, le logo et le menu flottaient
          sur le contenu qui défilait dessous. ——— */}
      <div className={`nav-mbar${tone === 'dark' ? ' nav-mbar-dark' : ''}`}>
      <Link href={l('/')} className="flex items-center gap-[6px]" style={{ textDecoration: 'none' }} onClick={() => setMenuOpen(false)}>
        <span className="nav-wm-full">NateSystem</span>
        <span className="nav-logo-dot" />
      </Link>

      <div className="flex items-center gap-1">
      <Link href={l(AUDIT_LINK)} className="nav-mcta" onClick={() => setMenuOpen(false)}>
        <span className="nav-mcta-dot" />
        {t('nav.ctaCall')}
      </Link>

      {/* ——— Mobile hamburger ——— */}
      <button
        className="nav-burger flex flex-col gap-[5px] p-3 cursor-pointer bg-transparent border-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        {[0, 1, 2].map(i => (
          <span key={i} className="block h-[1px] w-6 transition-all duration-300" style={{
            backgroundColor: 'var(--text)',
            ...(i === 0 && menuOpen ? { transform: 'rotate(45deg) translateY(6px)' } : {}),
            ...(i === 1 ? { opacity: menuOpen ? 0 : 1 } : {}),
            ...(i === 2 && menuOpen ? { transform: 'rotate(-45deg) translateY(-6px)' } : {}),
          }} />
        ))}
      </button>
      </div>
      </div>

      {/* ——— Mobile menu ——— */}
      <motion.div
        className="fixed inset-0 z-[90] md:hidden"
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none' }}
        transition={{ duration: 0.3 }}
        style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', background: 'var(--mobile-menu-bg, rgba(14,14,18,0.95))' }}
      >
        <div className="pt-20 px-6 flex flex-col gap-1">
          <span className="font-mono nav-msec-label">{d('Services', 'Services', 'Szolgáltatások')}</span>
          {BUILD_LIST.map((b, i) => (
            <Link key={b.key} href={buildHref(b, lang)} className="nav-msec-item" onClick={() => setMenuOpen(false)}>
              <span className="font-mono nav-msec-num">{String(i + 1).padStart(2, '0')}</span>
              <span>{b.name[lang]}</span>
            </Link>
          ))}
          <MobileLink href={l('/services')} onClick={() => setMenuOpen(false)}>{t('nav.services')}</MobileLink>
          <span className="font-mono nav-msec-label">{d('Secteurs', 'Industries', 'Ágazatok')}</span>
          {SECTOR_LIST.map((s) => (
            <Link
              key={s.slug}
              href={sectorHref(s.slug, lang)}
              className="nav-msec-item"
              onClick={() => {
                setMenuOpen(false)
                announceSector(s.slug)
              }}
            >
              <span className="font-mono nav-msec-num">{String(SECTOR_LIST.indexOf(s) + 1).padStart(2, '0')}</span>
              <span>{s.name[lang]}</span>
            </Link>
          ))}
          <MobileLink href={l('/case-studies')} onClick={() => setMenuOpen(false)}>{t('nav.realisations')}</MobileLink>
          <MobileLink href={guidesHref} onClick={() => setMenuOpen(false)}>{guidesLabel}</MobileLink>
          <MobileLink href={l('/a-propos')} onClick={() => setMenuOpen(false)}>{t('nav.about')}</MobileLink>

          <div className="flex gap-2 mt-4 flex-wrap">
            {(['en', 'fr'] as const).map(l => (
              <button key={l} className="px-4 py-2 rounded-lg text-sm font-medium transition-all" style={{
                background: lang === l ? 'var(--accent-subtle)' : 'transparent',
                color: lang === l ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${lang === l ? 'var(--accent)' : 'var(--border)'}`,
              }} onClick={() => setLang(l)}>
                <span className={`lang-flag lang-flag-${l} mr-2`} style={{ display: 'inline-block' }} /> {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme toggle, duplicates the footer one so mobile users don't have to scroll past the MobileCta */}
          <div className="theme-toggle mt-4" style={{ alignSelf: 'flex-start' }}>
            <button
              className={`theme-toggle-option ${theme === 'light' ? 'active' : ''}`}
              onClick={() => theme !== 'light' && toggleTheme()}
              aria-label="Switch to light mode"
              type="button"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            </button>
            <button
              className={`theme-toggle-option ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => theme !== 'dark' && toggleTheme()}
              aria-label="Switch to dark mode"
              type="button"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </button>
          </div>

          <Link href={l(AUDIT_LINK)} className="btn-primary mt-6 justify-center">
            <span className="btn-primary-dot" />{t('hero.ctaAudit')}
          </Link>
        </div>
      </motion.div>
    </>
  )
}

/* ——— Sub-components ——— */

function MegaItem({
  href,
  icon,
  title,
  desc,
  external,
  badge,
}: {
  href: string
  icon: React.ReactNode
  title: string
  desc: string
  /** Treat as a plain anchor opening in a new tab (e.g. live demo on another subdomain). */
  external?: boolean
  /** Optional pill rendered next to the title, used for NEW marker on live demos. */
  badge?: string
}) {
  const titleNode = (
    <p className="mega-item-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span>{title}</span>
      {badge && (
        <span
          className="font-mono"
          style={{
            fontSize: 9,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            padding: '2px 6px',
            borderRadius: 4,
            background: 'var(--accent-subtle)',
            color: 'var(--accent)',
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          {badge}
        </span>
      )}
    </p>
  )

  const body = (
    <>
      <span className="mega-item-icon">{icon}</span>
      <div>
        {titleNode}
        <p className="mega-item-desc">{desc}</p>
      </div>
    </>
  )

  if (external) {
    return (
      <a href={href} className="mega-item" target="_blank" rel="noopener noreferrer">
        {body}
      </a>
    )
  }

  return (
    <Link href={href} className="mega-item">
      {body}
    </Link>
  )
}

function MegaFeature({
  href,
  img,
  label,
  title,
  cta,
  photo,
}: {
  href: string
  img: string
  label: string
  title: string
  cta: string
  /** Real photo → shown as a cover image instead of a browser mockup. */
  photo?: boolean
}) {
  return (
    <Link href={href} className={`mega-feature${photo ? ' mega-feature-photo' : ''}`}>
      {photo ? (
        <span className="mega-feature-cover" style={{ backgroundImage: `url(${img})` }} aria-hidden="true" />
      ) : (
        <span className="mega-feature-mock">
          <ScreenMock src={img} alt={title} />
        </span>
      )}
      <span className="mega-feature-body">
        <span className="mega-feature-label">{label}</span>
        <span className="mega-feature-title">{title}</span>
        <span className="mega-feature-cta">{cta} &rarr;</span>
      </span>
    </Link>
  )
}

function MobileAccordion({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <>
      <button
        className="py-3 text-sm font-light w-full text-left flex justify-between items-center"
        style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)', background: 'none', border: 'none', borderBottom: '1px solid var(--border)' }}
        onClick={onToggle}
      >
        {label}
        <span style={{ transition: 'transform 0.3s', transform: open ? 'rotate(180deg)' : 'none', color: 'var(--text-muted)' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </span>
      </button>
      {open && <div className="pl-4 flex flex-col">{children}</div>}
    </>
  )
}

function MobileLink({
  href,
  children,
  onClick,
  external,
  badge,
}: {
  href: string
  children: React.ReactNode
  onClick: () => void
  external?: boolean
  badge?: string
}) {
  const sharedStyle: React.CSSProperties = {
    fontFamily: 'var(--font-sans)',
    color: 'var(--text-secondary)',
    borderBottom: '1px solid var(--border)',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  }
  const content = (
    <>
      <span>{children}</span>
      {badge && (
        <span
          className="font-mono"
          style={{
            fontSize: 9,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            padding: '2px 6px',
            borderRadius: 4,
            background: 'var(--accent-subtle)',
            color: 'var(--accent)',
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          {badge}
        </span>
      )}
    </>
  )

  if (external) {
    return (
      <a
        href={href}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
        className="py-3 text-sm font-light"
        style={sharedStyle}
      >
        {content}
      </a>
    )
  }
  return (
    <Link href={href} onClick={onClick} className="py-3 text-sm font-light" style={sharedStyle}>
      {content}
    </Link>
  )
}
