'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import Link from '@/components/ui/Link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import ClientsBar from '@/components/home/ClientsBar'
import DeviceMockup from '@/components/ui/DeviceMockup'
import { IsoBranding, IsoSoftware, IsoAI, IsoPlatforms, IsoApps, IsoWebsite } from '@/components/home/iso'
import WorldMap from '@/components/about/WorldMap'
import AuditFinal from '@/components/home/AuditFinal'
import { useLang } from '@/components/providers/LangProvider'
import { absoluteUrl, localizedHref } from '@/lib/routes'
import { makeD } from '@/lib/lang'
import type { Lang } from '@/lib/i18n'
import { AUDIT_LINK, SITE_URL } from '@/lib/constants'
import type { Pillar } from '@/lib/pillars'
import { GUIDES } from '@/lib/guides'
import { updatedLabel } from '@/lib/dates'

/* La démo jouable n'est chargée que par la page qui l'affiche (rendue côté serveur quand même). */
const LivePhoneDemo = dynamic(() => import('@/components/demo/LivePhoneDemo'))
/* La démo Vela Residences (04/12/2026) : une appli à part, servie sous /demo/vela/, jouable dans un cadre. */
const VelaEmbed = dynamic(() => import('@/components/demo/VelaEmbed'))

/**
 * LE GABARIT DES PAGES PILIERS PAR MÉTIER (stratégie SEO du 19 novembre 2026).
 * Même système visuel que l'accueil refait le 14/11 : sections nuit et claires,
 * serif droite avec l'accent en italique rouge, filets, numéros en serif
 * italique. Le contenu vit dans lib/pillars.ts, en français et en anglais.
 *
 * Données structurées : Service, FAQPage (mot pour mot ce qui est affiché) et
 * BreadcrumbList.
 */
/* Le hongrois n'a pas de captures de la démo (elle existe en français et en
   anglais) : à la place d'un écran en anglais, le dessin du métier, celui des
   cartes Services, qui parle hongrois (16/12/2026, « tout en hongrois quand
   on est en hongrois »). */
function HeroIso({ k, lang }: { k: string; lang: Lang }) {
  if (k === 'charter' || k === 'conciergerie') return <IsoAI lang={lang} />
  if (k === 'proprietes') return <IsoApps lang={lang} />
  if (k === 'platforms') return <IsoPlatforms lang={lang} />
  if (k === 'websites') return <IsoWebsite lang={lang} />
  return <IsoSoftware lang={lang} />
}

