'use client'

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLang } from '@/components/providers/LangProvider'
import Link from '@/components/ui/Link'
import { Sparkles } from 'lucide-react'

/* Bouton principal : l'audit gratuit, sans appel (Nathan, 8 novembre 2026).
   Jamais « prototype » : règle de la prospection. */
import { AUDIT_LINK } from '@/lib/constants'
import { localizedHref } from '@/lib/routes'
import VslPlayer from '@/components/ui/VslPlayer'

const ease = [0.22, 1, 0.36, 1] as const

/** Cycles through benefit words: each fades/slides in, holds, then out.
    Mount-gated: renders a plain static first word for SSR + first client
    paint (so there's never a hydration text mismatch), then upgrades to the
    animated version once mounted. */
function RotatingWord({ words }: { words: string[] }) {
  const [mounted, setMounted] = useState(false)
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => setMounted(true), [])

  // The word ALWAYS rotates, it's content, not decoration. Reduced-motion only
  // softens the transition (a quick cut instead of a slide), it never freezes it.
  useEffect(() => {
    if (!mounted || words.length <= 1) return
    const id = setInterval(() => setI((p) => (p + 1) % words.length), 2200)
    return () => clearInterval(id)
  }, [mounted, words.length])

  /* ⚠︎ LA LARGEUR SUIT LE MOT COURANT, ELLE NE RESERVE PLUS LE PLUS LONG.
     Tant que le mot tournait en FIN de phrase, reserver la largeur du mot le
     plus long ne se voyait pas. Depuis le 4 octobre 2026 il tourne AU MILIEU,
     « Votre [X] est unique », et cette reserve ouvrait un trou de plusieurs
     dizaines de pixels apres les mots courts : « Votre process      est
     unique. » Le gabarit porte donc le mot courant, et c'est motion.span
     layout qui absorbe le changement de largeur. */

  // SSR / first paint: a stable, always-visible first word (avoids hydration mismatch).
  if (!mounted || words.length <= 1) {
    return <span className="accent" style={{ color: 'var(--accent)' }}>{words[0]}</span>
  }

  // Reduced motion → no slide, just a fast opacity cut. Full motion → fade + slide.
  const dur = reduce ? 0.15 : 0.45
  const offset = reduce ? 0 : '0.35em'

  return (
    <motion.span
      layout={!reduce}
      transition={{ duration: dur, ease }}
      style={{ position: 'relative', display: 'inline-block', verticalAlign: 'bottom' }}
    >
      {/* gabarit invisible : il porte le mot COURANT, pas le plus long */}
      <span aria-hidden className="accent" style={{ visibility: 'hidden', color: 'var(--accent)' }}>{words[i]}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          className="accent"
          style={{ color: 'var(--accent)', position: 'absolute', left: 0, bottom: 0, whiteSpace: 'nowrap' }}
          initial={{ opacity: 0, y: offset }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : '-0.35em' }}
          transition={{ duration: dur, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  )
}

/** `label` remplace le surtitre, sans toucher au reste : les pages Monténégro
    y disent « Based in Tivat » (8 novembre 2026). */
/* `titleAs` : sur les pages locales, le slogan garde son apparence mais n'est
   plus le H1. Le H1 de la page doit dire Tivat, Kotor ou l'Adriatique, sinon
   Google lit le même titre principal sur toutes les pages (19/11/2026). */
