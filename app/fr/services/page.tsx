'use client'

import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import WhatWeDo from '@/components/home/WhatWeDo'
import Sectors from '@/components/home/Sectors'
import Faq from '@/components/home/Faq'
import ComparisonV2 from '@/components/v2/ComparisonV2'
import AuditFinal from '@/components/home/AuditFinal'
import ServiceCards from '@/components/home/ServiceCards'
import { BUILD_LIST, buildHref } from '@/lib/capabilities'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import type { Lang } from '@/lib/i18n'
import { absoluteUrl } from '@/lib/routes'

/**
 * LA PAGE SERVICES, UNE SEULE PAGE (refonte du 9 novembre 2026, haut de
 * page refait le 13/12/2026). En tête, la grille « Ce que nous
 * construisons » (ServiceCards, la même que sur l'accueil) : cinq familles
 * et leurs catégories, reliées aux pages du menu. Puis les quatre étapes, la
 * méthode (le 10-80-10), les métiers en détail, le comparatif, la FAQ et
 * l'appel final.
 *
 * Le JSON-LD suit la langue de la page : sous /en et /hu, les URL des pages
 * pointent dans l'arbre anglais, comme les liens des cartes.
 */
function servicesJsonLd(lang: Lang) {
  const base = 'https://www.natesystem.com'
  const root = absoluteUrl('/', lang)
  const names = BUILD_LIST.map((b) => b.name[lang])
  const urls = BUILD_LIST.map((b) => `${base}${buildHref(b, lang)}/`)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl('/services', lang)}#page`,
        name: lang === 'en' ? 'Our services' : lang === 'hu' ? 'Szolgáltatásaink' : 'Nos services',
        description:
          lang === 'en'
            ? 'What NateSystem builds for luxury hospitality: business software, apps, platforms, websites, interactive 3D and branding. Built to measure, and the code is yours.'
            : lang === 'hu'
              ? 'Amit a NateSystem a luxusvendéglátásnak épít: üzleti szoftverek, alkalmazások, platformok, weboldalak, interaktív 3D és arculattervezés. Egyedi fejlesztés, a kód az Öné.'
              : 'Ce que NateSystem construit pour l’hospitalité de luxe : logiciels métier, applications, plateformes, sites internet, 3D interactive et branding. Sur mesure, et le code vous appartient.',
        inLanguage: lang,
        isPartOf: { '@id': `${base}/#organization` },
      },
      {
        '@type': 'ItemList',
        itemListElement: names.map((name, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          url: urls[i],
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : lang === 'hu' ? 'Főoldal' : 'Accueil', item: root },
          { '@type': 'ListItem', position: 2, name: 'Services', item: absoluteUrl('/services', lang) },
        ],
      },
    ],
  }
}

export default function ServicesPage() {
  const { lang } = useLang()
  const d = makeD(lang)

  const method = [
    {
      pct: '10 %',
      title: d('Vous choisissez', 'You choose', 'Ön választ'),
      text: d('Qui servir, comment, à quel prix : le jugement reste le vôtre.', 'Who to serve, how, at what price: the judgment stays yours.', 'Kit szolgál ki, hogyan, milyen áron: az ítélet az Öné marad.'),
    },
    {
      pct: '80 %',
      title: d('L’outil prend les heures', 'The tool takes the hours', 'Az eszköz átveszi az órákat'),
      text: d('La ressaisie, les relances, les documents, les reconfirmations.', 'Re-entry, follow-ups, documents, reconfirmations.', 'Újbóli bevitel, emlékeztetők, dokumentumok, visszaigazolások.'),
    },
    {
      pct: '10 %',
      title: d('Vous validez', 'You approve', 'Ön jóváhagy'),
      text: d('Rien ne part chez un client ou un prestataire sans votre accord.', 'Nothing goes out to a client or a supplier without your OK.', 'Semmi sem megy ki ügyfélhez vagy beszállítóhoz az Ön jóváhagyása nélkül.'),
    },
  ]

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd(lang)) }} />
      <Nav tone="dark" />

      {/* Ce que nous construisons, en cartes (le titre de la page) */}
      <ServiceCards heading="h1" />

      {/* Comment on travaille : les quatre étapes */}
      <WhatWeDo />

      {/* La méthode, l'ancienne page /methode en une section : le 10-80-10 */}
      <section id="methode" className="lx-section ns-dark" style={{ background: '#010101' }}>
        <div className="lx-wrap">
          <FadeUp>
            <span className="lx-eyebrow" style={{ color: 'rgba(246,247,247,0.5)' }}>{d('La méthode', 'The method', 'A módszer')}</span>
            <h2 className="lx-title" style={{ color: '#F6F7F7' }}>
              {d('Vous décidez, ', 'You decide, ', 'Ön dönt, ')}
              <span className="accent">{d('l’outil fait le reste.', 'the tool does the rest.', 'az eszköz elvégzi a többit.')}</span>
            </h2>
          </FadeUp>
          <div className="mt-grid">
            {method.map((m, i) => (
              <FadeUp key={m.title} delay={0.08 * i}>
                <div className="mt-col">
                  <span className="font-serif mt-pct">{m.pct}</span>
                  <h3 className="font-sans mt-title">{m.title}</h3>
                  <p className="font-sans mt-text">{m.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Les métiers en détail */}
      <Sectors />

      {/* Le comparatif, parti de l'accueil */}
      <ComparisonV2 />

      {/* FAQ */}
      <Faq />

      {/* Fin de page : l'audit gratuit */}
      <AuditFinal />

      <Footer />
      <MobileCta />

      <style jsx>{`
        .mt-grid { margin-top: 64px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 48px; }
        .mt-pct { font-size: clamp(44px, 5vw, 64px); line-height: 1; color: #F6F7F7; }
        .mt-col:nth-child(2) .mt-pct, :global(.mt-grid > div:nth-child(2)) .mt-pct { color: var(--accent); }
        .mt-title { font-size: 16px; font-weight: 500; color: #F6F7F7; margin: 20px 0 8px; }
        .mt-text { font-size: 15px; font-weight: 300; line-height: 1.65; color: rgba(246,247,247,0.65); margin: 0; }
        @media (max-width: 860px) {
          .mt-grid { grid-template-columns: 1fr; gap: 36px; margin-top: 44px; }
        }
      `}</style>
    </main>
  )
}