export default function SectorPillar({ pillar }: { pillar: Pillar }) {
  const { lang } = useLang()
  const t = (v: Record<Lang, string>) => v[lang]
  const d = makeD(lang)
  const fr = lang === 'fr'
  const mockSrc = pillar.mock ? pillar.mock.src[lang] : undefined
  const [open, setOpen] = useState(0)
  const url = `${SITE_URL}${pillar.path[lang]}/`

  const jsonLd = [
    {
      /* La page elle-même : sa réponse directe et sa date de mise à jour (05/12/2026). */
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: t(pillar.meta.title),
      description: t(pillar.answer),
      inLanguage: lang,
      dateModified: pillar.updated,
      about: { '@id': `${url}#service` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: t(pillar.meta.title).replace(' | NateSystem', ''),
      serviceType: t(pillar.serviceType),
      description: t(pillar.meta.description),
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['FR', 'CH', 'HU', 'ME', 'ES', 'US', 'AE'],
      inLanguage: lang,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: pillar.faq.map((f) => ({ '@type': 'Question', name: t(f.q), acceptedAnswer: { '@type': 'Answer', text: t(f.a) } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: d('Accueil', 'Home', 'Főoldal'), item: absoluteUrl('/', lang) },
        { '@type': 'ListItem', position: 2, name: t(pillar.serviceType), item: url },
      ],
    },
  ]

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav tone="dark" />

      {/* 1, nuit : le titre et le dessin du métier */}
      <section className="sp-hero v3-night ns-grad">
        <div className={`sp-hero-inner${pillar.scene3d ? ' sp-hero-solo' : ''}`}>
          <FadeUp>
            <div>
              <p className="v3-label">{t(pillar.label)}</p>
              <h1 className="font-serif sp-h1">
                {pillar.h1[lang][0]}
                <em>{pillar.h1[lang][1]}</em>
              </h1>
              <p className="font-sans sp-sub">{t(pillar.sub)}</p>
              <div className="sp-ctas">
                <Link href={localizedHref(AUDIT_LINK, lang)} className="v3-pill">
                  {d('Recevoir votre audit gratuit', 'Get your free audit', 'Kérje ingyenes auditját')} <span aria-hidden="true">→</span>
                </Link>
                {/* Depuis le 13/12/2026, la page Tivat existe en français. Pas de
                    page Tivat en hongrois : le lien n'y apparaît pas. */}
                {lang !== 'hu' && (
                  <Link href={fr ? '/fr/agence-site-web-tivat' : '/montenegro/tivat'} className="v3-link sp-link">
                    {fr ? 'Notre agence à Tivat' : 'Our base in Tivat'}
                  </Link>
                )}
              </div>
            </div>
          </FadeUp>
          {!pillar.scene3d && (
          <FadeUp delay={0.1}>
            {pillar.mock?.live ? (
              /* La démo jouable (02/12/2026) : une vraie petite appli, rendue côté serveur. */
              <LivePhoneDemo lang={lang} caption={t(pillar.mock.caption)} />
            ) : pillar.iso === 'branding' ? (
              /* Page Branding : l'illustration isométrique de la carte Services (13/12/2026). */
              <div className="sp-iso" aria-hidden="true"><IsoBranding lang={lang} /></div>
            ) : pillar.mock && !mockSrc ? (
              <div className="sp-iso" aria-hidden="true"><HeroIso k={pillar.key} lang={lang} /></div>
            ) : pillar.mock && mockSrc ? (
              /* Pages « Services » : le travail montré en maquette (01/12/2026). */
              <DeviceMockup
                kind={pillar.mock.kind}
                src={mockSrc}
                alt={t(pillar.mock.alt)}
                caption={t(pillar.mock.caption)}
                host={pillar.mock.host}
                ratio={pillar.mock.ratio}
                priority
              />
            ) : (
              /* Sans maquette : le dégradé de la charte, plus de dessin au trait (13/12/2026). */
              <div className="sp-card" aria-hidden="true" />
            )}
          </FadeUp>
          )}
        </div>
        {pillar.scene3d && (
          <div className="sp-3d">
            <VelaEmbed lang={lang} caption={t(pillar.scene3d.caption)} />
          </div>
        )}
        {/* La réponse directe : qui, quoi, où, pour qui (05/12/2026). C'est le
            passage que reprennent Google et les moteurs de réponse. */}
        <div className="sp-brief">
          <p className="v3-label">{d('En bref', 'In short', 'Röviden')}</p>
          <p className="font-sans sp-answer">{t(pillar.answer)}</p>
          <p className="font-mono sp-updated">
            <time dateTime={pillar.updated}>{updatedLabel(pillar.updated, lang)}</time>
          </p>
        </div>
      </section>

      <ClientsBar />

      {/* 2, pour qui */}
      <section className="lx-section">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{d('Pour qui', 'Who it’s for', 'Kinek szól')}</span>
            <h2 className="lx-title">
              {pillar.whoTitle[lang][0]}
              <span className="accent">{pillar.whoTitle[lang][1]}</span>
            </h2>
          </FadeUp>
          <div className="sp-who">
            {pillar.forWho.map((w, i) => (
              <FadeUp key={w.title.en} delay={0.05 * i}>
                <div className="sp-who-item">
                  <span className="font-serif sp-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif sp-who-title">{t(w.title)}</h3>
                  <p className="font-sans sp-who-text">{t(w.text)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 3, nuit : le problème */}
      <section className="lx-section v3-night">
        <div className="lx-narrow">
          <FadeUp>
            <span className="v3-label">{d('Aujourd’hui', 'Today', 'Ma')}</span>
            <p className="font-serif sp-pain">{t(pillar.pain)}</p>
          </FadeUp>
        </div>
      </section>

      {/* 4, ce qu'on construit */}
      <section className="lx-section">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{d('Ce que nous construisons', 'What we build', 'Amit építünk')}</span>
            <h2 className="lx-title">
              {pillar.buildsTitle[lang][0]}
              <span className="accent">{pillar.buildsTitle[lang][1]}</span>
            </h2>
          </FadeUp>
          <ol className="sp-builds">
            {pillar.builds.map((b, i) => (
              <FadeUp key={b.title.en} delay={0.04 * (i % 2)}>
                <li className="sp-build">
                  <span className="font-serif sp-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-serif sp-build-title">{t(b.title)}</h3>
                    <p className="font-sans sp-build-text">{t(b.text)}</p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </section>

      {/* 5, nuit : sur mesure ou logiciel du marché */}
      <section className="lx-section v3-night">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{d('Le vrai choix', 'The real choice', 'A valódi döntés')}</span>
            <h2 className="lx-title">
              {pillar.compare.title ? pillar.compare.title[lang][0] : d('Sur mesure ou ', 'Custom or ', 'Egyedi vagy ')}
              <span className="accent">{pillar.compare.title ? pillar.compare.title[lang][1] : d('logiciel du marché ?', 'off-the-shelf?', 'dobozos szoftver?')}</span>
            </h2>
            <p className="lx-lead">{t(pillar.compare.intro)}</p>
          </FadeUp>
          <FadeUp delay={0.06}>
            <div className="sp-table" role="table" aria-label={d('Comparaison', 'Comparison', 'Összehasonlítás')}>
              <div className="sp-row sp-row-head" role="row">
                <span role="columnheader" />
                <span role="columnheader" className="font-sans">{pillar.compare.marketLabel ? t(pillar.compare.marketLabel) : d('Logiciel du marché', 'Off-the-shelf', 'Dobozos szoftver')}</span>
                <span role="columnheader" className="font-sans sp-col-us">{d('Sur mesure, avec NateSystem', 'Custom, with NateSystem', 'Egyedi, a NateSystemmel')}</span>
              </div>
              {pillar.compare.rows.map((r) => (
                <div key={r.criterion.en} className="sp-row" role="row">
                  <span role="rowheader" className="font-serif sp-crit">{t(r.criterion)}</span>
                  <span role="cell" className="font-sans">{t(r.market)}</span>
                  <span role="cell" className="font-sans sp-col-us">{t(r.custom)}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 6, depuis Tivat : la carte */}
      <section className="lx-section">
        <div className="lx-wrap">
          <FadeUp>
            <span className="v3-label">{d('Où nous sommes', 'Where we are', 'Hol vagyunk')}</span>
            <h2 className="lx-title">
              {d('Depuis Tivat, ', 'From Tivat, ', 'Tivatból, ')}
              <span className="accent">{d('sur place quand il le faut.', 'on site when it matters.', 'személyesen, amikor számít.')}</span>
            </h2>
            <p className="lx-lead">
              {d(
                'Basés à Tivat, sur la baie de Kotor. On vous rencontre sur place autour de Porto Montenegro et de Kotor, et on travaille à distance avec nos clients en France, en Suisse, en Espagne, en Hongrie, aux États-Unis et aux Émirats.',
                'Based in Tivat, on the Bay of Kotor. We meet you in person around Porto Montenegro and Kotor, and work remotely with clients in France, Switzerland, Spain, Hungary, the United States and the UAE.',
                'Tivatban dolgozunk, a Kotori-öbölben. Porto Montenegro és Kotor környékén személyesen is találkozunk, ügyfeleinkkel pedig Franciaországban, Svájcban, Spanyolországban, Magyarországon, az Egyesült Államokban és az Egyesült Arab Emírségekben távolról dolgozunk.',
              )}
            </p>
          </FadeUp>
          <WorldMap />
        </div>
      </section>

      {/* Les pages sœurs puis les guides du métier, dans la langue de la page
          (maillage interne). Les pages sœurs depuis le 13/12/2026 : gestion de
          yachts ↔ charter. */}
      {(pillar.related?.length || GUIDES.some((g) => g.lang === lang && g.pillar.href === pillar.path[lang])) && (
        <section className="lx-section" style={{ paddingTop: 0 }}>
          <div className="lx-wrap">
            <span className="v3-label">{pillar.related?.length ? d('À voir aussi', 'See also', 'Lásd még') : d('Guides', 'Guides', 'Útmutatók')}</span>
            <ul className="sp-guides">
              {pillar.related?.map((r) => (
                <li key={r.href[lang]}>
                  <Link href={r.href[lang]} className="sp-guide">
                    <span className="font-serif sp-guide-title">{t(r.title)}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
              {GUIDES.filter((g) => g.lang === lang && g.pillar.href === pillar.path[lang]).map((g) => (
                <li key={g.path}>
                  <Link href={g.path} className="sp-guide">
                    <span className="font-serif sp-guide-title">{g.h1.join('')}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 7, nuit : la FAQ */}
      <section className="lx-section v3-night">
        <div className="sp-faq-wrap">
          <FadeUp>
            <span className="v3-label" style={{ textAlign: 'center' }}>{d('FAQ', 'FAQ', 'GYIK')}</span>
            <h2 className="lx-title" style={{ margin: '18px auto 0', textAlign: 'center', maxWidth: 'none' }}>
              {d('Ce qu’on nous demande ', 'What people ask us ', 'Amit kérdezni szoktak ')}
              <span className="accent">{d('avant de commencer.', 'before we start.', 'mielőtt elkezdjük.')}</span>
            </h2>
          </FadeUp>
          <ol className="sp-faq">
            {pillar.faq.map((f, i) => {
              const isOpen = i === open
              return (
                <li key={f.q.en} className={`sp-faq-item${isOpen ? ' sp-faq-open' : ''}`}>
                  <button type="button" className="sp-faq-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="font-serif sp-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-sans sp-faq-q">{t(f.q)}</span>
                    <span className="sp-plus" aria-hidden="true" />
                  </button>
                  <div className="sp-faq-a" hidden={!isOpen}>
                    <p className="font-sans">{t(f.a)}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <AuditFinal />
      <Footer />
      <MobileCta />

      <style jsx>{`
        .sp-hero { position: relative; overflow: hidden; padding: clamp(140px, 16vw, 190px) 24px clamp(80px, 10vw, 120px); }
        .sp-hero-inner {
          max-width: 1240px; margin: 0 auto;
          display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: clamp(40px, 6vw, 88px); align-items: center;
        }
        .sp-hero-solo { grid-template-columns: minmax(0, 1fr); }
        .sp-hero-solo .sp-h1 { max-width: 980px; }
        .sp-brief {
          position: relative; z-index: 1; max-width: 1240px; margin: clamp(56px, 7vw, 88px) auto 0;
          padding-top: clamp(28px, 3vw, 36px); border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: grid; grid-template-columns: minmax(120px, 0.22fr) minmax(0, 1fr); gap: 12px clamp(24px, 4vw, 56px);
        }
        .sp-brief .v3-label { margin: 4px 0 0; }
        .sp-answer { margin: 0; max-width: 820px; font-size: clamp(15.5px, 1.35vw, 17px); font-weight: 300; line-height: 1.75; color: rgba(246,247,247,0.74); }
        .sp-updated { grid-column: 2; margin: 4px 0 0; font-size: 11.5px; letter-spacing: 1.4px; text-transform: uppercase; color: rgba(246,247,247,0.42); }
        @media (max-width: 720px) {
          .sp-brief { grid-template-columns: minmax(0, 1fr); }
          .sp-updated { grid-column: 1; }
        }
        .sp-3d { position: relative; z-index: 1; max-width: 1240px; margin: clamp(48px, 6vw, 76px) auto 0; }
        .sp-h1 { margin: 26px 0 0; font-weight: 300; color: #F6F7F7; font-size: clamp(40px, 5vw, 72px); line-height: 1.02; letter-spacing: -0.015em; }
        .sp-h1 em { font-style: normal; color: var(--accent); }
        .sp-sub { margin: 30px 0 0; max-width: 560px; font-size: clamp(15.5px, 1.4vw, 17.5px); font-weight: 300; line-height: 1.7; color: rgba(246,247,247,0.68); }
        .sp-ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 28px; margin-top: 38px; }
        .sp-ctas :global(.sp-link) { color: #F6F7F7; }
        .sp-iso {
          aspect-ratio: 400 / 420; width: 100%; max-width: 520px; margin-left: auto;
          background:
            repeating-linear-gradient(30deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px),
            repeating-linear-gradient(150deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px);
        }
        .sp-card {
          aspect-ratio: 1 / 1; max-width: 440px; margin-left: auto; border-radius: 4px;
          background: linear-gradient(32deg, #010101 0%, #162329 38%, #3D616D 78%, #8DA9AD 118%);
        }

        .sp-num { font-style: normal; font-size: 17px; color: var(--accent); }
        .sp-who { margin-top: clamp(48px, 6vw, 72px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--border); }
        .sp-who-item { padding: 28px 28px 30px 0; border-right: 1px solid var(--border); height: 100%; }
        .sp-who > :global(*:last-child) .sp-who-item { border-right: 0; }
        .sp-who > :global(*:not(:first-child)) .sp-who-item { padding-left: 28px; }
        .sp-who-title { margin: 14px 0 0; font-size: clamp(22px, 2vw, 27px); font-weight: 300; line-height: 1.15; color: var(--text); }
        .sp-who-text { margin: 10px 0 0; font-size: 15px; font-weight: 300; line-height: 1.65; color: var(--text-secondary); }

        .sp-pain { margin: 22px 0 0; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.3; color: #F6F7F7; font-weight: 300; }

        .sp-builds {
          list-style: none; margin: clamp(48px, 6vw, 72px) 0 0; padding: 0;
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 64px;
          border-top: 1px solid var(--border);
        }
        .sp-build { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 0; padding: 24px 0; border-bottom: 1px solid var(--border); height: 100%; }
        .sp-build-title { margin: 0; font-size: clamp(20px, 1.8vw, 24px); font-weight: 300; line-height: 1.2; color: var(--text); }
        .sp-build-text { margin: 8px 0 0; font-size: 15px; font-weight: 300; line-height: 1.65; color: var(--text-secondary); }

        .sp-table { margin-top: clamp(40px, 5vw, 60px); border-top: 1px solid rgba(255, 255, 255, 0.12); }
        .sp-row { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr) minmax(0, 1fr); gap: 24px; padding: 20px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.1); align-items: baseline; }
        .sp-row > span { font-size: 15px; font-weight: 300; line-height: 1.55; color: rgba(246,247,247,0.62); }
        .sp-row-head > span { font-size: 11px; letter-spacing: 2.2px; text-transform: uppercase; color: rgba(246,247,247,0.45); }
        .sp-row > .sp-col-us { color: #F6F7F7; }
        .sp-row-head > .sp-col-us { color: var(--accent); }
        .sp-row > .sp-crit { font-size: clamp(18px, 1.6vw, 21px); color: #F6F7F7; font-weight: 300; }

        .sp-guides { list-style: none; margin: 18px 0 0; padding: 0; border-top: 1px solid var(--border); }
        .sp-guides li { border-bottom: 1px solid var(--border); }
        .sp-guides :global(.sp-guide) { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 20px 0; text-decoration: none; color: var(--text); }
        .sp-guides :global(.sp-guide:hover) { color: var(--accent); }
        .sp-guide-title { font-size: clamp(20px, 2vw, 26px); line-height: 1.2; }
        .sp-faq-wrap { max-width: 860px; margin: 0 auto; }
        .sp-faq { list-style: none; margin: clamp(48px, 6vw, 72px) 0 0; padding: 0; border-top: 1px solid rgba(255, 255, 255, 0.1); }
        .sp-faq-item { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .sp-faq-head {
          width: 100%; display: grid; grid-template-columns: 44px minmax(0, 1fr) 18px; align-items: baseline;
          padding: 24px 0; background: none; border: 0; cursor: pointer; text-align: left; color: inherit;
        }
        .sp-faq-head .sp-num { color: rgba(246,247,247,0.42); }
        .sp-faq-open .sp-num, .sp-faq-head:hover .sp-num { color: var(--accent); }
        .sp-faq-q { font-size: clamp(16px, 1.5vw, 18px); line-height: 1.45; color: #F6F7F7; padding-right: 16px; }
        .sp-plus { position: relative; align-self: center; width: 14px; height: 14px; }
        .sp-plus::before, .sp-plus::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1.3px; margin-top: -0.65px; background: rgba(246,247,247,0.6); transition: transform 0.35s ease; }
        .sp-plus::after { transform: rotate(90deg); }
        .sp-faq-open .sp-plus::after { transform: rotate(0deg); }
        .sp-faq-a { padding: 0 34px 26px 44px; }
        .sp-faq-a p { margin: 0; font-size: 15px; font-weight: 300; line-height: 1.75; color: rgba(246,247,247,0.66); }

        @media (max-width: 900px) {
          .sp-hero-inner { grid-template-columns: 1fr; }
          .sp-card { margin: 0; max-width: 300px; }
          .sp-iso { margin: 8px auto 0; max-width: 420px; }
          .sp-who { grid-template-columns: 1fr; }
          .sp-who-item, .sp-who > :global(*:not(:first-child)) .sp-who-item { padding: 24px 0; border-right: 0; border-bottom: 1px solid var(--border); }
          .sp-builds { grid-template-columns: 1fr; }
          .sp-row { grid-template-columns: 1fr 1fr; }
          .sp-row > .sp-crit, .sp-row-head > span:first-child { grid-column: 1 / -1; }
          .sp-row-head > span:first-child { display: none; }
        }
      `}</style>
    </main>
  )
}
