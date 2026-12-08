'use client'

import { useState } from 'react'
import Link from '@/components/ui/Link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import DeviceMockup from '@/components/ui/DeviceMockup'
import Fondateur from '@/components/home/Fondateur'
import { AuditBand } from '@/components/home/AuditFinal'
import CtaFinal from '@/components/home/CtaFinal'
import { useLang } from '@/components/providers/LangProvider'
import { COMPARE_ROWS, type Niche } from '@/lib/niches'

/**
 * LE GABARIT DES PAGES DE NICHE CACHÉES (08/12/2026). Le contenu vit dans
 * lib/niches.ts. Même charte que les pages piliers (nuit et clair, serif avec
 * l'accent en italique rouge, filets), mais une page plus courte, écrite pour
 * quelqu'un qui arrive depuis un message de prospection :
 *
 *   1 le métier, une phrase directe, trois preuves, l'audit
 *   2 où partent vos heures (quatre problèmes, dans les mots du métier)
 *   3 ce que je construis
 *   4 un cas réel, anonyme
 *   5 le comparatif (logiciel du marché, embauche, NateSystem)
 *   6 le fondateur
 *   7 la FAQ
 *   8 l'audit et l'agenda Calendly, sur la page même (#rendez-vous)
 *
 * Pas de schéma FAQPage ni Service : la page est en noindex.
 */
