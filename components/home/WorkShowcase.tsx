'use client'

import Image from 'next/image'
import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { BUILD_LIST } from '@/lib/capabilities'
import { PILLARS } from '@/lib/pillars'
import type { Lang } from '@/lib/i18n'

/**
 * DEMO SHOWCASE (13 December 2026), between Services and the case studies on
 * the home page. Modelled on kargul.studio's "recent work": one large card per
 * screen, the mockup on one side, the name, two short paragraphs, tags and a
 * full-width button on the other, sides alternating.
 *
 * Truth rule: clients keep their own screens, so every visual here is one of
 * the studio's demos (invented brand, sample data, AI-generated 3D imagery),
 * and each one says so on the visual itself. No client name, no figure.
 * The texts open on the pain, then say what the screen does, and only describe
 * what can actually be seen on the screenshot.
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
  href: { fr: string; en: string }
  caption: L3
  /** A browser window, a full-bleed image (3D render), plus an optional phone on top. */
  browser?: Shot & { host: string }
  image?: Shot
  phone?: Shot
}

const capPath = (key: string) => BUILD_LIST.find((b) => b.key === key)!.path
const pillarPath = (key: string) => PILLARS.find((p) => p.key === key)!.path

const SAMPLE: L3 = { fr: 'Démo · données fictives', en: 'Demo · sample data', hu: 'Demó · fiktív adatok' }
const t = (fr: string, en: string, hu: string): L3 => ({ fr, en, hu })

