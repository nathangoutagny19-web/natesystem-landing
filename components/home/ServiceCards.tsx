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
 * (components/home/iso). Deuxième version du 13/12 au soir, après « eux ça
 * fait joli et esthétique, moi ça fait robot » : trois ou quatre grands
 * objets au trait, côtés hachurés, un seul aplat blanc, plus aucune
 * micro-étiquette (style dans iso/line.tsx). Une seule rangée d'étiquettes
 * par carte, catégories puis technologies, comme sur kargul.studio.
 *
 * Les textes (13/12/2026 au soir, sur le modèle de Kargul) : la douleur
 * d'abord, prise dans ce qu'on entend en appel (PainsAnswers), puis ce qu'on
 * construit. Aucun chiffre. Le logiciel : « vous tordez votre orga pour votre
 * software, nous on fait le software qui s'adapte à votre orga » (Nathan).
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
      fr: 'Vous tordez votre organisation pour rentrer dans un logiciel du marché, et ça se paie : ressaisies, tableurs à côté, extras jamais facturés. On construit le logiciel qui s’adapte à votre façon de travailler.',
      en: 'You bend your business to fit off-the-shelf software, and it costs you: retyping, side spreadsheets, extras that never get invoiced. We build the software that adapts to the way you work.',
      hu: 'A vállalkozását egy dobozos szoftverhez igazítja, és ennek ára van: újragépelés, mellékes táblázatok, soha ki nem számlázott extrák. Mi olyan szoftvert építünk, amely az Ön munkamódjához igazodik.',
    },
    cats: [
      { label: { fr: 'Plateformes', en: 'Platforms', hu: 'Platformok' }, page: 'platforms' },
      { label: { fr: 'Devis et factures', en: 'Quotes and invoices', hu: 'Ajánlatok és számlák' } },
      { label: { fr: 'Planning', en: 'Schedule', hu: 'Beosztás' } },
      { label: { fr: 'Relevés propriétaires', en: 'Owner statements', hu: 'Tulajdonosi kimutatások' } },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
  },
  {
    key: 'apps',
    page: 'apps',
    name: { fr: 'Applications', en: 'Apps', hu: 'Alkalmazások' },
    text: {
      fr: 'Qui est passé, quand, et est-ce que c’est fini ? Aujourd’hui, vous l’apprenez par téléphone ou par le client. Avec l’app, l’équipe voit sa journée et coche ce qui est fait, photo à l’appui.',
      en: 'Who went, when, and is it done? Today you find out by phone, or from the client. With the app, the team sees their day and ticks off what’s done, with a photo.',
      hu: 'Ki járt ott, mikor, és elkészült-e? Ma ezt telefonon tudja meg, vagy az ügyféltől. Az alkalmazással a csapat látja a napját, és fotóval kipipálja, ami elkészült.',
    },
    cats: [
      { label: { fr: 'App de l’équipe', en: 'Team app', hu: 'Csapat app' } },
      { label: { fr: 'Téléphone et ordinateur', en: 'Mobile and desktop', hu: 'Telefon és számítógép' } },
      { label: { fr: 'Photos', en: 'Photos', hu: 'Fotók' } },
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Supabase'],
  },
  {
    key: 'ai',
    name: { fr: 'IA intégrée', en: 'Built-in AI', hu: 'Beépített MI' },
    text: {
      fr: 'Des messages qui attendent des jours, des devis recopiés à la main. L’IA lit chaque message, le range dans le bon dossier et prépare le devis. Une personne relit, rien ne part sans votre accord.',
      en: 'Messages that wait for days, quotes retyped by hand. The AI reads each message, files it in the right place and prepares the quote. A person reviews, nothing goes out without your OK.',
      hu: 'Napokig váró üzenetek, kézzel újragépelt ajánlatok. Az MI elolvas minden üzenetet, a helyére teszi, és előkészíti az ajánlatot. Egy ember átnézi, semmi sem megy ki az Ön jóváhagyása nélkül.',
    },
    cats: [
      { label: { fr: 'Messages lus et rangés', en: 'Messages read and filed', hu: 'Feldolgozott üzenetek' } },
      { label: { fr: 'Devis préparés', en: 'Quotes prepared', hu: 'Előkészített ajánlatok' } },
      { label: { fr: 'Factures vérifiées', en: 'Invoices checked', hu: 'Ellenőrzött számlák' } },
    ],
    stack: ['Claude', 'Anthropic API', 'TypeScript'],
  },
  {
    key: 'websites',
    page: 'websites',
    wide: true,
    name: { fr: 'Sites complets', en: 'Full websites', hu: 'Teljes weboldalak' },
    text: {
      fr: 'Les demandes arrivent par le site, WhatsApp et l’e-mail, et certaines dorment dans une boîte que personne ne regarde. On construit le site complet, en plusieurs langues, relié à votre logiciel : chaque demande arrive dans l’outil.',
      en: 'Requests come in through the website, WhatsApp and email, and some sit in an inbox nobody checks. We build the complete website, in several languages, connected to your software: every request lands in the tool.',
      hu: 'A kérések a weboldalon, WhatsAppon és e-mailben érkeznek, és némelyik egy olyan postafiókban vár, amelyet senki sem néz. Mi a teljes weboldalt építjük, több nyelven, a szoftveréhez kötve: minden kérés az eszközbe érkezik.',
    },
    cats: [
      { label: { fr: 'Plusieurs langues', en: 'Multilingual', hu: 'Többnyelvű' } },
      { label: { fr: 'Référencement', en: 'SEO', hu: 'Keresőoptimalizálás' } },
      { label: { fr: 'Relié au logiciel', en: 'Connected to your software', hu: 'Összekötve a szoftverrel' } },
      { label: { fr: 'Visualisation 3D', en: '3D visualization', hu: '3D vizualizáció' }, page: '3d' },
    ],
    stack: ['Next.js', 'Tailwind', 'Three.js', 'Vercel'],
  },
  {
    key: 'branding',
    page: 'branding',
    wide: true,
    name: { fr: 'Branding', en: 'Branding', hu: 'Arculattervezés' },
    text: {
      fr: 'Un logo d’un côté, un site d’un autre, des devis sous Word : d’un support à l’autre, votre maison ne se ressemble plus. Un designer de marque dessine votre identité, et le studio l’applique à votre site et à vos outils.',
      en: 'A logo here, a website there, quotes in Word: from one place to the next, your business stops looking like itself. A brand designer draws your identity, and the studio applies it to your website and your tools.',
      hu: 'Egy logó itt, egy weboldal ott, ajánlatok Wordben: felületről felületre a vállalkozása már nem hasonlít önmagára. Egy márkatervező megrajzolja az arculatát, a stúdió pedig alkalmazza a weboldalán és az eszközeiben.',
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

/* Chaque dessin porte son propre cadrage (son emprise, plus la marge du
   soulèvement au survol) ; ses lignes de construction débordent jusqu'aux
   bords du bandeau. */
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
          {/* L'en-tête, sur le modèle de kargul.studio (Nathan, 13/12/2026 au soir :
              « trop gros, et des trucs écrits pour rien dire ») : un titre court,
              une ligne, plus de surtitre ni de lien vers l'audit. Sur la page
              /services, le H1 garde « Ce que nous construisons ». */}
          <div className="sc-head">
            <Title className="lx-title sc-title">
              {heading === 'h1' ? d('Ce que nous construisons', 'What we build', 'Amit építünk') : d('Services', 'Services', 'Szolgáltatások')}
            </Title>
            <p className="lx-lead sc-lead">
              {d(
                'Logiciels, applications, sites et branding, construits sur mesure et à vous.',
                'Software, apps, websites and branding, built to measure and yours.',
                'Szoftverek, alkalmazások, weboldalak és arculat: egyedi fejlesztés, és az Öné.'
              )}
            </p>
          </div>
        </FadeUp>

        <div className="sc-grid">
          {FAMILIES.map((f, i) => (
            <FadeUp key={f.key} delay={0.05 * (i % 3)} className={f.wide ? 'sc-cell sc-cell-wide' : 'sc-cell'}>
              <article className={`sc-card${f.wide ? ' sc-wide' : ''}`}>
                {/* Le bandeau : le titre en haut à gauche, le dessin dessous.
                    Tout le bandeau mène à la page (ou à l'audit pour l'IA). */}
                <Link href={f.page ? pageHref(f.page, lang) : localizedHref('/services/audit', lang)} className="sc-band">
                  <h3 className="sc-name">
                    {f.name[lang]} <span className="sc-arrow" aria-hidden="true">→</span>
                  </h3>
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
                    {f.stack.map((t) => (
                      <li key={t}><span className="sc-tag">{t}</span></li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      <style jsx>{`
        .sc { padding: clamp(80px, 9vw, 120px) 24px; }
        .sc-compact { padding-top: 0; }
        .sc-page { padding-top: clamp(150px, 18vw, 200px); }
        .sc-wrap { max-width: 1240px; margin: 0 auto; }
        .sc-head { text-align: center; max-width: 760px; margin: 0 auto; }
        .sc-head :global(.lx-title) { max-width: none; margin: 0 auto; }
        .sc-lead { margin-left: auto; margin-right: auto; }
        .sc:not(.sc-page) .sc-head :global(.sc-title) { font-size: clamp(30px, 3.2vw, 42px); }
        .sc-head .sc-lead { margin-top: 14px; font-size: 16px; }
        /* La grille (13/12/2026, gabarit Kargul, puis « plus petit, plus clair ») :
           trois cartes puis deux larges, sur 1100 px ; cartes gris-bleu plus
           claires que le fond, bandeau = titre + dessin, puis le texte et une
           rangée d'étiquettes. */
        .sc-grid {
          margin: clamp(40px, 5vw, 56px) auto 0; max-width: 1100px;
          display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 20px;
        }
        .sc-grid :global(.sc-cell) { grid-column: span 2; display: flex; }
        .sc-grid :global(.sc-cell-wide) { grid-column: span 3; }
        .sc-card { width: 100%; display: flex; flex-direction: column; background: #162329; }
        .sc-card :global(.sc-band) {
          position: relative; display: block; height: 236px; overflow: hidden;
          text-decoration: none; color: inherit;
        }
        .sc-wide :global(.sc-band) { height: 250px; }
        .sc-card :global(.sc-band:focus-visible) { outline: 1px solid #DBEAE5; outline-offset: -1px; }
        .sc-name {
          position: absolute; z-index: 1; top: 22px; left: 24px; right: 24px; margin: 0;
          font-family: var(--font-serif); font-weight: 300; font-size: 22px; line-height: 1.2; color: #F6F7F7;
        }
        /* Plus de « Le détail → » : la flèche n'apparaît qu'au survol du bandeau. */
        .sc-arrow { display: inline-block; margin-left: 2px; opacity: 0; transform: translateX(-4px); transition: opacity 0.25s, transform 0.25s; }
        .sc-card :global(.sc-band:hover) .sc-arrow, .sc-card :global(.sc-band:focus-visible) .sc-arrow { opacity: 0.8; transform: none; }
        .sc-vis { position: absolute; top: 58px; right: 16px; bottom: 12px; left: 16px; display: block; }
        .sc-vis :global(svg) { display: block; width: 100%; height: 100%; }
        .sc-body { flex: 1; display: flex; flex-direction: column; padding: 6px 24px 24px; }
        .sc-text { margin: 0; font-size: 15px; font-weight: 300; line-height: 1.65; color: rgba(246, 247, 247, 0.72); }
        /* Une seule rangée d'étiquettes, catégories puis technologies, en bas de la carte. */
        .sc-tags { list-style: none; margin: auto 0 0; padding: 20px 0 0; display: flex; flex-wrap: wrap; gap: 6px; }
        .sc-tags :global(.sc-tag), .sc-tags :global(.sc-tag-link) {
          display: inline-flex; gap: 6px; align-items: center;
          font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
          padding: 8px 11px; text-decoration: none; color: #F6F7F7; background: #0C1215;
        }
        .sc-tags :global(.sc-tag-link:hover) { background: #DBEAE5; color: #010101; }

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
          .sc-wide :global(.sc-band) { height: 236px; }
          .sc-grid :global(.sc-cell:last-child .sc-band) { height: 250px; }
        }
        /* Téléphone : une colonne, un bandeau un peu plus haut pour garder le détail. */
        @media (max-width: 700px) {
          .sc-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
          .sc-grid :global(.sc-cell:last-child) { grid-column: span 1; }
          .sc-card :global(.sc-band), .sc-wide :global(.sc-band), .sc-grid :global(.sc-cell:last-child .sc-band) { height: 264px; }
          .sc-name { left: 20px; right: 20px; top: 20px; }
          .sc-body { padding: 6px 20px 22px; }
        }
      `}</style>
    </section>
  )
}
