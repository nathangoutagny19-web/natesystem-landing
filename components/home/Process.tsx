'use client'

import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { motion } from 'framer-motion'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'

export default function Process({ home = false }: { home?: boolean }) {
  const { t, lang } = useLang()
  const d = makeD(lang)

  const steps = [
    { number: '01', title: t('process.step1'), duration: t('process.step1Duration'), desc: t('process.step1Desc'), highlight: t('process.step1Highlight') },
    { number: '02', title: t('process.step2'), duration: t('process.step2Duration'), desc: t('process.step2Desc'), highlight: t('process.step2Highlight') },
    { number: '03', title: t('process.step3'), duration: t('process.step3Duration'), desc: t('process.step3Desc'), highlight: t('process.step3Highlight') },
    { number: '04', title: t('process.step4'), duration: t('process.step4Duration'), desc: t('process.step4Desc'), highlight: t('process.step4Highlight') },
  ]

  return (
    <section id="process" style={{ padding: '120px 24px' }}>
      <div className="mx-auto" style={{ maxWidth: '1100px' }}>
        <FadeUp className="text-center mb-20">
          {home ? (
            <>
              <span className="section-label">{d('Notre méthode', 'Our method', 'Módszerünk')}</span>
              <h2 className="section-title" style={{ maxWidth: '700px', margin: '0 auto 24px' }}>
                {d('Une méthode claire, ', 'A clear method, ', 'Világos módszer, ')}
                <span className="accent">{d('sans surprise.', 'no surprises.', 'meglepetések nélkül.')}</span>
              </h2>
              <p className="font-sans" style={{ fontSize: '15px', fontWeight: 300, color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
                {d('Vous savez toujours où on en est et où on va. Quatre étapes, un livrable concret à chacune. Et ça ne s’arrête pas à la livraison : le système continue d’évoluer avec vous, dans la durée.',
                   'You always know where we are and where we’re headed. Four steps, one concrete deliverable at each. And it doesn’t stop at delivery: the system keeps evolving with you, for the long term.', 'Mindig tudja, hol tartunk és merre megyünk. Négy lépés, mindegyiknél egy kézzelfogható eredménnyel. És nem ér véget az átadással: a rendszer hosszú távon Önnel együtt fejlődik tovább.')}
              </p>
            </>
          ) : (
            <>
              <span className="section-label">{t('process.label')}</span>
              <h2 className="section-title" style={{ maxWidth: '700px', margin: '0 auto 24px' }}>
                {t('process.title')}{' '}
                <span className="accent">{t('process.titleAccent')}</span>
              </h2>
              <p className="font-sans" style={{ fontSize: '15px', fontWeight: 300, color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
                {t('process.sub')}
              </p>
            </>
          )}
        </FadeUp>

        {/* Steps, one connected group with app-style rounded corners + fine shadow */}
        <div
          className="flex flex-col gap-[2px] overflow-hidden"
          style={{
            borderRadius: 12,
            boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -16px rgba(15, 23, 42, 0.12)',
          }}
        >
          {steps.map((step, i) => (
            <FadeUp key={step.number} delay={i * 0.12}>
              <div
                className="process-step-grid cursor-default process-card-hover"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  transition: 'border-color 0.3s, background 0.3s',
                }}
              >
                <span
                  className="font-serif italic"
                  aria-hidden="true"
                  style={{
                    fontSize: '34px',
                    color: 'var(--accent)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 56,
                    height: 56,
                    borderRadius: 12,
                    background: 'var(--accent-subtle)',
                    border: '1px solid rgba(230,57,70,0.18)',
                    flexShrink: 0,
                  }}
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="font-serif italic mb-3" style={{ fontSize: '26px', fontWeight: 400, color: 'var(--text)', lineHeight: 1.2 }}>
                    {step.title}
                  </h3>
                  <p className="font-sans mb-4" style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, fontWeight: 300 }}>
                    {step.desc}
                  </p>
                  <p className="font-mono" style={{ fontSize: '13px', color: 'var(--accent)', letterSpacing: '0.5px' }}>
                    → {step.highlight}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* CTA vers la page méthode détaillée (la Radiographie interactive) */}
        <FadeUp>
          <div className="hww-cta-wrap">
            <Link href={localizedHref('/methode', lang)} className="btn-ghost">
              {d('Voir comment on travaille en détail', 'See how we work in detail', 'Nézze meg részletesen, hogyan dolgozunk')} &rarr;
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
