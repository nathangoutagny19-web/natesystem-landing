'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import type { Lang } from '@/lib/i18n'

/**
 * CLIENT REVIEWS, one at a time with arrows (home, 13/12/2026).
 * Replaces the scrolling quote band on the home page (Nathan showed the
 * kargul.studio testimonials block). A small framed photo, not their big
 * portrait (« pas si gros la photo, faut pas qu'on copie tout »).
 *
 * VERBATIM AND SOURCED, same rule as components/home/Testimonials.tsx:
 * no rewording, a cut is marked « […] ». The strong part is a sentence the
 * person said, only set in a darker weight.
 *   - Zoltán Kis: written email of 28/10/2026, in English, two consecutive
 *     sentences (his dash becomes a comma). Never his « AI-powered » lines.
 *   - Catherine F., Chromosome: verbatims noted from the podcast, the two
 *     already published on the site, joined with « […] ». Signed with the
 *     company only, her role is not settled.
 *   - IUT de Saint-Étienne: transcript of the video of 28/10/2026, the two
 *     already published sentences. The testimonial was given without a
 *     name, so it is signed with the department.
 * Photos: crops of the photos already on the site, the client alone.
 * No Chartreux review: none was ever collected. Do not write one.
 */

type Part = { text: string; strong?: boolean }
type Review = {
  key: string
  photo: string
  name: Record<Lang, string>
  org: Record<Lang, string>
  quote: Record<Lang, Part[]>
}

const REVIEWS: Review[] = [
  {
    key: 'zoltan',
    photo: '/realisations/avis/zoltan-kis.jpg',
    name: { fr: 'Zoltán Kis', en: 'Zoltán Kis', hu: 'Kis Zoltán' },
    org: {
      fr: 'Vendéglátás Menedzsment, Budapest',
      en: 'Vendéglátás Menedzsment, Budapest',
      hu: 'Vendéglátás Menedzsment, Budapest',
    },
    quote: {
      en: [
        { text: 'I was genuinely amazed by both the speed and the depth of his understanding. And what impressed me even more was that ' },
        { text: 'he didn’t just build what I had asked for, he actually went beyond my expectations.', strong: true },
      ],
      fr: [
        { text: 'J’ai été sincèrement épaté par la rapidité et la profondeur de sa compréhension. Et ce qui m’a encore plus marqué, c’est qu’' },
        { text: 'il n’a pas seulement construit ce que je lui avais demandé, il est allé au-delà de mes attentes.', strong: true },
      ],
      hu: [
        { text: 'Őszintén lenyűgözött, milyen gyorsan és milyen mélyen megértett mindent. És ami még ennél is jobban meglepett: ' },
        { text: 'nem csak azt építette meg, amit kértem, hanem felül is múlta a várakozásaimat.', strong: true },
      ],
    },
  },
  {
    key: 'chromosome',
    photo: '/realisations/avis/catherine-chromosome.jpg',
    name: { fr: 'Catherine F.', en: 'Catherine F.', hu: 'Catherine F.' },
    org: { fr: 'Chromosome, Saint-Étienne', en: 'Chromosome, Saint-Étienne', hu: 'Chromosome, Saint-Étienne' },
    quote: {
      fr: [
        { text: 'On ne fait pas de l’outil numérique pour faire de l’outil numérique. On le met au service d’un problème de gestion. […] ' },
        { text: 'Avoir l’information quasiment en temps réel, c’est précieux dans une entreprise.', strong: true },
        { text: ' On peut anticiper et prendre les bonnes décisions.' },
      ],
      en: [
        { text: 'We don’t build digital tools for the sake of digital tools. We put them to work on a management problem. […] ' },
        { text: 'Having the information almost in real time is precious in a business.', strong: true },
        { text: ' You can anticipate and make the right decisions.' },
      ],
      hu: [
        { text: 'Nem a digitális eszköz kedvéért csinálunk digitális eszközt. Egy működési probléma megoldására használjuk. […] ' },
        { text: 'Szinte valós időben látni az információt felbecsülhetetlen egy vállalkozásban.', strong: true },
        { text: ' Előre lehet tervezni és jó döntéseket hozni.' },
      ],
    },
  },
  {
    key: 'iut',
    photo: '/realisations/avis/iut-saint-etienne.jpg',
    name: { fr: 'IUT de Saint-Étienne', en: 'IUT de Saint-Étienne', hu: 'IUT de Saint-Étienne' },
    org: {
      fr: 'Département Techniques de commercialisation',
      en: 'Sales and marketing department',
      hu: 'Kereskedelmi tanszék',
    },
    quote: {
      fr: [
        { text: 'Au fur et à mesure de l’élaboration de l’outil et de son test, Nathan a pu rajouter pas mal d’applications qui sont très utiles. […] ' },
        { text: 'Il est hyper sérieux, hyper réactif et force de proposition', strong: true },
        { text: ', et vous pouvez faire appel à lui en toute confiance.' },
      ],
      en: [
        { text: 'As the tool was being built and tested, Nathan was able to add quite a few features that are very useful. […] ' },
        { text: 'He is extremely serious, extremely responsive and full of ideas', strong: true },
        { text: ', and you can call on him with complete confidence.' },
      ],
      hu: [
        { text: 'Az eszköz kidolgozása és tesztelése során Nathan jó néhány nagyon hasznos funkcióval bővítette. […] ' },
        { text: 'Rendkívül komoly, rendkívül gyorsan reagál és tele van javaslatokkal', strong: true },
        { text: ', teljes bizalommal fordulhat hozzá.' },
      ],
    },
  },
]

