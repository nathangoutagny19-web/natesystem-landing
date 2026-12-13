'use client'

import Link from '@/components/ui/Link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import AuditFinal from '@/components/home/AuditFinal'
import { GUIDES } from '@/lib/guides'
import { updatedLabel } from '@/lib/dates'

/**
 * L'INDEX DES GUIDES (migration du 07/12/2026) : /guides/ en anglais,
 * /fr/guides/ en français. Il remplace l'ancienne page « Ressources » et
 * liste les guides de la langue, lexique compris, dans l'ordre de lib/guides.ts.
 * Données structurées : CollectionPage + ItemList (posées par la route).
 */

const COPY = {
  en: {
    label: 'Guides',
    h1: ['Software guides for yachting, ', 'concierge and villa management'] as [string, string],
    lead: 'Direct answers to the questions charter, yacht management, concierge and villa management companies ask before they choose their software. Written by Nathan Goutagny, who codes the software NateSystem builds.',
    more: 'Read the guide',
    glossary: 'Glossary',
  },
  fr: {
    label: 'Guides',
    h1: ['Guides logiciel pour le yachting, ', 'la conciergerie et les villas'] as [string, string],
    lead: 'Des réponses directes aux questions que se posent les sociétés de charter, de gestion de yachts, de conciergerie et de gestion de villas avant de choisir leur logiciel. Écrits par Nathan Goutagny, qui code les logiciels de NateSystem.',
    more: 'Lire le guide',
    glossary: 'Lexique',
  },
}

export default function GuidesIndex({ lang }: { lang: 'fr' | 'en' }) {
  const c = COPY[lang]
  const guides = GUIDES.filter((g) => g.lang === lang)

  return (
    <main>
      <Nav tone="dark" />

      <section className="gi-hero v3-night ns-grad">
        <div className="gi-col">
          {/* Le haut du guide s'affiche tout de suite, sans fondu : son
              texte est le plus grand élément de l'écran, celui qui fixe la
              vitesse mesurée par Google sur téléphone. */}
          <div>
            <p className="v3-label">{c.label}</p>
            <h1 className="font-serif gi-h1">
              {c.h1[0]}
              <em>{c.h1[1]}</em>
            </h1>
            <p className="font-sans gi-lead">{c.lead}</p>
          </div>
        </div>
      </section>

      <section className="lx-section gi-body">
        <ol className="gi-col gi-list">
          {guides.map((g) => (
            <li key={g.key}>
              <FadeUp>
                <Link href={`${g.path}/`} className="gi-card">
                  <span className="v3-label gi-card-label">{g.glossary ? c.glossary : g.label}</span>
                  <span className="font-serif gi-card-title">{g.h1.join('')}</span>
                  <span className="font-sans gi-card-answer">{g.answer}</span>
                  <span className="font-sans gi-card-foot">
                    <time dateTime={g.updated ?? g.date}>{updatedLabel(g.updated ?? g.date, lang)}</time>
                    <span className="gi-card-more">
                      {c.more} <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </FadeUp>
            </li>
          ))}
        </ol>
      </section>

      <AuditFinal paddingTop={0} />
      <Footer />
      <MobileCta />

      <style jsx>{`
        .gi-col { max-width: 760px; margin: 0 auto; }
        .gi-hero { padding: clamp(140px, 16vw, 180px) 24px clamp(64px, 8vw, 96px); }
        .gi-h1 { margin: 24px 0 0; font-weight: 300; color: #F6F7F7; font-size: clamp(36px, 4.6vw, 60px); line-height: 1.05; letter-spacing: -0.015em; }
        .gi-h1 em { font-style: normal; color: var(--accent); }
        .gi-lead { margin: 30px 0 0; font-size: clamp(16px, 1.5vw, 18.5px); font-weight: 300; line-height: 1.75; color: rgba(246,247,247,0.78); }
        .gi-list { list-style: none; padding: 0; display: grid; gap: 18px; }
        .gi-list :global(.gi-card) {
          display: flex; flex-direction: column; gap: 12px; padding: 28px 30px; border-radius: 4px;
          text-decoration: none; border: 1px solid var(--border); background: var(--bg-card);
          transition: border-color 0.25s ease;
        }
        .gi-list :global(.gi-card:hover) { border-color: var(--accent); }
        .gi-card-title { font-size: clamp(22px, 2.2vw, 28px); line-height: 1.15; color: var(--text); }
        .gi-card-answer { font-size: 15.5px; font-weight: 300; line-height: 1.7; color: var(--text-secondary); }
        .gi-card-foot { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 13px; color: var(--text-muted); }
        .gi-card-more { color: var(--accent); font-weight: 500; }
      `}</style>
    </main>
  )
}
