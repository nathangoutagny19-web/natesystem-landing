'use client'

import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { BUILD_LIST, buildHref } from '@/lib/capabilities'
import { localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'
import { IsoSoftware, IsoApps, IsoAI, IsoWebsite, IsoBranding } from './iso'

/**
 * CE QUE NOUS CONSTRUISONS, EN CINQ FAMILLES (13/12/2026). Une grille sur fond
 * nuit : trois cartes en haut, deux larges en bas. Sur la référence
 * kargul.studio choisie par Nathan : peu de cartes, et sous chacune ses
 * catégories. Une catégorie qui a sa propre page (Plateformes, Visualisation
 * 3D) est un lien. Sur l'accueil après « Après », et en tête de /services.
 *
 * Les visuels sont des illustrations isométriques calculées en SVG
 * (components/home/iso) : écrans éclatés en couches, guides, cotes,
 * micro-étiquettes. Données inventées pour la démonstration.
 *
 * L'IA : jamais vendue comme objet (garde-fou de publication), seulement le
 * geste qu'elle fait gagner, et une personne relit avant tout envoi. La
 * position de Nathan du 16/11/2026 : « pas de l'IA pour l'IA ».
 */

type Key = 'software' | 'apps' | 'ai' | 'websites' | 'branding'
type T3 = Record<Lang, string>
type Cat = { label: T3; page?: string }
type Family = {
  key: Key
  name: T3
  text: T3
  cats: Cat[]
  /** Les technologies réellement utilisées dans les projets livrés (vérifié dans le code). */
  stack: string[]
  /** La page du lien « Le détail » (clé de BUILD_LIST), ou l'audit. */
  page?: string
  wide?: boolean
}

const FAMILIES: Family[] = [
  {
    key: 'software',
    page: 'software',
    name: { fr: 'Logiciels sur mesure', en: 'Custom software', hu: 'Egyedi szoftverek' },
    text: {
      fr: 'Le logiciel qui fait tourner votre maison, construit sur vos mots, avec un espace pour chacun : vos clients, vos propriétaires, vos partenaires.',
      en: 'The software that runs your business, built on your words, with a space for each person: your clients, your owners, your partners.',
      hu: 'A szoftver, amely a vállalkozását működteti, az Ön szavaira építve, mindenkinek saját felülettel: ügyfeleinek, tulajdonosainak, partnereinek.',
    },
    cats: [
      { label: { fr: 'Logiciels métier', en: 'Business software', hu: 'Üzleti szoftverek' } },
      { label: { fr: 'Plateformes', en: 'Platforms', hu: 'Platformok' }, page: 'platforms' },
      { label: { fr: 'Devis et factures', en: 'Quotes and invoices', hu: 'Ajánlatok és számlák' } },
      { label: { fr: 'Planning', en: 'Schedule', hu: 'Beosztás' } },
      { label: { fr: 'Relevés propriétaires', en: 'Owner statements', hu: 'Tulajdonosi kimutatások' } },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Prisma', 'Stripe'],
  },
  {
    key: 'apps',
    page: 'apps',
    name: { fr: 'Applications', en: 'Apps', hu: 'Alkalmazások' },
    text: {
      fr: 'Votre équipe voit sa journée sur son téléphone et coche ce qui est fait, avec une photo si besoin. Sur ordinateur comme sur téléphone.',
      en: 'Your team sees their day on their phone and ticks off what’s done, with a photo when needed. On desktop and on mobile.',
      hu: 'A csapata a telefonján látja a napját, és kipipálja, ami elkészült, szükség esetén fotóval. Számítógépen és telefonon.',
    },
    cats: [
      { label: { fr: 'App de l’équipe', en: 'Team app', hu: 'Csapat app' } },
      { label: { fr: 'Téléphone et ordinateur', en: 'Mobile and desktop', hu: 'Telefon és számítógép' } },
      { label: { fr: 'Photos', en: 'Photos', hu: 'Fotók' } },
      { label: { fr: 'Plusieurs langues', en: 'Multilingual', hu: 'Többnyelvű' } },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
  },
  {
    key: 'ai',
    name: { fr: 'IA intégrée', en: 'Built-in AI', hu: 'Beépített MI' },
    text: {
      fr: 'Là où elle fait gagner un geste : les messages lus et rangés au bon endroit, le devis préparé depuis une phrase, la facture vérifiée. Une personne relit, rien ne part sans votre accord.',
      en: 'Where it saves a gesture: messages read and filed in the right place, a quote prepared from one sentence, an invoice checked. A person reviews, nothing goes out without your OK.',
      hu: 'Ott, ahol megspórol egy mozdulatot: az üzenetek elolvasva és a helyükre téve, az ajánlat egyetlen mondatból előkészítve, a számla ellenőrizve. Egy ember átnézi, semmi sem megy ki az Ön jóváhagyása nélkül.',
    },
    cats: [
      { label: { fr: 'Messages lus et rangés', en: 'Messages read and filed', hu: 'Feldolgozott üzenetek' } },
      { label: { fr: 'Devis préparés', en: 'Quotes prepared', hu: 'Előkészített ajánlatok' } },
      { label: { fr: 'Factures vérifiées', en: 'Invoices checked', hu: 'Ellenőrzött számlák' } },
      { label: { fr: 'Relecture humaine', en: 'A person reviews', hu: 'Emberi jóváhagyás' } },
    ],
    stack: ['Claude', 'Anthropic API', 'TypeScript', 'Zod'],
  },
  {
    key: 'websites',
    page: 'websites',
    wide: true,
    name: { fr: 'Sites complets', en: 'Full websites', hu: 'Teljes weboldalak' },
    text: {
      fr: 'Le site complet, du design à la mise en ligne, en plusieurs langues. Seul, ou relié à votre logiciel pour que chaque demande arrive dans l’outil.',
      en: 'The complete website, from design to launch, in several languages. On its own, or connected to your software so every request lands in the tool.',
      hu: 'A teljes weboldal a tervezéstől az indulásig, több nyelven. Önállóan, vagy a szoftveréhez kötve, hogy minden kérés az eszközbe érkezzen.',
    },
    cats: [
      { label: { fr: 'Site complet', en: 'Complete website', hu: 'Teljes weboldal' } },
      { label: { fr: 'Plusieurs langues', en: 'Multilingual', hu: 'Többnyelvű' } },
      { label: { fr: 'Référencement', en: 'SEO', hu: 'Keresőoptimalizálás' } },
      { label: { fr: 'Relié au logiciel', en: 'Connected to your software', hu: 'Összekötve a szoftverrel' } },
      { label: { fr: 'Visualisation 3D', en: '3D visualization', hu: '3D vizualizáció' }, page: '3d' },
    ],
    stack: ['Next.js', 'Tailwind', 'Framer Motion', 'Three.js', 'Vercel'],
  },
  {
    key: 'branding',
    page: 'branding',
    wide: true,
    name: { fr: 'Branding', en: 'Branding', hu: 'Arculattervezés' },
    text: {
      fr: 'Votre logo, votre direction artistique et votre charte graphique, dessinés par un designer de marque, puis appliqués par le studio à votre site et à vos outils.',
      en: 'Your logo, art direction and brand guidelines, drawn by a brand designer, then applied by the studio to your website and your tools.',
      hu: 'Logója, arculati iránya és arculati kézikönyve: egy márkatervező rajzolja meg őket, a stúdió pedig alkalmazza a weboldalán és az eszközeiben.',
    },
    cats: [
      { label: { fr: 'Logo et direction artistique', en: 'Logo and art direction', hu: 'Logó és arculati irány' } },
      { label: { fr: 'Charte graphique', en: 'Brand guidelines', hu: 'Arculati kézikönyv' } },
      { label: { fr: 'Animation', en: 'Animation', hu: 'Animáció' } },
      { label: { fr: 'Print', en: 'Print', hu: 'Nyomdai anyagok' } },
      { label: { fr: 'Photo et vidéo', en: 'Photo and video', hu: 'Fotó és videó' } },
    ],
    stack: [],
  },
]

function Visual({ k, lang }: { k: Key; lang: Lang }) {
  if (k === 'software') return <IsoSoftware lang={lang} />
  if (k === 'apps') return <IsoApps lang={lang} />
  if (k === 'ai') return <IsoAI lang={lang} />
  if (k === 'websites') return <IsoWebsite lang={lang} />
  return <IsoBranding lang={lang} />
}

/** Le lien d'une page du menu « Ce qu'on construit », par sa clé. */
function pageHref(key: string, lang: Lang) {
  const item = BUILD_LIST.find((b) => b.key === key)
  return item ? buildHref(item, lang) : localizedHref('/services', lang)
}

/* ---------- La grille ---------- */

export default function ServiceCards({ heading = 'h2', compactTop = false }: { heading?: 'h1' | 'h2'; compactTop?: boolean }) {
  const { lang } = useLang()
  const d = makeD(lang)
  const Title = heading

  return (
    <section id="ce-que-nous-construisons" className={`sc v3-night${compactTop ? ' sc-compact' : ''}${heading === 'h1' ? ' sc-page' : ''}`}>
      <div className="sc-wrap">
        <FadeUp>
          <div className="sc-head">
            <span className="lx-eyebrow">{d('Services', 'Services', 'Szolgáltatások')}</span>
            <Title className="lx-title sc-title">{d('Ce que nous construisons', 'What we build', 'Amit építünk')}</Title>
            <p className="lx-lead sc-lead">
              {d(
                'Le logiciel, les applications et le site des maisons qui servent une clientèle exigeante. Construits sur mesure, et à vous.',
                'The software, apps and website of businesses that serve demanding clients. Built to measure, and yours.',
                'Igényes ügyfeleket kiszolgáló vállalkozások szoftvere, alkalmazásai és weboldala. Egyedi fejlesztés, és az Öné.'
              )}
            </p>
            <Link href={localizedHref('/services/audit', lang)} className="sc-audit">
              {d('Tout commence par un audit gratuit', 'It all starts with a free audit', 'Minden egy ingyenes audittal kezdődik')}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </FadeUp>

        <div className="sc-grid">
          {FAMILIES.map((f, i) => (
            <FadeUp key={f.key} delay={0.05 * (i % 3)} className={f.wide ? 'sc-cell sc-cell-wide' : 'sc-cell'}>
              <article className={`sc-card${f.wide ? ' sc-wide' : ''}`}>
                <h3 className="sc-name">{f.name[lang]}</h3>
                <div className={`sc-vis sc-vis-${f.key}`}><Visual k={f.key} lang={lang} /></div>
                <div className="sc-body">
                  <p className="sc-text">{f.text[lang]}</p>
                  <ul className="sc-tags">
                    {f.cats.map((c) => (
                      <li key={c.label.en}>
                        {c.page ? (
                          <Link href={pageHref(c.page, lang)} className="sc-tag-link">
                            {c.label[lang]} <span aria-hidden="true">→</span>
                          </Link>
                        ) : (
                          <span className="sc-tag">{c.label[lang]}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  {f.stack.length > 0 && (
                    <div className="sc-stack">
                      <span className="sc-stack-label">{d('Construit avec', 'Built with', 'Amivel építjük')}</span>
                      <ul>
                        {f.stack.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                    </div>
                  )}
                  {f.page ? (
                    <Link href={pageHref(f.page, lang)} className="sc-more">
                      {d('Le détail', 'In detail', 'Részletek')} <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <Link href={localizedHref('/services/audit', lang)} className="sc-more">
                      {d('L’audit dit où l’ajouter', 'The audit shows where it fits', 'Az audit megmutatja, hol érdemes')} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      <style jsx>{`
        .sc { padding: clamp(96px, 12vw, 150px) 24px; }
        .sc-compact { padding-top: 0; }
        .sc-page { padding-top: clamp(150px, 18vw, 200px); }
        .sc-wrap { max-width: 1240px; margin: 0 auto; }
        .sc-head { text-align: center; max-width: 760px; margin: 0 auto; }
        .sc-head :global(.lx-title) { max-width: none; margin: 0 auto; }
        .sc-lead { margin-left: auto; margin-right: auto; }
        .sc-head :global(.sc-audit) {
          display: inline-flex; gap: 10px; margin-top: 30px; padding-bottom: 4px;
          font-size: 14.5px; font-weight: 500; color: #F6F7F7; text-decoration: none;
          border-bottom: 1px solid rgba(246, 247, 247, 0.3);
        }
        .sc-head :global(.sc-audit:hover) { color: #8DA9AD; border-color: #8DA9AD; }
        .sc-grid {
          margin-top: clamp(56px, 7vw, 80px);
          display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 20px;
        }
        .sc-grid :global(.sc-cell) { grid-column: span 2; display: flex; }
        .sc-grid :global(.sc-cell-wide) { grid-column: span 3; }
        /* Une carte = trois zones : le nom, l'illustration, le texte et ses catégories.
           Empilées dans les cartes du haut ; en ligne (illustration à droite,
           jusqu'aux bords) dans les cartes larges et sur tablette. */
        .sc-card {
          --pad: clamp(26px, 2.6vw, 36px);
          width: 100%; display: grid; grid-template-columns: minmax(0, 1fr);
          grid-template-rows: auto auto 1fr; grid-template-areas: 'name' 'vis' 'body';
          background: #0C1215; padding: var(--pad);
        }
        .sc-name { grid-area: name; margin: 0; font-family: var(--font-serif); font-weight: 300; font-size: clamp(24px, 2.1vw, 28px); line-height: 1.15; color: #F6F7F7; }
        .sc-vis {
          grid-area: vis; position: relative; aspect-ratio: 400 / 320; margin: 22px calc(-1 * var(--pad)) 24px;
          display: flex; align-items: center; justify-content: center;
          background:
            radial-gradient(90% 80% at 50% 45%, rgba(61, 97, 109, 0.22) 0%, rgba(12, 18, 21, 0) 70%),
            repeating-linear-gradient(30deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px),
            repeating-linear-gradient(150deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px);
          overflow: hidden;
        }
        .sc-body { grid-area: body; display: flex; flex-direction: column; }
        .sc-wide {
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); column-gap: 28px;
          grid-template-rows: auto 1fr; grid-template-areas: 'name vis' 'body vis';
        }
        .sc-wide .sc-vis {
          aspect-ratio: auto; min-height: 420px;
          margin: calc(-1 * var(--pad)) calc(-1 * var(--pad)) calc(-1 * var(--pad)) 0;
        }
        .sc-wide .sc-body { margin-top: 18px; }
        .sc-text { margin: 0; font-size: 15.5px; font-weight: 300; line-height: 1.7; color: rgba(246, 247, 247, 0.68); }
        .sc-tags { list-style: none; margin: 22px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
        .sc-tags :global(.sc-tag), .sc-tags :global(.sc-tag-link) {
          display: inline-flex; gap: 7px; align-items: center;
          font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 1.4px; text-transform: uppercase;
          color: #DBEAE5; background: rgba(219, 234, 229, 0.07); padding: 8px 11px; text-decoration: none;
        }
        .sc-tags :global(.sc-tag-link) { background: rgba(219, 234, 229, 0.12); box-shadow: inset 0 0 0 1px rgba(219, 234, 229, 0.18); }
        .sc-tags :global(.sc-tag-link:hover) { background: #DBEAE5; color: #010101; }
        .sc-stack {
          margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(219, 234, 229, 0.1);
          display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px;
        }
        .sc-stack-label {
          font-family: var(--font-mono); font-size: 10px; letter-spacing: 1.4px; text-transform: uppercase;
          color: rgba(246, 247, 247, 0.42);
        }
        .sc-stack ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
        .sc-stack li {
          font-family: var(--font-mono); font-size: 10px; letter-spacing: 1.3px; text-transform: uppercase;
          color: rgba(246, 247, 247, 0.72); padding: 6px 9px;
          box-shadow: inset 0 0 0 1px rgba(219, 234, 229, 0.16);
        }
        .sc-body :global(.sc-more) {
          margin-top: auto; padding-top: 26px; align-self: flex-start;
          font-size: 14px; font-weight: 500; color: #F6F7F7; text-decoration: none;
        }
        .sc-body :global(.sc-more:hover) { color: #8DA9AD; }

        /* Les illustrations */
        .sc-vis :global(.iso-l1), .sc-vis :global(.iso-l2), .sc-vis :global(.iso-l3) {
          transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .sc-card:hover .sc-vis :global(.iso-l2) { transform: translateY(-5px); }
        .sc-card:hover .sc-vis :global(.iso-l3) { transform: translateY(-11px); }
        @media (prefers-reduced-motion: reduce) {
          .sc-vis :global(.iso-l1), .sc-vis :global(.iso-l2), .sc-vis :global(.iso-l3) { transition: none; }
          .sc-card:hover .sc-vis :global(.iso-l2), .sc-card:hover .sc-vis :global(.iso-l3) { transform: none; }
        }

        @media (max-width: 1080px) {
          .sc-grid { grid-template-columns: minmax(0, 1fr); }
          .sc-grid :global(.sc-cell), .sc-grid :global(.sc-cell-wide) { grid-column: span 1; }
          .sc-card, .sc-wide {
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); column-gap: 28px;
            grid-template-rows: auto 1fr; grid-template-areas: 'name vis' 'body vis';
          }
          .sc-card .sc-vis, .sc-wide .sc-vis {
            aspect-ratio: auto; min-height: 360px;
            margin: calc(-1 * var(--pad)) calc(-1 * var(--pad)) calc(-1 * var(--pad)) 0;
          }
          .sc-body { margin-top: 18px; }
        }
        @media (max-width: 760px) {
          .sc-grid { gap: 16px; }
          .sc-card, .sc-wide {
            grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto 1fr;
            grid-template-areas: 'name' 'vis' 'body';
          }
          .sc-card .sc-vis { aspect-ratio: 400 / 320; min-height: 0; margin: 22px calc(-1 * var(--pad)) 4px; }
          .sc-wide .sc-vis { aspect-ratio: 400 / 380; }
          .sc-body, .sc-wide .sc-body { margin-top: 18px; }
        }
      `}</style>
    </section>
  )
}
