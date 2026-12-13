'use client'

import FadeUp from '@/components/ui/FadeUp'
import Link from '@/components/ui/Link'
import { useLang } from '@/components/providers/LangProvider'

export default function StrategyCall() {
  const { t } = useLang()

  const items = [
    t('strategy.item1'),
    t('strategy.item2'),
    t('strategy.item3'),
    t('strategy.item4'),
  ]

  return (
    <section id="strategy-call" style={{ padding: '120px 24px' }}>
      <div className="mx-auto" style={{ maxWidth: 700 }}>

        <FadeUp className="text-center">
          {/* Top pill */}
          <a
            href="/#rendez-vous"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '8px 20px', borderRadius: 100,
              border: '1px solid var(--border-hover)',
              background: 'var(--bg-card)',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 1.5,
              textTransform: 'uppercase', textDecoration: 'none',
              marginBottom: 24, transition: 'all 0.3s',
            }}
          >
            {t('strategy.label')}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><path d="M12 8l4 4-4 4M8 12h8" />
            </svg>
          </a>

          {/* Title */}
          <h2
            className="section-title"
            style={{ maxWidth: 600, margin: '24px auto 24px' }}
          >
            {t('strategy.title')}{' '}
            <span className="accent">{t('strategy.titleAccent')}</span>
          </h2>

          {/* Founder photo + name */}
          <div className="flex flex-col items-center md:flex-row md:items-center" style={{ justifyContent: 'center', gap: 16, marginBottom: 32 }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'var(--accent-subtle)', border: '2px solid var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-serif)', fontStyle: 'normal',
              fontSize: 22, color: 'var(--accent)',
            }}>
              N
            </div>
            <div className="text-center md:text-left">
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>
                Nathan Goutagny
              </p>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: 1 }}>
                {t('strategy.founder')}
              </p>
            </div>
          </div>

          {/* Subtitle */}
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 300,
            color: 'var(--text-secondary)', lineHeight: 1.7,
            maxWidth: 500, margin: '0 auto 40px',
          }}>
            {t('strategy.sub')}
          </p>
        </FadeUp>

        {/* CTA Card */}
        <FadeUp delay={0.15}>
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 16, padding: '40px 32px', textAlign: 'center',
          }}>
            {/* Email + CTA row */}
            <a
              href="/#rendez-vous"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 12,
                padding: '16px 40px',
                background: 'var(--btn-bg)', color: 'var(--btn-fg)',
                fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600,
                borderRadius: 12, textDecoration: 'none',
                transition: 'all 0.3s', letterSpacing: 0.3,
                boxShadow: '0 4px 16px rgba(var(--accent-rgb),0.25)',
              }}
              className="strategy-cta-hover"
            >
              {t('strategy.cta')}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            {/* What the call includes */}
            <div style={{
              display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24,
              marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)',
            }}>
              {items.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 400 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Bottom reassurance */}
        <FadeUp delay={0.25} className="text-center">
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 300,
            color: 'var(--text-muted)', marginTop: 20, lineHeight: 1.6,
          }}>
            {t('strategy.footer')}
          </p>
        </FadeUp>
      </div>

      <style>{`
        .strategy-cta-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(var(--accent-rgb),0.35);
        }
      `}</style>
    </section>
  )
}