const ITEMS: Item[] = [
  {
    key: 'office',
    kicker: t('Logiciel métier · démo', 'Business software · demo', 'Üzleti szoftver · demó'),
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
    tags: [t('Tableau de bord', 'Dashboard', 'Irányítópult'), t('App de l’équipe', 'Team app', 'Csapat-app'), t('Next.js', 'Next.js', 'Next.js'), t('TypeScript', 'TypeScript', 'TypeScript')],
    cta: t('Voir le logiciel métier', 'See business software', 'Tovább az üzleti szoftverhez'),
    href: capPath('software'),
    caption: SAMPLE,
    browser: {
      src: { fr: '/showcase/software-fr.jpg', en: '/showcase/software-en.jpg' },
      alt: t('Logiciel métier : l’écran du matin, démo', 'Business software: the morning screen, demo', 'Üzleti szoftver: a reggeli képernyő, demó'),
      host: 'app.demeures-cimes.demo',
    },
    phone: {
      src: { fr: '/showcase/hotel-fr.jpg', en: '/showcase/hotel-en.jpg' },
      alt: t('Application de l’équipe : la journée d’une gouvernante, démo', 'Team app: a housekeeper’s day, demo', 'Csapat-app: egy gondnok napja, demó'),
    },
  },
  {
    key: 'yachts',
    kicker: t('Logiciel yachting · démo', 'Yacht software · demo', 'Jachtszoftver · demó'),
    name: t('Les sorties en yacht, sur une seule fiche', 'Yacht days, on a single page', 'Jachtos napok, egyetlen lapon'),
    pain: t(
      'Avant chaque sortie, l’avitaillement, le brief du capitaine et la marge se gèrent sur trois fils WhatsApp et un tableur.',
      'Before every day out, provisioning, the captain’s brief and the margin live in three WhatsApp threads and a spreadsheet.',
      'Minden kihajózás előtt az ellátmány, a kapitány eligazítása és az árrés három WhatsApp-szálon és egy táblázatban él.'
    ),
    does: t(
      'Ici, une fiche par embarquement : le programme, ce qu’il faut commander, le brief de l’équipage envoyé au capitaine en un clic, et la marge calculée au passage.',
      'Here, one page per boarding: the programme, what to order, the crew brief sent to the captain in one click, and the margin worked out along the way.',
      'Itt minden beszállásnak saját lapja van: a program, a rendelnivaló, a legénység eligazítása egy kattintással a kapitánynak, és közben kiszámolt árrés.'
    ),
    tags: [t('Embarquements', 'Boardings', 'Beszállások'), t('Avitaillement', 'Provisioning', 'Ellátmány'), t('Next.js', 'Next.js', 'Next.js'), t('TypeScript', 'TypeScript', 'TypeScript')],
    cta: t('Voir le logiciel yachting', 'See yacht software', 'Tovább a jachtszoftverhez'),
    href: pillarPath('yachting'),
    caption: SAMPLE,
    browser: {
      src: { fr: '/showcase/yachting-fr.jpg', en: '/showcase/yachting-en.jpg' },
      alt: t('Yachts : prochain embarquement, avitaillement et brief d’équipage, démo', 'Yachts: next boarding, provisioning and crew brief, demo', 'Jachtok: következő beszállás, ellátmány és legénységi eligazítás, demó'),
      host: 'app.demeures-cimes.demo',
    },
  },
  {
    key: 'owners',
    kicker: t('Plateforme · démo', 'Platform · demo', 'Platform · demó'),
    name: t('L’espace des propriétaires', 'The owners’ space', 'A tulajdonosok felülete'),
    pain: t(
      'Les propriétaires appellent pour savoir quand leur maison est louée et quand l’argent arrive.',
      'Owners call to ask when their home is booked and when the money comes in.',
      'A tulajdonosok telefonálnak, hogy megtudják, mikor van kiadva a házuk, és mikor érkezik a pénz.'
    ),
    does: t(
      'Chacun a son espace, à son nom : les séjours à venir, ce qui a été versé, ce qui reste à recevoir, et un calendrier pour bloquer ses dates lui-même.',
      'Each one gets a space in their name: upcoming stays, what has been paid out, what is still to come, and a calendar to block their own dates.',
      'Mindegyikük saját felületet kap: a következő foglalások, a kifizetett összeg, a még várható összeg, és egy naptár, ahol maga zárhatja le a dátumait.'
    ),
    tags: [t('Espace client', 'Client space', 'Ügyfélfelület'), t('Calendrier', 'Calendar', 'Naptár'), t('Next.js', 'Next.js', 'Next.js'), t('TypeScript', 'TypeScript', 'TypeScript')],
    cta: t('Voir les plateformes', 'See platforms', 'Tovább a platformokhoz'),
    href: capPath('platforms'),
    caption: SAMPLE,
    browser: {
      src: { fr: '/showcase/platform-fr.jpg', en: '/showcase/platform-en.jpg' },
      alt: t('Espace propriétaire d’une conciergerie de villas, démo', 'Owner space of a villa concierge company, demo', 'Egy villakoncierge-cég tulajdonosi felülete, demó'),
      host: 'owners.demeures-cimes.demo',
    },
  },
  {
    key: 'residence',
    kicker: t('Visualisation 3D · démo', '3D visualization · demo', '3D vizualizáció · demó'),
    name: t('Une résidence à explorer en 3D', 'A residence to explore in 3D', 'Egy lakóépület, 3D-ben bejárható'),
    pain: t(
      'Sur un plan, un acheteur ne voit ni la vue depuis le balcon, ni la lumière, ni la taille du séjour.',
      'On a floor plan, a buyer cannot see the view from the balcony, the light or the size of the living room.',
      'Egy alaprajzon a vevő nem látja sem az erkélyről nyíló kilátást, sem a fényt, sem a nappali méretét.'
    ),
    does: t(
      'Dans le navigateur, sur ordinateur comme sur téléphone, il survole un étage, ouvre un appartement et visite chaque pièce.',
      'In the browser, on desktop or phone, they hover a floor, open an apartment and walk through each room.',
      'A böngészőben, számítógépen és telefonon is, kijelöl egy emeletet, megnyit egy lakást, és bejárja minden helyiségét.'
    ),
    tags: [t('Promoteurs', 'Developers', 'Ingatlanfejlesztők'), t('Navigateur', 'Browser', 'Böngésző'), t('Téléphone', 'Mobile', 'Telefon'), t('Next.js', 'Next.js', 'Next.js')],
    cta: t('Voir la visualisation 3D', 'See 3D visualization', 'Tovább a 3D vizualizációhoz'),
    href: capPath('3d'),
    caption: t('Démo · programme fictif, images générées par IA', 'Demo · fictional development, AI-generated imagery', 'Demó · fiktív projekt, MI által generált képek'),
    image: {
      src: { fr: '/demo/vela/img/vela-facade-night.jpg', en: '/demo/vela/img/vela-facade-night.jpg' },
      alt: t('Une tour résidentielle au bord d’une baie, de nuit, rendu 3D de démo', 'A residential tower on a bay at night, demo 3D render', 'Lakótorony egy öböl partján, éjszaka, demó 3D-render'),
    },
  },
]