export default function NicheLanding({ niche }: { niche: Niche }) {
  const { lang: rawLang } = useLang()
  const lang: 'fr' | 'en' = rawLang === 'fr' ? 'fr' : 'en'
  const fr = lang === 'fr'
  const t = (v: { fr: string; en: string }) => v[lang]
  const [open, setOpen] = useState(0)
  const caseHref = fr ? `/fr/realisations/${niche.caseStudy.slug}` : `/work/${niche.caseStudy.slug}`
  const rows = [
    COMPARE_ROWS[0],
    { criterion: { fr: 'Votre métier', en: 'Your trade' }, ...niche.tradeRow },
    ...COMPARE_ROWS.slice(1),
  ]

  return (
    <main>
      <Nav tone="dark" />

      {/* 1, nuit : le métier, la phrase, les preuves */}
      <section className="nl-hero v3-night">
        <div className="nl-hero-inner">
          <FadeUp>
            <div>
              <p className="v3-label">{t(niche.label)}</p>
              <h1 className="font-serif nl-h1">
                {niche.h1[lang][0]}
                <em>{niche.h1[lang][1]}</em>
              </h1>
              <p className="font-sans nl-sub">{t(niche.sub)}</p>
              <ul className="nl-proofs">
                {niche.proofs.map((p) => (
                  <li key={p.en} className="font-sans">
                    <span className="nl-diamond" aria-hidden="true" />
                    {t(p)}
                  </li>
                ))}
              </ul>
              <div className="nl-ctas">
                <a href="#rendez-vous" className="v3-pill">
                  {fr ? 'Recevoir votre audit gratuit' : 'Get your free audit'} <span aria-hidden="true">→</span>
                </a>
                <a href="#exemple" className="v3-link nl-link">
                  {fr ? 'Voir un cas réel' : 'See a real case'}
                </a>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className={niche.mock.kind === 'phone' ? 'nl-phone' : undefined}>
              <DeviceMockup
                kind={niche.mock.kind}
                src={t(niche.mock.src)}
                alt={t(niche.mock.alt)}
                caption={fr ? 'Démo · données fictives' : 'Demo · sample data'}
                host={niche.mock.host}
                ratio={niche.mock.ratio}
                priority
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 2, où partent vos heures */}
      <section className="lx-section nl-tight">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{fr ? 'Aujourd’hui' : 'Today'}</span>
            <h2 className="lx-title">
              {niche.painsTitle[lang][0]}
              <span className="accent">{niche.painsTitle[lang][1]}</span>
            </h2>
          </FadeUp>
          <div className="nl-pains">
            {niche.pains.map((p, i) => (
              <FadeUp key={p.title.en} delay={0.05 * i}>
                <div className="nl-pain">
                  <span className="font-serif nl-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif nl-pain-title">{t(p.title)}</h3>
                  <p className="font-sans nl-pain-text">{t(p.text)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 3, nuit : ce que je construis */}
      <section className="lx-section v3-night nl-tight">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{fr ? 'Ce que je construis' : 'What I build'}</span>
            <h2 className="lx-title">
              {niche.buildsTitle[lang][0]}
              <span className="accent">{niche.buildsTitle[lang][1]}</span>
            </h2>
          </FadeUp>
          <ol className="nl-builds">
            {niche.builds.map((b, i) => (
              <FadeUp key={b.title.en} delay={0.04 * (i % 2)}>
                <li className="nl-build">
                  <span className="font-serif nl-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-serif nl-build-title">{t(b.title)}</h3>
                    <p className="font-sans nl-build-text">{t(b.text)}</p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* 4, un cas réel */}
      <section id="exemple" className="lx-section nl-tight" style={{ scrollMarginTop: 80 }}>
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{fr ? 'Déjà en production' : 'Already running'}</span>
          </FadeUp>
          <div className="nl-case">
            <FadeUp>
              <div>
                <p className="font-mono nl-case-tag">{t(niche.caseStudy.tag)}</p>
                <h2 className="font-serif nl-case-title">{t(niche.caseStudy.title)}</h2>
                <p className="font-sans nl-case-story">{t(niche.caseStudy.story)}</p>
                <Link href={caseHref} className="v3-link nl-case-link">
                  {fr ? 'Lire le cas en entier' : 'Read the full case'} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <dl className="nl-facts">
                {niche.caseStudy.facts.map((f) => (
                  <div key={f.label.en} className="nl-fact">
                    <dt className="font-mono">{t(f.label)}</dt>
                    <dd className="font-serif">{t(f.value)}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>
          </div>
          <p className="font-sans nl-privacy">
            {fr
              ? 'Le client n’est pas nommé et ses écrans ne sont pas montrés : ses données restent les siennes.'
              : 'The client is not named and their screens are not shown: their data stays theirs.'}
          </p>
        </div>
      </section>

      {/* 5, nuit : le comparatif */}
      <section className="lx-section v3-night nl-tight">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{fr ? 'Le vrai choix' : 'The real choice'}</span>
            <h2 className="lx-title">
              {fr ? 'Trois façons ' : 'Three ways '}
              <span className="accent">{fr ? 'd’avoir votre outil.' : 'to get your tool.'}</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.06}>
            <div className="nl-table" role="table" aria-label={fr ? 'Comparaison' : 'Comparison'}>
              <div className="nl-row nl-row-head" role="row">
                <span role="columnheader" />
                <span role="columnheader" className="font-sans">{t(niche.marketLabel)}</span>
                <span role="columnheader" className="font-sans">{fr ? 'Embaucher un développeur' : 'Hiring a developer'}</span>
                <span role="columnheader" className="font-sans nl-us">NateSystem</span>
              </div>
              {rows.map((r) => (
                <div key={r.criterion.en} className="nl-row" role="row">
                  <span role="rowheader" className="font-serif nl-crit">{t(r.criterion)}</span>
                  <span role="cell" className="font-sans" data-col={t(niche.marketLabel)}>{t(r.market)}</span>
                  <span role="cell" className="font-sans" data-col={fr ? 'Embaucher' : 'Hiring'}>{t(r.hire)}</span>
                  <span role="cell" className="font-sans nl-us" data-col="NateSystem">{t(r.us)}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 6, le fondateur */}
      <div className="nl-founder">
        <Fondateur />
      </div>

      {/* 7, nuit : la FAQ */}
      <section className="lx-section v3-night nl-tight">
        <div className="nl-faq-wrap">
          <FadeUp>
            <span className="v3-label" style={{ textAlign: 'center' }}>FAQ</span>
            <h2 className="lx-title" style={{ margin: '18px auto 0', textAlign: 'center', maxWidth: 'none' }}>
              {fr ? 'Ce qu’on me demande ' : 'What people ask me '}
              <span className="accent">{fr ? 'avant de commencer.' : 'before we start.'}</span>
            </h2>
          </FadeUp>
          <ol className="nl-faq">
            {niche.faq.map((f, i) => {
              const isOpen = i === open
              return (
                <li key={f.q.en} className={`nl-faq-item${isOpen ? ' nl-faq-open' : ''}`}>
                  <button type="button" className="nl-faq-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="font-serif nl-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-sans nl-faq-q">{t(f.q)}</span>
                    <span className="nl-plus" aria-hidden="true" />
                  </button>
                  <div className="nl-faq-a" hidden={!isOpen}>
                    <p className="font-sans">{t(f.a)}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* 8, l'audit et l'agenda, sur la page même */}
      <AuditBand />
      <CtaFinal />
      <Footer />
      <MobileCta href="#rendez-vous" />

      <style jsx>{`
        .nl-hero { position: relative; overflow: hidden; padding: clamp(128px, 14vw, 172px) 24px clamp(72px, 9vw, 112px); }
        .nl-hero-inner {
          max-width: 1240px; margin: 0 auto;
          display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: clamp(40px, 6vw, 88px); align-items: center;
        }
        .nl-h1 { margin: 24px 0 0; font-weight: 400; color: #f0f0f2; font-size: clamp(38px, 4.6vw, 66px); line-height: 1.03; letter-spacing: -0.015em; }
        .nl-h1 em { font-style: italic; color: var(--accent); }
        .nl-sub { margin: 26px 0 0; max-width: 580px; font-size: clamp(16px, 1.45vw, 18px); font-weight: 300; line-height: 1.7; color: rgba(240, 240, 242, 0.74); }
        .nl-proofs { list-style: none; margin: 26px 0 0; padding: 0; display: grid; gap: 12px; }
        .nl-proofs li { display: flex; align-items: baseline; gap: 14px; font-size: 16px; line-height: 1.5; color: #f0f0f2; }
        .nl-diamond { flex: none; width: 7px; height: 7px; background: var(--accent); transform: translateY(-2px) rotate(45deg); }
        .nl-ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 28px; margin-top: 36px; }
        .nl-ctas :global(.nl-link) { color: #f0f0f2; }
        .nl-phone { max-width: 300px; margin: 0 auto; }

        .nl-tight { padding-top: clamp(80px, 10vw, 128px); padding-bottom: clamp(80px, 10vw, 128px); }
        .nl-num { font-style: italic; font-size: 17px; color: var(--accent); }

        .nl-pains {
          margin-top: clamp(44px, 5vw, 64px); display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid var(--border);
        }
        .nl-pain { padding: 26px 24px 28px 0; border-right: 1px solid var(--border); height: 100%; }
        .nl-pains > :global(*:not(:first-child)) .nl-pain { padding-left: 24px; }
        .nl-pains > :global(*:last-child) .nl-pain { border-right: 0; }
        .nl-pain-title { margin: 14px 0 0; font-size: clamp(20px, 1.7vw, 24px); font-weight: 400; line-height: 1.2; color: var(--text); }
        .nl-pain-text { margin: 10px 0 0; font-size: 15px; font-weight: 300; line-height: 1.65; color: var(--text-secondary); }

        .nl-builds {
          list-style: none; margin: clamp(44px, 5vw, 64px) 0 0; padding: 0;
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 64px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }
        .nl-build { display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 22px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1); height: 100%; }
        .nl-build-title { margin: 0; font-size: clamp(19px, 1.7vw, 23px); font-weight: 400; line-height: 1.2; color: #f0f0f2; }
        .nl-build-text { margin: 8px 0 0; font-size: 15px; font-weight: 300; line-height: 1.65; color: rgba(240, 240, 242, 0.66); }

        .nl-case {
          margin-top: 22px; display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr); gap: clamp(32px, 5vw, 72px);
          align-items: start; padding-top: clamp(28px, 3vw, 36px); border-top: 1px solid var(--border);
        }
        .nl-case-tag { margin: 0; font-size: 11.5px; letter-spacing: 1.6px; text-transform: uppercase; color: var(--text-secondary); }
        .nl-case-title { margin: 14px 0 0; font-size: clamp(26px, 2.8vw, 38px); font-weight: 400; line-height: 1.15; color: var(--text); }
        .nl-case-story { margin: 18px 0 0; max-width: 640px; font-size: 16px; font-weight: 300; line-height: 1.75; color: var(--text-secondary); }
        .nl-case :global(.nl-case-link) { display: inline-block; margin-top: 22px; }
        .nl-facts { margin: 0; display: grid; gap: 0; border-top: 1px solid var(--border); }
        .nl-fact { padding: 18px 0; border-bottom: 1px solid var(--border); }
        .nl-fact dt { font-size: 11px; letter-spacing: 1.6px; text-transform: uppercase; color: var(--text-secondary); }
        .nl-fact dd { margin: 6px 0 0; font-size: clamp(19px, 1.6vw, 22px); line-height: 1.25; color: var(--text); }
        .nl-privacy { margin: 26px 0 0; font-size: 13px; font-weight: 300; color: var(--text-secondary); }

        .nl-table { margin-top: clamp(40px, 5vw, 56px); border-top: 1px solid rgba(255, 255, 255, 0.12); }
        .nl-row {
          display: grid; grid-template-columns: minmax(0, 0.8fr) repeat(3, minmax(0, 1fr)); gap: 20px;
          padding: 18px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1); align-items: baseline;
        }
        .nl-row > span { font-size: 15px; font-weight: 300; line-height: 1.55; color: rgba(240, 240, 242, 0.6); }
        .nl-row-head > span { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: rgba(240, 240, 242, 0.45); }
        .nl-row > .nl-us { color: #f0f0f2; }
        .nl-row-head > .nl-us { color: var(--accent); }
        .nl-row > .nl-crit { font-size: clamp(17px, 1.5vw, 20px); color: #f0f0f2; font-weight: 400; }

        .nl-founder { padding: clamp(80px, 10vw, 128px) 0; }

        .nl-faq-wrap { max-width: 860px; margin: 0 auto; }
        .nl-faq { list-style: none; margin: clamp(44px, 5vw, 64px) 0 0; padding: 0; border-top: 1px solid rgba(255, 255, 255, 0.1); }
        .nl-faq-item { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .nl-faq-head {
          width: 100%; display: grid; grid-template-columns: 44px minmax(0, 1fr) 18px; align-items: baseline;
          padding: 22px 0; background: none; border: 0; cursor: pointer; text-align: left; color: inherit;
        }
        .nl-faq-head .nl-num { color: rgba(240, 240, 242, 0.42); }
        .nl-faq-open .nl-num, .nl-faq-head:hover .nl-num { color: var(--accent); }
        .nl-faq-q { font-size: clamp(16px, 1.5vw, 18px); line-height: 1.45; color: #f0f0f2; padding-right: 16px; }
        .nl-plus { position: relative; align-self: center; width: 14px; height: 14px; }
        .nl-plus::before, .nl-plus::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1.3px; margin-top: -0.65px; background: rgba(240, 240, 242, 0.6); transition: transform 0.35s ease; }
        .nl-plus::after { transform: rotate(90deg); }
        .nl-faq-open .nl-plus::after { transform: rotate(0deg); }
        .nl-faq-a { padding: 0 34px 24px 44px; }
        .nl-faq-a p { margin: 0; font-size: 15px; font-weight: 300; line-height: 1.75; color: rgba(240, 240, 242, 0.66); }

        @media (max-width: 980px) {
          .nl-pains { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .nl-pains > :global(*) .nl-pain,
          .nl-pains > :global(*:not(:first-child)) .nl-pain { padding: 24px 20px 24px 0; border-right: 0; border-bottom: 1px solid var(--border); }
          .nl-pains > :global(*:nth-child(even)) .nl-pain { padding-left: 20px; border-left: 1px solid var(--border); }
        }
        @media (max-width: 900px) {
          .nl-hero-inner { grid-template-columns: 1fr; }
          .nl-builds { grid-template-columns: 1fr; }
          .nl-case { grid-template-columns: 1fr; }
          .nl-row-head { display: none; }
          .nl-row { grid-template-columns: 1fr; gap: 6px; padding: 20px 0; }
          .nl-row > span[data-col]::before { content: attr(data-col) ' · '; font-size: 11px; letter-spacing: 1.4px; text-transform: uppercase; color: rgba(240, 240, 242, 0.42); }
          .nl-row > .nl-us[data-col]::before { color: var(--accent); }
        }
        @media (max-width: 560px) {
          .nl-pains { grid-template-columns: 1fr; }
          .nl-pains > :global(*:nth-child(even)) .nl-pain { padding-left: 0; border-left: 0; }
        }
      `}</style>
    </main>
  )
}