/* Quote marks follow the page language; French gets non-breaking spaces. */
const MARKS: Record<Lang, [string, string]> = { fr: ['« ', ' »'], en: ['“', '”'], hu: ['„', '”'] }

const pad = (n: number) => String(n).padStart(2, '0')

export default function ClientReviews() {
  const { lang } = useLang()
  const d = makeD(lang)
  const [index, setIndex] = useState(0)
  const N = REVIEWS.length
  const go = (step: number) => setIndex((i) => (i + step + N) % N)
  const [open, close] = MARKS[lang]

  return (
    <section id="avis" className="cr">
      <div className="lx-wrap">
        <FadeUp>
          <div className="cr-head">
            <h2 className="lx-title cr-title">{d('Ce qu’ils en disent', 'What our clients say', 'Amit az ügyfeleink mondanak')}</h2>
            <div className="cr-nav">
              <span className="cr-count" aria-hidden="true">{pad(index + 1)} / {pad(N)}</span>
              <button type="button" className="cr-arrow" onClick={() => go(-1)} aria-label={d('Avis précédent', 'Previous review', 'Előző vélemény')}>
                <ArrowLeft size={20} strokeWidth={1.6} />
              </button>
              <button type="button" className="cr-arrow" onClick={() => go(1)} aria-label={d('Avis suivant', 'Next review', 'Következő vélemény')}>
                <ArrowRight size={20} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </FadeUp>

        {/* Every review sits in the same grid cell, so the block keeps the
            height of the longest one and nothing below jumps. */}
        <div className="cr-stage" aria-live="polite">
          {REVIEWS.map((r, i) => (
            <figure key={r.key} className={`cr-slide${i === index ? ' cr-on' : ''}`} aria-hidden={i === index ? undefined : true}>
              <div className="cr-frame">
                <div className="cr-photo">
                  <Image src={r.photo} alt={r.name[lang]} fill sizes="160px" style={{ objectFit: 'cover' }} />
                </div>
              </div>
              <div className="cr-body">
                <blockquote className="cr-quote">
                  {open}
                  {r.quote[lang].map((p, j) => (p.strong ? <strong key={j}>{p.text}</strong> : <span key={j}>{p.text}</span>))}
                  {close}
                </blockquote>
                <figcaption className="cr-sign">
                  <span className="cr-name">{r.name[lang]}</span>
                  <span className="cr-org">{r.org[lang]}</span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* The next section brings its own top margin. */
        .cr { padding: 0 24px 8px; }
        .cr-head {
          display: flex; align-items: flex-end; justify-content: space-between; gap: 24px;
          margin-bottom: clamp(36px, 4.5vw, 56px);
        }
        .cr-head :global(.cr-title) { font-size: clamp(30px, 3.4vw, 44px); max-width: none; }
        .cr-nav { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .cr-count {
          font-family: var(--font-mono); font-size: 11px; letter-spacing: 1.6px;
          color: var(--text-muted); margin-right: 14px;
        }
        .cr-arrow {
          width: 48px; height: 48px; display: inline-flex; align-items: center; justify-content: center;
          background: rgba(22, 35, 41, 0.06); color: var(--text); border: 0; border-radius: 0; cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }
        @media (hover: hover) { .cr-arrow:hover { background: #010101; color: #F6F7F7; } }
        .cr-arrow:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

        .cr-stage { display: grid; }
        .cr-slide {
          grid-area: 1 / 1; margin: 0;
          display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: clamp(32px, 5vw, 64px);
          align-items: start;
          opacity: 0; visibility: hidden; transform: translateX(14px);
          transition: opacity .45s ease, transform .45s ease, visibility 0s linear .45s;
        }
        .cr-on {
          opacity: 1; visibility: visible; transform: none;
          transition: opacity .45s ease, transform .45s ease, visibility 0s;
        }
        /* The small frame: a thin border around the photo. */
        .cr-frame { padding: 6px; border: 1px solid rgba(22, 35, 41, 0.14); }
        .cr-photo { position: relative; aspect-ratio: 1 / 1; overflow: hidden; background: #DBEAE5; }
        .cr-photo :global(img) { filter: grayscale(1) contrast(1.04); }

        .cr-body { max-width: 780px; }
        .cr-quote {
          margin: 0; font-family: var(--font-sans); font-weight: 300;
          font-size: clamp(19px, 1.9vw, 25px); line-height: 1.45; color: var(--text-muted);
        }
        .cr-quote :global(strong) { font-weight: 500; color: var(--text); }
        .cr-sign { display: flex; flex-direction: column; gap: 4px; margin-top: clamp(24px, 3vw, 36px); }
        .cr-name { font-size: 16px; font-weight: 500; color: var(--text); }
        .cr-org { font-size: 14px; font-weight: 300; color: var(--text-muted); }

        @media (max-width: 640px) {
          .cr { padding: 0 20px 8px; }
          .cr-head { align-items: center; }
          .cr-count { display: none; }
          .cr-arrow { width: 44px; height: 44px; }
          .cr-slide { grid-template-columns: 1fr; gap: 22px; }
          .cr-frame { width: 92px; padding: 4px; }
          .cr-quote { font-size: 18px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cr-slide, .cr-on { transition: none; transform: none; }
        }
      `}</style>
    </section>
  )
}
