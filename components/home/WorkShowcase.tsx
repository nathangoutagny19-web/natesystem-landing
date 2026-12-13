'use client'

import Image from 'next/image'
import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { BUILD_LIST } from '@/lib/capabilities'
import { PILLARS } from '@/lib/pillars'
import { localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'

/**
 * RECENT WORK (13 December 2026), between Services and the case studies on
 * the home page. Modelled on kargul.studio's "recent work": one large card per
 * product, the screen centred in its panel on one side, the name, two short
 * paragraphs, tags and a full-width button on the other, sides alternating.
 *
 * Three cards, three facets: a website, a CRM, a client journey. Nathan,
 * 13/12/2026: « trop de photos », so no more than that, and products only
 * (no portrait photo).
 * - Real client work is named with Nathan's go (13/12/2026): public websites
 *   only, never an internal screen or client data.
 * - The CRM is the studio's demo (invented brand, sample data), labelled as a
 *   demo on the visual itself.
 * Texts open on the pain, then say what the screen does, and only describe
 * what can be seen on it.
 */

type L3 = Record<Lang, string>
type Shot = { src: { fr: string; en: string }; alt: L3 }

type Item = {
  key: string
  kicker: L3
  name: L3
  pain: L3
  does: L3
  tags: L3[]
  cta: L3
  href: L3
  caption: L3
  /** The screen, in a browser window. `ratio` is the capture's width / height. */
  browser: Shot & { host?: string; ratio: string }
  /** An optional phone over the bottom right corner of the browser. */
  phone?: Shot
}

const t = (fr: string, en: string, hu: string): L3 => ({ fr, en, hu })
const same = (s: string): L3 => ({ fr: s, en: s, hu: s })
const both = (s: string) => ({ fr: s, en: s })

/* Page links, per language. Capability and pillar pages have FR and EN paths
   (HU visitors get the EN page); case studies go through localizedHref. */
const cap = (key: string): L3 => {
  const p = BUILD_LIST.find((b) => b.key === key)!.path
  return { fr: p.fr, en: p.en, hu: p.en }
}
const pillar = (key: string): L3 => {
  const p = PILLARS.find((x) => x.key === key)!.path
  return { fr: p.fr, en: p.en, hu: p.en }
}
const caseStudy = (slug: string): L3 => ({
  fr: localizedHref(`/case-studies/${slug}`, 'fr'),
  en: localizedHref(`/case-studies/${slug}`, 'en'),
  hu: localizedHref(`/case-studies/${slug}`, 'hu'),
})

const NEW_SITE = t('Nouveau site · mise en ligne en cours', 'New website · launch in progress', 'Új weboldal · indulás folyamatban')

const ITEMS: Item[] = [
  {
    key: 'wy',
    kicker: t('Site internet · Wandering Yacht', 'Website · Wandering Yacht', 'Weboldal · Wandering Yacht'),
    name: t('Un site en huit langues pour une société de yachting', 'An eight-language website for a yachting company', 'Nyolcnyelvű weboldal egy jachtcégnek'),
    pain: t(
      'Un propriétaire de yacht qui découvre la société doit comprendre vite ce qu’elle fera pour son bateau, et à qui il aura affaire.',
      'A yacht owner discovering the company needs to grasp quickly what it will do for the boat, and who they will deal with.',
      'Egy jachttulajdonosnak, aki most ismeri meg a céget, gyorsan meg kell értenie, mit tesz majd a hajójáért, és kivel lesz dolga.'
    ),
    does: t(
      'Le site raconte son parcours étape par étape, des papiers au plan de gestion, et présente toute l’équipe et les bureaux avec leur heure locale. En huit langues.',
      'The site walks through the owner’s path step by step, from paperwork to the management plan, and shows the whole team and the offices with their local time. In eight languages.',
      'Az oldal lépésről lépésre végigvezet a tulajdonos útján, a papírmunkától a kezelési tervig, és bemutatja a teljes csapatot és az irodákat a helyi idővel. Nyolc nyelven.'
    ),
    tags: [t('Site internet', 'Website', 'Weboldal'), t('8 langues', '8 languages', '8 nyelv'), same('Next.js')],
    cta: t('Voir l’étude de cas', 'See the case study', 'Az esettanulmány'),
    href: caseStudy('yacht-management-company-tivat'),
    caption: NEW_SITE,
    browser: {
      src: both('/realisations/sites/wandering-yacht-home.jpg'),
      alt: t('Le nouveau site de Wandering Yacht, page d’accueil', 'Wandering Yacht’s new website, home page', 'A Wandering Yacht új weboldala, nyitóoldal'),
      ratio: '2160 / 1230',
    },
  },
  {
    key: 'office',
    kicker: t('CRM et logiciel métier · démo', 'CRM and business software · demo', 'CRM és üzleti szoftver · demó'),
    name: t('Le bureau d’une conciergerie de villas', 'The office of a villa concierge company', 'Egy villakoncierge-cég irodája'),
    pain: t(
      'Chaque matin, vous ouvrez le planning, les e-mails, WhatsApp et le tableur des paiements pour savoir ce qui brûle.',
      'Every morning you open the schedule, the inbox, WhatsApp and the payments spreadsheet to find out what is on fire.',
      'Minden reggel megnyitja a beosztást, az e-maileket, a WhatsAppot és a fizetési táblázatot, hogy kiderüljön, mi ég.'
    ),
    does: t(
      'L’écran du matin ne montre que ce qui a besoin de vous : un paiement en retard, un prestataire pas encore confirmé. Le reste, l’équipe l’a en main, et chacun voit sa journée sur son téléphone.',
      'The morning screen shows only what needs you: a late payment, a supplier who has not confirmed yet. The team has the rest in hand, and everyone sees their day on their phone.',
      'A reggeli képernyő csak azt mutatja, amihez Ön kell: egy késő fizetést, egy még vissza nem igazolt szolgáltatót. A többit a csapat intézi, és mindenki a telefonján látja a napját.'
    ),
    tags: [t('CRM', 'CRM', 'CRM'), t('App de l’équipe', 'Team app', 'Csapat-app'), same('Next.js'), same('TypeScript')],
    cta: t('Voir le logiciel métier', 'See business software', 'Tovább az üzleti szoftverhez'),
    href: cap('software'),
    caption: t('Démo · données fictives', 'Demo · sample data', 'Demó · fiktív adatok'),
    browser: {
      src: { fr: '/showcase/software-fr.jpg', en: '/showcase/software-en.jpg' },
      alt: t('Logiciel métier : l’écran du matin, démo', 'Business software: the morning screen, demo', 'Üzleti szoftver: a reggeli képernyő, demó'),
      host: 'app.demeures-cimes.demo',
      ratio: '2160 / 1230',
    },
    phone: {
      src: { fr: '/showcase/hotel-fr.jpg', en: '/showcase/hotel-en.jpg' },
      alt: t('Application de l’équipe : la journée d’une gouvernante, démo', 'Team app: a housekeeper’s day, demo', 'Csapat-app: egy gondnok napja, demó'),
    },
  },
  {
    key: 'dy',
    kicker: t('Parcours client · Dubrovnik Yachting', 'Client journey · Dubrovnik Yachting', 'Ügyfélút · Dubrovnik Yachting'),
    name: t('Une semaine de charter, chiffrée en direct', 'A charter week, priced live', 'Egy charterhét, élőben kiárazva'),
    pain: t(
      'En charter, le client découvre souvent le vrai prix après coup : transit log, taxe de séjour, skipper, extras.',
      'In charter, clients often find out the real price afterwards: transit log, tourist tax, skipper, extras.',
      'Charternél az ügyfél gyakran csak utólag tudja meg a valódi árat: transit log, idegenforgalmi adó, skipper, extrák.'
    ),
    does: t(
      'Sur le site, il choisit le bateau, la semaine, le nombre d’invités et ses extras, et voit le total tout de suite, caution à part. L’équipe vérifie le bateau dans Booking Manager et confirme par e-mail.',
      'On the site, they pick the boat, the week, the number of guests and the extras, and see the total straight away, deposit apart. The team checks the boat in Booking Manager and confirms by email.',
      'Az oldalon kiválasztja a hajót, a hetet, a vendégek számát és az extrákat, és azonnal látja a végösszeget, a kaució külön. A csapat a Booking Managerben ellenőrzi a hajót, és e-mailben visszaigazol.'
    ),
    tags: [t('Réservation', 'Booking', 'Foglalás'), same('Booking Manager'), same('Next.js')],
    cta: t('Voir le logiciel de charter', 'See charter software', 'Tovább a charterszoftverhez'),
    href: pillar('charter'),
    caption: NEW_SITE,
    browser: {
      src: both('/realisations/sites/dubrovnik-yachting-charter.jpg'),
      alt: t('Site de Dubrovnik Yachting : le choix du bateau, de la semaine et le total', 'Dubrovnik Yachting website: choosing the boat, the week and the total', 'A Dubrovnik Yachting oldala: hajó, hét és végösszeg kiválasztása'),
      ratio: '1781 / 1230',
    },
  },
]

export default function WorkShowcase() {
  const { lang } = useLang()
  const d = makeD(lang)
  const pick = (s: { fr: string; en: string }) => (lang === 'fr' ? s.fr : s.en)

  return (
    <section id="travaux-recents" className="ws v3-night">
      <div className="ws-wrap">
        <FadeUp>
          <div className="ws-head">
            <h2 className="lx-title ws-title">{d('Travaux récents', 'Recent work', 'Legutóbbi munkáink')}</h2>
            <p className="lx-lead ws-lead">
              {d(
                'Un site, un CRM, un parcours client : des projets clients, et une démo à données fictives, signalée comme telle.',
                'A website, a CRM, a client journey: client projects, and a demo with sample data, labelled as such.',
                'Egy weboldal, egy CRM, egy ügyfélút: ügyfélprojektek és egy fiktív adatokkal készült demó, így is jelölve.'
              )}
            </p>
          </div>
        </FadeUp>

        <div className="ws-list">
          {ITEMS.map((it, i) => (
            <FadeUp key={it.key}>
              <article className={`ws-card${i % 2 === 1 ? ' ws-flip' : ''}`}>
                <div className={`ws-vis ws-vis-${it.key}`}>
                  {/* The stage holds the browser, centred, and the phone over its corner. */}
                  <div className={`ws-stage${it.phone ? ' ws-stage-phone' : ''}`}>
                    <div className="ws-browser">
                      <div className="ws-bar" aria-hidden="true">
                        <span className="ws-dot" />
                        <span className="ws-dot" />
                        <span className="ws-dot" />
                        {it.browser.host && <span className="ws-host">{it.browser.host}</span>}
                      </div>
                      <div className="ws-screen" style={{ aspectRatio: it.browser.ratio }}>
                        <Image
                          src={pick(it.browser.src)}
                          alt={it.browser.alt[lang]}
                          fill
                          sizes="(max-width: 900px) 92vw, 620px"
                          style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        />
                      </div>
                    </div>
                    {it.phone && (
                      <div className="ws-phone">
                        <div className="ws-phone-screen">
                          <Image
                            src={pick(it.phone.src)}
                            alt={it.phone.alt[lang]}
                            fill
                            sizes="180px"
                            style={{ objectFit: 'cover', objectPosition: 'top' }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="ws-cap">{it.caption[lang]}</span>
                </div>

                <div className="ws-body">
                  <span className="ws-kicker">{it.kicker[lang]}</span>
                  <h3 className="ws-name">{it.name[lang]}</h3>
                  <p className="ws-text">{it.pain[lang]}</p>
                  <p className="ws-text">{it.does[lang]}</p>
                  <ul className="ws-tags">
                    {it.tags.map((tag) => (
                      <li key={tag.en}>{tag[lang]}</li>
                    ))}
                  </ul>
                  <Link href={it.href[lang]} className="ws-btn">
                    {it.cta[lang]} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* Dark like the Services grid above it, then the brand gradient fades
           into the light case studies in the bottom margin, where there is no
           text any more. */
        .ws {
          padding: clamp(8px, 1vw, 16px) 24px clamp(190px, 18vw, 240px);
          background: #010101 linear-gradient(180deg,
            #010101 0, #010101 calc(100% - 200px),
            #162329 calc(100% - 150px), #3D616D calc(100% - 100px),
            #8DA9AD calc(100% - 52px), var(--bg) 100%);
        }
        .ws-wrap { max-width: 1240px; margin: 0 auto; }
        .ws-head { text-align: center; max-width: 760px; margin: 0 auto; }
        .ws-head :global(.lx-title) { max-width: none; margin: 0 auto; }
        .ws-title { font-size: clamp(30px, 3.2vw, 42px); }
        .ws-lead { margin: 14px auto 0; font-size: 16px; max-width: 600px; }

        .ws-list {
          max-width: 1100px; margin: clamp(40px, 5vw, 56px) auto 0;
          display: flex; flex-direction: column; gap: 20px;
        }
        .ws-card {
          display: grid; grid-template-columns: minmax(0, 1.22fr) minmax(0, 1fr);
          background: #162329; padding: 12px;
        }
        .ws-flip { grid-template-columns: minmax(0, 1fr) minmax(0, 1.22fr); }
        .ws-flip .ws-vis { order: 2; }

        /* The panel: a slice of the brand gradient, the screen centred in it,
           whole, with the same margin all around. */
        .ws-vis {
          position: relative; display: flex; align-items: center; justify-content: center;
          padding: clamp(36px, 4.5vw, 56px) clamp(28px, 4vw, 48px);
          background: linear-gradient(155deg, #3D616D 0%, #5E8189 48%, #8DA9AD 100%);
        }
        .ws-vis-wy { background: linear-gradient(155deg, #162329 0%, #27414b 50%, #5E8189 100%); }
        .ws-vis-dy { background: linear-gradient(155deg, #27414b 0%, #3D616D 55%, #6F9097 100%); }

        .ws-stage { position: relative; width: 100%; }
        /* With a phone, the browser leaves room on the right for it. */
        .ws-stage-phone { padding-right: 9%; }

        .ws-browser {
          position: relative; width: 100%;
          border-radius: 10px; overflow: hidden; background: #131F24;
          box-shadow: 0 0 0 1px rgba(1, 1, 1, 0.18), 0 40px 80px -30px rgba(1, 1, 1, 0.7);
          transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .ws-card:hover .ws-browser { transform: translateY(-6px); }
        .ws-bar { display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 12px; background: #131F24; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
        .ws-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); }
        .ws-host {
          margin-left: 14px; padding: 2px 12px; border-radius: 4px; background: rgba(255, 255, 255, 0.06);
          font-family: var(--font-sans); font-size: 10.5px; letter-spacing: 0.2px; color: rgba(246, 247, 247, 0.6);
        }
        .ws-screen { position: relative; width: 100%; background: #EDF2F1; }

        .ws-phone {
          position: absolute; right: 0; bottom: -8%; width: 24%;
          padding: 5px; border-radius: 26px; background: #010101;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 40px 70px -24px rgba(1, 1, 1, 0.8);
          transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .ws-card:hover .ws-phone { transform: translateY(-10px); }
        .ws-phone-screen { position: relative; width: 100%; aspect-ratio: 1170 / 2280; border-radius: 21px; overflow: hidden; background: #EDF2F1; }

        /* Every visual says what it is, on the visual itself. */
        .ws-cap {
          position: absolute; left: 12px; bottom: 12px; z-index: 2;
          padding: 6px 10px; background: rgba(1, 1, 1, 0.72);
          font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
          color: rgba(246, 247, 247, 0.82);
        }

        /* The text, centred in the height of the card. */
        .ws-body {
          display: flex; flex-direction: column; align-items: flex-start; justify-content: center;
          padding: clamp(28px, 3.4vw, 48px) clamp(20px, 3vw, 44px);
        }
        .ws-kicker {
          font-family: var(--font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase; color: rgba(246, 247, 247, 0.5);
        }
        .ws-name {
          margin: 12px 0 0; font-family: var(--font-serif); font-weight: 300;
          font-size: clamp(24px, 2.4vw, 30px); line-height: 1.18; letter-spacing: -0.01em; color: #F6F7F7;
        }
        .ws-text { margin: 16px 0 0; font-size: 15px; line-height: 1.65; color: rgba(246, 247, 247, 0.72); }
        .ws-text + .ws-text { margin-top: 12px; }
        .ws-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 24px 0 28px; padding: 0; }
        .ws-tags li {
          padding: 8px 11px; background: #0C1215; color: #F6F7F7;
          font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
        }
        .ws-body :global(.ws-btn) {
          align-self: stretch;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          height: 52px; padding: 0 20px;
          background: #0C1215; border: 1px solid rgba(246, 247, 247, 0.12);
          font-family: var(--font-sans); font-size: 14px; font-weight: 500; color: #F6F7F7; text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .ws-body :global(.ws-btn:hover) { background: #DBEAE5; color: #010101; }

        @media (max-width: 900px) {
          .ws-card, .ws-flip { grid-template-columns: minmax(0, 1fr); padding: 10px; }
          .ws-flip .ws-vis { order: 0; }
          .ws-vis { padding: 26px 18px 56px; }
          .ws-phone { border-radius: 18px; padding: 3px; }
          .ws-phone-screen { border-radius: 15px; }
          .ws-body { padding: 22px 14px 14px; }
          .ws-tags { margin-bottom: 22px; }
          .ws-cap { left: 8px; bottom: 8px; padding: 5px 8px; font-size: 9.5px; }
        }
        @media (max-width: 560px) {
          .ws { padding-left: 16px; padding-right: 16px; }
          .ws-lead { font-size: 15px; }
          .ws-text { font-size: 14.5px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ws-browser, .ws-phone { transition: none; }
          .ws-card:hover .ws-browser, .ws-card:hover .ws-phone { transform: none; }
        }
      `}</style>
    </section>
  )
}
