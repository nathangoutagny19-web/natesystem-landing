'use client'

import Link from 'next/link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import SectorGlyph from '@/components/home/SectorGlyph'
import { SITE_URL } from '@/lib/constants'

/**
 * LA PAGE EN MONTÉNÉGRIN, /me (1er décembre 2026).
 *
 * Nathan : « pour le monténégrin, tente un truc et je m'occupe du reste ».
 * ⚠︎ Texte rédigé par Claude, à faire relire par une personne dont c'est la
 * langue. Écriture latine, variante ijekavienne (mjeri, sjedište, vrijeme).
 *
 * Règles de vérité, les mêmes qu'ailleurs : aucun prix, aucun délai, aucun
 * client nommé (« une société de yachting à Tivat » = Wandering Yacht, comme
 * sur la page Tivat anglaise). La page dit que les rendez-vous se font en
 * anglais ou en français : Nathan ne parle pas monténégrin.
 */

const BUILDS = [
  { glyph: 7, title: 'Aplikacije', text: 'Za vaše klijente, vaš tim na terenu i vaše partnere, na računaru i na telefonu.', href: '/en/app-development' },
  { glyph: 8, title: 'Platforme', text: 'Portali za klijente, prostori za vlasnike, platforme za rezervacije i za partnere.', href: '/en/platform-development' },
  { glyph: 9, title: 'Poslovni softver', text: 'Softver koji pokreće vašu firmu: upiti, rasporedi, zalihe i fakturisanje na jednom mjestu.', href: '/en/custom-software-development' },
  { glyph: 10, title: 'Web sajtovi', text: 'Brzi, na više jezika i povezani sa vašim upitima, tako da nijedan upit ne propadne.', href: '/en/web-design-development' },
]

const WHY = [
  { title: 'Kod je vaš', text: 'Kod, sajt i podaci pripadaju vama. Ako jednog dana odete, sve nosite sa sobom.' },
  { title: 'Po vašem načinu rada', text: 'Polazimo od načina na koji već radite sa klijentima, pa gradimo oko toga.' },
  { title: 'Onaj ko vas sluša piše kod', text: 'Nathan Goutagny, osnivač, radi audit i pravi alat. Bez prodavaca i bez juniora između vas.' },
]

export const ME_FAQ = [
  { q: 'Da li ste zaista u Tivtu?', a: 'Da. NateSystem je studio za razvoj softvera, aplikacija i web sajtova sa sjedištem u Tivtu, u Boki kotorskoj.' },
  { q: 'Na kom jeziku radimo?', a: 'Sastanci su na engleskom ili francuskom. Ovu stranicu smo pripremili na crnogorskom da bismo vam olakšali prvi korak.' },
  { q: 'Ko je vlasnik softvera?', a: 'Vi. Kod i podaci pripadaju vama u potpunosti, i sve zadržavate ako prestanete da radite sa nama.' },
  { q: 'Kako počinjemo?', a: 'Besplatnim auditom: zajedno pogledamo kako vaša firma danas radi, i dobijete naš audit. Bez obaveza.' },
]