export default function Hero({ label, titleAs = 'h1' }: { label?: string; titleAs?: 'h1' | 'p' } = {}) {
  const TitleTag = titleAs
  const { lang, t } = useLang()
  const words = t('hero.titleWords').split('|').map((w) => w.trim()).filter(Boolean)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center hero-section" style={{ padding: '140px 24px 80px' }}>
      {/* Label */}
      <div className="mb-8 ns-in"
        style={{ animationDelay: '0.1s', animationDuration: '0.6s', ...({ '--ns-y': '20px' } as React.CSSProperties) }}
      >
        <span className="section-label hero-eyebrow">{label ?? t('hero.label')}</span>
      </div>

      {/* Title, NateSystem signature: serif italic, scaled up for the new outcome-first H1 */}
      <TitleTag
        className="font-serif font-normal hero-title ns-in"
        style={{ animationDelay: '0.2s', animationDuration: '0.8s', ...({ '--ns-y': '30px' } as React.CSSProperties), fontSize: 'clamp(38px, 5.2vw, 64px)', lineHeight: 1.08, marginBottom: '28px', maxWidth: '820px', color: 'var(--text)' }}
      >
        {t('hero.titlePrefix')}{' '}
        {/* Un seul mot : la headline est fixe, rien ne tourne. */}
        {words.length > 1 ? <RotatingWord words={words} /> : <span>{words[0]}</span>}{' '}
        {t('hero.titleSuffix')}
      </TitleTag>

      {/* Badge de preuve, entre le titre et la vidéo (Nathan, 8 novembre 2026). */}
      <div
        className="inline-flex items-center gap-2 hero-badge ns-in"
        style={{ animationDelay: '0.36s', animationDuration: '0.7s', ...({ '--ns-y': '12px' } as React.CSSProperties),
          marginBottom: '28px',
          padding: '7px 14px',
          borderRadius: '999px',
          background: 'var(--accent-subtle)',
          border: '1px solid rgba(var(--accent-rgb),0.18)',
        }}
      >
        <Sparkles size={13} strokeWidth={2} style={{ color: 'var(--accent)', flexShrink: 0 }} />
        <span className="font-sans" style={{ fontSize: '13px', fontWeight: 400, color: 'var(--text-secondary)' }}>
          {t('hero.aiNote')}
        </span>
      </div>

      {/* VSL sous le titre et le badge (Nathan, 8 novembre 2026) : titre →
          badge → vidéo → boutons → paragraphe. */}
      <div
        className="w-full flex justify-center ns-in"
        style={{ animationDelay: '0.52s', animationDuration: '0.8s', ...({ '--ns-y': '30px' } as React.CSSProperties), marginBottom: '36px' }}
      >
        {/* Sous-titres incrustés dans la vidéo : pas de piste VTT, elle
            doublerait le texte à l'écran. */}
        <VslPlayer
          src="/vsl-hospitality.mp4"
          poster="/vsl-hospitality-poster.jpg"
          priority
          label={t('hero.vslLabel')}
          duration="51 s"
          title={t('hero.vslTitle')}
        />
      </div>

      {/* Un seul bouton : l'audit gratuit. Plus jamais « Réserver un appel »
          (Nathan, 9 novembre 2026). */}
      <div
        className="flex flex-wrap items-center justify-center gap-3 hero-ctas ns-in"
        style={{ animationDelay: '0.44s', animationDuration: '0.8s', ...({ '--ns-y': '20px' } as React.CSSProperties), marginBottom: '28px' }}
      >
        <Link href={localizedHref(AUDIT_LINK, lang)} className="btn-primary" style={{ fontSize: '14px' }}>
          <span className="btn-primary-dot" />
          {t('hero.ctaAudit')} →
        </Link>
      </div>

      {/* Sous-titre : sous le titre depuis le 4 novembre 2026 (avant, sous la vidéo). */}
      <p
        className="font-sans ns-in"
        style={{ animationDelay: '0.28s', animationDuration: '0.8s', ...({ '--ns-y': '20px' } as React.CSSProperties), fontSize: 'clamp(15px, 3vw, 18px)', fontWeight: 300, color: 'var(--text-secondary)', maxWidth: '720px', lineHeight: 1.6, marginBottom: '0' }}
      >
        {t('hero.sub')}
      </p>


      {/* Scroll hint, trust bar moved to dedicated <ClientsBar /> below the hero */}
      <div
        className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-4 ns-in"
        style={{ animationDelay: '1.2s', animationDuration: '0.8s', ...({ '--ns-y': '0px' } as React.CSSProperties) }}
      >
        <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, var(--text-muted), transparent)', animation: 'scrollPulse 2s ease infinite' }} />
      </div>

      <style jsx>{`
        .hero-eyebrow {
          letter-spacing: 4px;
        }
        @media (max-width: 540px) {
          .hero-section {
            padding: 110px 18px 64px !important;
            min-height: auto;
          }
          .hero-eyebrow {
            letter-spacing: 2px;
            font-size: 10px;
          }
        }
      `}</style>
    </section>
  )
}
