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
 * product, the bare screen inset in a dark panel on one side, the name, two short
 * paragraphs, tags and a full-width button on the other, sides alternating.
 *
 * Five cards, five facets: business software (Chartreux), a website (WY),
 * an audit platform (Zoltán), a client journey (DY), a CRM (demo). Products
 * only, no portrait photo (Nathan, 13/12/2026: « trop de photos », then
 * « un screenshot de la plateforme pour Chartreux et un pour Zoltán »).
 * Chartreux is shown from its demo copy (invented employees and figures), group view; Zoltán's
 * screen is a real audit with the establishment's name blurred.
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
  /** The screen, shown bare in the panel. */
  browser: Shot
  /** An optional phone screen over the bottom right of the panel. */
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
    key: 'chartreux',
    kicker: t('Logiciel métier · Institut des Chartreux', 'Business software · Institut des Chartreux', 'Üzleti szoftver · Institut des Chartreux'),
    name: t('Les heures de tout le groupe, contrôlées avant la paie', 'Hours across the whole group, checked before payroll', 'Az egész csoport munkaórái, bérszámfejtés előtt ellenőrizve'),
    pain: t(
      'Les heures des équipes vivaient dans neuf tableurs, un par établissement. Entre le badge et la fiche de paie, il y avait quinze étapes.',
      'The teams’ hours lived in nine spreadsheets, one per school. Between the badge and the payslip, there were fifteen steps.',
      'A csapatok munkaórái kilenc táblázatban éltek, intézményenként egyben. A belépőkártya és a bérpapír között tizenöt lépés volt.'
    ),
    does: t(
      'Chacun pointe sur une tablette avec son code. La direction voit le planning et les heures de la semaine, avec une alerte au-delà de 48 heures, et exporte la paie prête pour le comptable : 40 h par mois rendues à l’équipe.',
      'Everyone clocks in on a tablet with their code. Management sees the week’s rota and hours, with an alert past 48 hours, and exports payroll ready for the accountant: 40 hours a month given back to the team.',
      'Mindenki a saját kódjával jelentkezik be egy tableten. A vezetés látja a heti beosztást és az órákat, 48 óra felett figyelmeztetéssel, és a könyvelőnek kész bérexportot küld: havi 40 óra visszaadva a csapatnak.'
    ),
    tags: [t('Heures et paie', 'Hours and payroll', 'Munkaidő és bér'), t('Tablette', 'Tablet', 'Tablet'), same('Next.js')],
    cta: t('Voir l’étude de cas', 'See the case study', 'Az esettanulmány'),
    href: caseStudy('institut-des-chartreux'),
    caption: t('Copie de démo · données fictives', 'Demo copy · sample data', 'Demó másolat · fiktív adatok'),
    browser: {
      src: both('/realisations/plateformes/chartreux-vue-groupe.jpg'),
      alt: t('Logiciel des Chartreux : la vue de la direction du groupe, heures de la semaine par établissement, copie de démo', 'Chartreux software: the group management view, the week’s hours by school, demo copy', 'A Chartreux szoftvere: a csoportvezetés nézete, heti órák intézményenként, demó másolat'),
    },
  },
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
    caption: t('Site en ligne · wanderingyacht.com', 'Live website · wanderingyacht.com', 'Élő weboldal · wanderingyacht.com'),
    browser: {
      src: both('/realisations/sites/wandering-yacht-hero-yacht.jpg'),
      alt: t('Le nouveau site de Wandering Yacht, page d’accueil', 'Wandering Yacht’s new website, home page', 'A Wandering Yacht új weboldala, nyitóoldal'),
    },
  },
  {
    key: 'zoltan',
    kicker: t('Plateforme d’audit · Vendéglátás Menedzsment', 'Audit platform · Vendéglátás Menedzsment', 'Auditplatform · Vendéglátás Menedzsment'),
    name: t('Des audits qui prenaient des mois, dans un seul système', 'Audits that took months, in one system', 'Hónapokig tartó auditok, egyetlen rendszerben'),
    pain: t(
      'Kis Zoltán audite des établissements à Budapest. Chaque rapport passait par des tableurs Excel complexes et des mois de travail.',
      'Kis Zoltán audits establishments in Budapest. Every report went through complex Excel spreadsheets and months of work.',
      'Kis Zoltán budapesti vendéglátóhelyeket auditál. Minden riport bonyolult Excel-táblázatokon és hónapokig tartó munkán ment át.'
    ),
    does: t(
      'Le système évalue environ 280 indicateurs et plus de 700 points d’audit, et une IA rédige un premier jet des commentaires. Zoltán relit le rapport, puis le reprend avec chaque client.',
      'The system scores about 280 indicators and over 700 audit points, and an AI drafts the comments. Zoltán reviews the report, then goes through it with each client.',
      'A rendszer mintegy 280 mutatót és több mint 700 auditpontot értékel, a megjegyzések első változatát pedig egy MI írja meg. Zoltán átnézi a riportot, majd minden ügyféllel végigveszi.'
    ),
    tags: [t('Audit', 'Audit', 'Audit'), t('IA intégrée', 'Built-in AI', 'Beépített MI'), same('Next.js'), same('Supabase')],
    cta: t('Voir l’étude de cas', 'See the case study', 'Az esettanulmány'),
    href: caseStudy('conseil-b2b-budapest'),
    caption: t('Écran réel · établissement anonymisé', 'Real screen · establishment anonymised', 'Valódi képernyő · anonimizált egység'),
    browser: {
      src: both('/realisations/plateformes/vendeglatas-audit.jpg'),
      alt: t('Plateforme d’audit de Vendéglátás Menedzsment : le score d’un établissement anonymisé', 'Vendéglátás Menedzsment audit platform: the score of an anonymised establishment', 'A Vendéglátás Menedzsment auditplatformja: egy anonimizált egység pontszáma'),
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
    },
    phone: {
      src: { fr: '/showcase/hotel-fr.jpg', en: '/showcase/hotel-en.jpg' },
      alt: t('Application de l’équipe : la journée d’une gouvernante, démo', 'Team app: a housekeeper’s day, demo', 'Csapat-app: egy gondnok napja, demó'),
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
                'Logiciels, sites, plateformes, parcours clients : nos projets, et ce que chaque écran montre, écrit dessus.',
                'Software, websites, platforms, client journeys: our projects, and what each screen shows, written on it.',
                'Szoftverek, weboldalak, platformok, ügyfélutak: projektjeink, és minden képernyőn ott áll, mit mutat.'
              )}
            </p>
          </div>
        </FadeUp>

        <div className="ws-list">
          {ITEMS.map((it, i) => (
            <FadeUp key={it.key}>
              <article className={`ws-card${i % 2 === 1 ? ' ws-flip' : ''}`}>
                <div className={`ws-vis ws-vis-${it.key}`}>
                  {/* The bare screen, set in from the top left and running off
                      the right and bottom edges, as kargul.studio does: no
                      browser frame (Nathan, 13/12/2026: « ça fait cheap »). */}
                  <div className="ws-shot">
                    <Image
                      src={pick(it.browser.src)}
                      alt={it.browser.alt[lang]}
                      fill
                      sizes="(max-width: 900px) 120vw, 760px"
                      style={{ objectFit: 'cover', objectPosition: 'top left' }}
                    />
                  </div>
                  {it.phone && (
                    <div className="ws-phone">
                      <Image
                        src={pick(it.phone.src)}
                        alt={it.phone.alt[lang]}
                        fill
                        sizes="200px"
                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                      />
                    </div>
                  )}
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
        /* A clean edge into the light section below: the squeezed gradient
           read as a dirty band (Nathan, 13/12/2026: « fais plus propre la
           séparation »). */
        .ws {
          padding: clamp(8px, 1vw, 16px) 24px clamp(80px, 9vw, 120px);
          background: #010101;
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

        /* The panel: flat and darker than the card. The screen starts at an
           even inset from the top left and is cut by the right and bottom
           edges. Square corners, no frame, no shadow. */
        .ws-vis { position: relative; overflow: hidden; min-height: 440px; background: #0C1215; }
        .ws-shot { position: absolute; top: 28px; left: 28px; right: 0; bottom: 0; background: #EDF2F1; }
        /* The team's phone: the bare screen, standing over the office screen. */
        .ws-phone {
          position: absolute; right: 9%; bottom: -14%; width: 23%; aspect-ratio: 1170 / 2280;
          border-radius: 18px; overflow: hidden; background: #EDF2F1;
          box-shadow: 0 0 0 1px rgba(1, 1, 1, 0.25), 0 30px 60px -20px rgba(1, 1, 1, 0.6);
        }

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
          .ws-vis { min-height: 0; aspect-ratio: 4 / 3; }
          .ws-shot { top: 18px; left: 18px; }
          .ws-phone { width: 24%; border-radius: 12px; }
          .ws-body { padding: 22px 14px 14px; }
          .ws-tags { margin-bottom: 22px; }
          .ws-cap { left: 8px; bottom: 8px; padding: 5px 8px; font-size: 9.5px; }
        }
        @media (max-width: 560px) {
          .ws { padding-left: 16px; padding-right: 16px; }
          .ws-lead { font-size: 15px; }
          .ws-text { font-size: 14.5px; }
        }
      `}</style>
    </section>
  )
}