export default function WorkShowcase() {
  const { lang } = useLang()
  const d = makeD(lang)
  const pick = (s: { fr: string; en: string }) => (lang === 'fr' ? s.fr : s.en)

  return (
    <section id="demos" className="ws v3-night">
      <div className="ws-wrap">
        <FadeUp>
          <div className="ws-head">
            <h2 className="lx-title ws-title">{d('Nos démos', 'Our demos', 'Demóink')}</h2>
            <p className="lx-lead ws-lead">
              {d(
                'Les écrans de nos clients restent chez eux. Voici les nôtres, construits de la même façon, avec des données fictives.',
                'Our clients’ screens stay with them. These are ours, built the same way, with sample data.',
                'Ügyfeleink képernyői náluk maradnak. Ezek a mieink: ugyanúgy készültek, fiktív adatokkal.'
              )}
            </p>
          </div>
        </FadeUp>

        <div className="ws-list">
          {ITEMS.map((it, i) => (
            <FadeUp key={it.key}>
              <article className={`ws-card${i % 2 === 1 ? ' ws-flip' : ''}`}>
                <div className={`ws-vis ws-vis-${it.key}`}>
                  {it.browser && (
                    <div className="ws-browser">
                      <div className="ws-bar" aria-hidden="true">
                        <span className="ws-dot" />
                        <span className="ws-dot" />
                        <span className="ws-dot" />
                        <span className="ws-host">{it.browser.host}</span>
                      </div>
                      <div className="ws-screen">
                        <Image
                          src={pick(it.browser.src)}
                          alt={it.browser.alt[lang]}
                          fill
                          sizes="(max-width: 900px) 110vw, 760px"
                          style={{ objectFit: 'cover', objectPosition: 'top left' }}
                        />
                      </div>
                    </div>
                  )}
                  {it.image && (
                    <Image
                      src={pick(it.image.src)}
                      alt={it.image.alt[lang]}
                      fill
                      sizes="(max-width: 900px) 100vw, 680px"
                      style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
                    />
                  )}
                  {it.phone && (
                    <div className="ws-phone">
                      <div className="ws-phone-screen">
                        <Image
                          src={pick(it.phone.src)}
                          alt={it.phone.alt[lang]}
                          fill
                          sizes="220px"
                          style={{ objectFit: 'cover', objectPosition: 'top' }}
                        />
                      </div>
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
                  <Link href={pick(it.href)} className="ws-btn">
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
        .ws-lead { margin: 14px auto 0; font-size: 16px; max-width: 560px; }

        .ws-list {
          max-width: 1100px; margin: clamp(40px, 5vw, 56px) auto 0;
          display: flex; flex-direction: column; gap: 20px;
        }
        .ws-card {
          display: grid; grid-template-columns: minmax(0, 1.22fr) minmax(0, 1fr);
          background: #162329; padding: 12px; min-height: 470px;
        }
        .ws-flip { grid-template-columns: minmax(0, 1fr) minmax(0, 1.22fr); }
        .ws-flip .ws-vis { order: 2; }

        /* The mockup panel: a slice of the brand gradient, the screen set in
           from the top left and running off the bottom right edge. */
        .ws-vis {
          position: relative; overflow: hidden; min-height: 420px;
          background: linear-gradient(155deg, #3D616D 0%, #5E8189 48%, #8DA9AD 100%);
        }
        .ws-vis-yachts { background: linear-gradient(155deg, #27414b 0%, #3D616D 55%, #6F9097 100%); }
        .ws-vis-owners { background: linear-gradient(155deg, #8DA9AD 0%, #5E8189 55%, #3D616D 100%); }
        .ws-vis-residence { background: #0b1519; }

        .ws-browser {
          position: absolute; top: 11%; left: 8%; width: 118%;
          border-radius: 10px 10px 0 0; overflow: hidden; background: #131F24;
          box-shadow: 0 0 0 1px rgba(1, 1, 1, 0.18), 0 40px 80px -30px rgba(1, 1, 1, 0.7);
          transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .ws-card:hover .ws-browser { transform: translateY(-6px); }
        .ws-bar { display: flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px; background: #131F24; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
        .ws-dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); }
        .ws-host {
          margin-left: 14px; padding: 2px 12px; border-radius: 4px; background: rgba(255, 255, 255, 0.06);
          font-family: var(--font-sans); font-size: 10.5px; letter-spacing: 0.2px; color: rgba(246, 247, 247, 0.6);
        }
        .ws-screen { position: relative; width: 100%; aspect-ratio: 2160 / 1230; background: #EDF2F1; }

        .ws-phone {
          position: absolute; right: 7%; bottom: -14%; width: 27%; max-width: 200px;
          padding: 6px; border-radius: 30px; background: #010101;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 40px 70px -24px rgba(1, 1, 1, 0.8);
          transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .ws-card:hover .ws-phone { transform: translateY(-10px); }
        .ws-phone-screen { position: relative; width: 100%; aspect-ratio: 1170 / 2280; border-radius: 24px; overflow: hidden; background: #EDF2F1; }

        /* Every visual says it is a demo, on the visual itself. */
        .ws-cap {
          position: absolute; left: 12px; bottom: 12px; z-index: 2;
          padding: 6px 10px; background: rgba(1, 1, 1, 0.72);
          font-family: var(--font-sans); font-size: 10.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
          color: rgba(246, 247, 247, 0.82);
        }

        .ws-body {
          display: flex; flex-direction: column; align-items: flex-start;
          padding: clamp(22px, 3vw, 40px) clamp(20px, 3vw, 40px) clamp(18px, 2vw, 24px);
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
          margin-top: auto; align-self: stretch;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          height: 52px; padding: 0 20px;
          background: #0C1215; border: 1px solid rgba(246, 247, 247, 0.12);
          font-family: var(--font-sans); font-size: 14px; font-weight: 500; color: #F6F7F7; text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .ws-body :global(.ws-btn:hover) { background: #DBEAE5; color: #010101; }

        @media (max-width: 900px) {
          .ws-card, .ws-flip { grid-template-columns: minmax(0, 1fr); min-height: 0; padding: 10px; }
          .ws-flip .ws-vis { order: 0; }
          .ws-vis { min-height: 0; aspect-ratio: 4 / 3; }
          .ws-browser { top: 9%; left: 6%; width: 130%; }
          .ws-phone { width: 30%; right: 6%; bottom: -18%; border-radius: 22px; padding: 4px; }
          .ws-phone-screen { border-radius: 18px; }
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