export default function MePage() {
  const url = `${SITE_URL}/me/`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'sr-Latn-ME',
      mainEntity: ME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NateSystem', item: `${SITE_URL}/en/` },
        { '@type': 'ListItem', position: 2, name: 'Tivat', item: url },
      ],
    },
  ]

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav tone="dark" />

      <section className="me-hero v3-night">
        <div className="me-col">
          <FadeUp>
            <p className="v3-label">Tivat · Boka kotorska · Crna Gora</p>
            <h1 className="font-serif me-h1">
              Studio za razvoj softvera, aplikacija i web sajtova <em>u Tivtu.</em>
            </h1>
            <p className="font-sans me-intro">
              NateSystem je studio za razvoj po mjeri sa sjedištem u Tivtu. Pravimo aplikacije, platforme, poslovni
              softver i web sajtove za firme koje svojim klijentima pružaju jedinstveno iskustvo: jahting, concierge
              usluge, vile, hoteli i turizam. Kod i podaci pripadaju vama.
            </p>
            <div className="me-ctas">
              <Link href="/en#rendez-vous" className="v3-pill">Zakažite besplatan audit</Link>
              <span className="font-sans me-langnote">Sastanci na engleskom ili francuskom</span>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="lx-section me-sec">
        <div className="me-wide">
          <h2 className="font-serif me-h2">Šta pravimo, <em>po mjeri.</em></h2>
          <ul className="me-builds">
            {BUILDS.map((b) => (
              <li key={b.title}>
                <Link href={b.href} className="me-build">
                  <SectorGlyph index={b.glyph} size={48} stroke={1.3} />
                  <span className="font-serif me-build-title">{b.title}</span>
                  <span className="font-sans me-build-text">{b.text}</span>
                  <span className="font-sans me-build-more">Više (na engleskom) <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lx-section me-sec me-sec-tight">
        <div className="me-wide">
          <h2 className="font-serif me-h2">Zašto <em>NateSystem.</em></h2>
          <ol className="me-why">
            {WHY.map((w, i) => (
              <li key={w.title}>
                <span className="font-serif me-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif me-why-title">{w.title}</span>
                <span className="font-sans me-why-text">{w.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lx-section me-sec me-sec-tight">
        <div className="me-col">
          <h2 className="font-serif me-h2">Iz Tivta, <em>za cijelu obalu.</em></h2>
          <p className="font-sans me-p">
            Sjedište nam je u Tivtu, u Boki kotorskoj, i već pravimo softver za jednu jahting kompaniju ovdje. U Crnoj
            Gori dolazimo kod vas, u kancelariju ili u marinu.
          </p>
          <p className="font-sans me-p">
            Radimo i na daljinu, sa klijentima u Francuskoj, Švajcarskoj, Španiji, Mađarskoj, Sjedinjenim Američkim
            Državama i Ujedinjenim Arapskim Emiratima. Isti način rada, i kod uvijek ostaje vaš.
          </p>

          <h2 className="font-serif me-h2 me-faq-title">Česta pitanja</h2>
          <div className="me-faq">
            {ME_FAQ.map((f) => (
              <details key={f.q} className="me-faq-item">
                <summary className="font-sans">{f.q}</summary>
                <p className="font-sans">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="me-cta v3-night">
        <div className="me-col">
          <h2 className="font-serif me-cta-title">Pogledajmo gdje vaša firma <em>gubi vrijeme.</em></h2>
          <p className="font-sans me-cta-text">Zakažite besplatan audit. Bez obaveza.</p>
          <Link href="/en#rendez-vous" className="v3-pill">Zakažite besplatan audit</Link>
        </div>
      </section>

      <Footer />
      <MobileCta />

      <style jsx>{`
        .me-col { max-width: 760px; margin: 0 auto; }
        .me-wide { max-width: 1080px; margin: 0 auto; }
        .me-hero { padding: clamp(140px, 16vw, 180px) 24px clamp(64px, 8vw, 96px); }
        .me-h1 { margin: 24px 0 0; font-weight: 400; color: #f0f0f2; font-size: clamp(36px, 4.6vw, 58px); line-height: 1.06; letter-spacing: -0.015em; }
        .me-h1 em, .me-h2 em, .me-cta-title em { font-style: italic; color: var(--accent); }
        .me-intro { margin: 28px 0 0; font-size: clamp(16px, 1.5vw, 18.5px); font-weight: 300; line-height: 1.75; color: rgba(240, 240, 242, 0.78); }
        .me-ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 18px 24px; margin-top: 34px; }
        .me-langnote { font-size: 13px; color: rgba(240, 240, 242, 0.55); }
        .me-sec { padding-left: 24px; padding-right: 24px; }
        .me-sec-tight { padding-top: 0; }
        .me-h2 { margin: 0 0 28px; font-size: clamp(28px, 3vw, 40px); font-weight: 400; line-height: 1.12; color: var(--text); }
        .me-builds { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .me-builds :global(.me-build) { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 26px 26px 22px; border: 1px solid var(--border); border-radius: 6px; text-decoration: none; color: inherit; transition: border-color 0.25s ease; }
        .me-builds :global(.me-build:hover) { border-color: var(--accent); }
        .me-build-title { font-size: 24px; line-height: 1.15; color: var(--text); }
        .me-build-text { font-size: 15.5px; font-weight: 300; line-height: 1.65; color: var(--text-secondary); }
        .me-build-more { margin-top: auto; padding-top: 10px; font-size: 13px; color: var(--text-muted); }
        .me-why { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; border-top: 1px solid var(--border); }
        .me-why li { display: flex; flex-direction: column; gap: 8px; padding-top: 22px; }
        .me-num { font-style: italic; font-size: 17px; color: var(--accent); }
        .me-why-title { font-size: 22px; line-height: 1.2; color: var(--text); }
        .me-why-text { font-size: 15.5px; font-weight: 300; line-height: 1.65; color: var(--text-secondary); }
        .me-p { margin: 0 0 16px; font-size: 17px; font-weight: 300; line-height: 1.8; color: var(--text-secondary); }
        .me-faq-title { margin-top: clamp(44px, 5vw, 64px); }
        .me-faq { border-top: 1px solid var(--border); }
        .me-faq-item { border-bottom: 1px solid var(--border); padding: 18px 0; }
        .me-faq-item summary { cursor: pointer; font-size: 16.5px; color: var(--text); list-style: none; }
        .me-faq-item summary::-webkit-details-marker { display: none; }
        .me-faq-item p { margin: 12px 0 0; font-size: 15.5px; font-weight: 300; line-height: 1.75; color: var(--text-secondary); }
        .me-cta { padding: clamp(72px, 9vw, 110px) 24px; text-align: left; }
        .me-cta-title { margin: 0; font-weight: 400; color: #f0f0f2; font-size: clamp(30px, 3.6vw, 46px); line-height: 1.1; }
        .me-cta-text { margin: 18px 0 30px; font-size: 17px; font-weight: 300; color: rgba(240, 240, 242, 0.75); }
        @media (max-width: 860px) {
          .me-builds { grid-template-columns: 1fr; }
          .me-why { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  )
}
