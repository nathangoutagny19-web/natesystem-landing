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

/* Le cadrage de chaque dessin : sa vraie emprise (mesurée dans le navigateur),
   plus une marge pour le soulèvement au survol. Le bandeau étant bas, le dessin
   remplit ainsi la place au lieu de garder les marges de son cadre d'origine. */
const CROP: Record<Key, string> = {
  software: '43 20 318 289',
  apps: '19 8 351 300',
  ai: '54 17 315 288',
  websites: '13 25 362 369',
  branding: '39 30 323 362',
}

function Visual({ k, lang }: { k: Key; lang: Lang }) {
  const viewBox = CROP[k]
  if (k === 'software') return <IsoSoftware lang={lang} viewBox={viewBox} />
  if (k === 'apps') return <IsoApps lang={lang} viewBox={viewBox} />
  if (k === 'ai') return <IsoAI lang={lang} viewBox={viewBox} />
  if (k === 'websites') return <IsoWebsite lang={lang} viewBox={viewBox} />
  return <IsoBranding lang={lang} viewBox={viewBox} />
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
                {/* Le bandeau, façon Kargul : le titre posé sur le dessin, tout le
                    bandeau mène à la page (ou à l'audit pour l'IA). */}
                <Link href={f.page ? pageHref(f.page, lang) : localizedHref('/services/audit', lang)} className="sc-band">
                  <span className="sc-band-top">
                    <h3 className="sc-name">{f.name[lang]}</h3>
                    <span className="sc-go">
                      {f.page ? d('Le détail', 'In detail', 'Részletek') : d('Où l’ajouter', 'Where it fits', 'Hol érdemes')}{' '}
                      <span aria-hidden="true">→</span>
                    </span>
                  </span>
                  <span className={`sc-vis sc-vis-${f.key}`}><Visual k={f.key} lang={lang} /></span>
                </Link>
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
                    {/* Les technologies, au contour : même liste, comme chez Kargul. */}
                    {f.stack.map((t) => (
                      <li key={t}><span className="sc-tech">{t}</span></li>
                    ))}
                  </ul>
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
        /* La grille, au gabarit de Kargul (13/12/2026) : trois cartes, puis deux
           larges, 24 px entre elles ; chaque carte = un bandeau de hauteur fixe
           (titre posé sur le dessin), puis le texte et une seule liste
           d'étiquettes. */
        .sc-grid {
          margin-top: clamp(56px, 7vw, 80px);
          display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 24px;
        }
        .sc-grid :global(.sc-cell) { grid-column: span 2; display: flex; }
        .sc-grid :global(.sc-cell-wide) { grid-column: span 3; }
        .sc-card { width: 100%; display: flex; flex-direction: column; background: #0C1215; }
        .sc-card :global(.sc-band) {
          position: relative; display: block; height: 272px; overflow: hidden;
          text-decoration: none; color: inherit;
          background:
            radial-gradient(80% 75% at 55% 58%, rgba(61, 97, 109, 0.22) 0%, rgba(12, 18, 21, 0) 70%),
            repeating-linear-gradient(30deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px),
            repeating-linear-gradient(150deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px);
        }
        .sc-wide :global(.sc-band) { height: 330px; }
        .sc-card :global(.sc-band:focus-visible) { outline: 1px solid #DBEAE5; outline-offset: -1px; }
        .sc-band-top {
          position: absolute; z-index: 1; top: 22px; left: 24px; right: 24px;
          display: flex; align-items: baseline; justify-content: space-between; gap: 14px;
        }
        .sc-name { margin: 0; font-family: var(--font-serif); font-weight: 300; font-size: 22px; line-height: 1.2; color: #F6F7F7; }
        .sc-go {
          flex: none; font-family: var(--font-mono); font-size: 10px; letter-spacing: 1.4px; text-transform: uppercase;
          color: rgba(246, 247, 247, 0.5); transition: color 0.2s;
        }
        .sc-card :global(.sc-band:hover) .sc-go { color: #F6F7F7; }
        .sc-vis { position: absolute; top: 58px; right: 14px; bottom: 8px; left: 14px; display: block; }
        .sc-body { flex: 1; display: flex; flex-direction: column; padding: 20px 24px 26px; }
        .sc-text { margin: 0; font-size: 15px; font-weight: 300; line-height: 1.65; color: rgba(246, 247, 247, 0.68); }
        .sc-tags { list-style: none; margin: 18px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
        .sc-tags :global(.sc-tag), .sc-tags :global(.sc-tag-link), .sc-tags :global(.sc-tech) {
          display: inline-flex; gap: 6px; align-items: center;
          font-family: var(--font-mono); font-size: 10px; letter-spacing: 1.3px; text-transform: uppercase;
          padding: 7px 9px; text-decoration: none;
        }
        .sc-tags :global(.sc-tag) { color: #DBEAE5; background: rgba(219, 234, 229, 0.08); }
        .sc-tags :global(.sc-tag-link) { color: #DBEAE5; background: rgba(219, 234, 229, 0.13); box-shadow: inset 0 0 0 1px rgba(219, 234, 229, 0.2); }
        .sc-tags :global(.sc-tag-link:hover) { background: #DBEAE5; color: #010101; }
        .sc-tags :global(.sc-tech) { color: rgba(246, 247, 247, 0.6); box-shadow: inset 0 0 0 1px rgba(219, 234, 229, 0.16); }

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

        /* Tablette : deux colonnes, la dernière carte sur toute la largeur. */
        @media (max-width: 1080px) {
          .sc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sc-grid :global(.sc-cell), .sc-grid :global(.sc-cell-wide) { grid-column: span 1; }
          .sc-grid :global(.sc-cell:last-child) { grid-column: span 2; }
          /* Deux cartes côte à côte = deux bandeaux de même hauteur. */
          .sc-wide :global(.sc-band) { height: 272px; }
          .sc-grid :global(.sc-cell:last-child .sc-band) { height: 330px; }
        }
        /* Téléphone : une colonne, un bandeau un peu plus haut pour garder le détail. */
        @media (max-width: 700px) {
          .sc-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .sc-grid :global(.sc-cell:last-child) { grid-column: span 1; }
          .sc-card :global(.sc-band), .sc-wide :global(.sc-band) { height: 300px; }
          .sc-band-top { left: 20px; right: 20px; top: 20px; }
          .sc-body { padding: 18px 20px 22px; }
        }
      `}</style>
    </section>
  )
}
