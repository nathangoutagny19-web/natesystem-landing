'use client'

import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { BUILD_LIST, buildHref, type BuildItem } from '@/lib/capabilities'
import { localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'
import { IsoSoftware, IsoApps, IsoPlatforms, IsoWebsite, Iso3D } from './iso'

/**
 * CE QUE NOUS CONSTRUISONS, EN CARTES (13/12/2026). Une grille de cinq
 * cartes sur fond nuit : trois en haut, deux larges en bas. Ce sont les cinq
 * entrées du menu « Ce qu'on construit » (BUILD_LIST), chacune reliée à sa
 * page. Sur l'accueil après « Après », et en tête de /services.
 *
 * Les visuels sont des illustrations isométriques calculées en SVG
 * (components/home/iso), sur la référence kargul.studio choisie par Nathan
 * le 13/12 : écrans éclatés en couches, guides, cotes, micro-étiquettes.
 * Données inventées pour la démonstration : ni capture, ni client réel.
 */

type Key = 'software' | 'apps' | 'platforms' | 'websites' | '3d'
type Copy = { text: string; tags: string[] }

const COPY: Record<Key, Record<Lang, Copy>> = {
  software: {
    fr: {
      text: 'Le logiciel qui fait tourner votre maison : les demandes, les devis depuis vos tarifs, le planning, les prestataires, les factures et les relevés des propriétaires. Construit sur vos mots, pas sur ceux d’un logiciel générique.',
      tags: ['Demandes', 'Devis', 'Planning', 'Prestataires', 'Factures', 'Relevés'],
    },
    en: {
      text: 'The software that runs your business: requests, quotes from your rates, schedule, suppliers, invoices and owner statements. Built on your words, not a generic tool’s.',
      tags: ['Requests', 'Quotes', 'Schedule', 'Suppliers', 'Invoices', 'Statements'],
    },
    hu: {
      text: 'A szoftver, amely a vállalkozását működteti: kérések, árajánlatok az árai alapján, beosztás, beszállítók, számlák és tulajdonosi kimutatások. Az Ön szavaira építve, nem egy általános szoftverére.',
      tags: ['Kérések', 'Árajánlatok', 'Beosztás', 'Beszállítók', 'Számlák', 'Kimutatások'],
    },
  },
  apps: {
    fr: {
      text: 'Votre équipe voit sa journée sur son téléphone et coche ce qui est fait, avec une photo si besoin. Sur ordinateur comme sur téléphone, pour vos clients, vos équipes et vos partenaires.',
      tags: ['App de l’équipe', 'Téléphone', 'Ordinateur', 'Photos', 'Plusieurs langues'],
    },
    en: {
      text: 'Your team sees their day on their phone and ticks off what’s done, with a photo when needed. On desktop and on mobile, for your clients, your team and your partners.',
      tags: ['Team app', 'Mobile', 'Desktop', 'Photos', 'Multilingual'],
    },
    hu: {
      text: 'A csapata a telefonján látja a napját, és kipipálja, ami elkészült, szükség esetén fotóval. Számítógépen és telefonon, ügyfeleinek, csapatának és partnereinek.',
      tags: ['Csapat app', 'Telefon', 'Számítógép', 'Fotók', 'Többnyelvű'],
    },
  },
  platforms: {
    fr: {
      text: 'Un espace pour chacun. Le client accepte son devis et paie, le propriétaire répond oui ou non et retrouve son relevé, le partenaire voit sa mission sans le numéro de votre client.',
      tags: ['Espace client', 'Espace propriétaire', 'Espace partenaire', 'Paiement en ligne'],
    },
    en: {
      text: 'A space for each person. The client accepts the quote and pays, the owner answers yes or no and finds their statement, the partner sees the job without your client’s number.',
      tags: ['Client space', 'Owner space', 'Partner space', 'Online payment'],
    },
    hu: {
      text: 'Mindenkinek saját felület. Az ügyfél elfogadja az ajánlatot és fizet, a tulajdonos igennel vagy nemmel válaszol és megtalálja a kimutatását, a partner látja a feladatát az ügyfele telefonszáma nélkül.',
      tags: ['Ügyfélfelület', 'Tulajdonosi felület', 'Partnerfelület', 'Online fizetés'],
    },
  },
  websites: {
    fr: {
      text: 'Rapides, en plusieurs langues, et reliés à votre logiciel : chaque demande faite sur le site arrive directement dans l’outil, avec la personne qui s’en occupe.',
      tags: ['Site sur mesure', 'Plusieurs langues', 'Formulaire de demande', 'Référencement', 'Relié au logiciel'],
    },
    en: {
      text: 'Fast, multilingual and connected to your software: every request made on the site lands straight in the tool, with the person handling it.',
      tags: ['Custom website', 'Multilingual', 'Request form', 'SEO', 'Connected to your software'],
    },
    hu: {
      text: 'Gyorsak, többnyelvűek, és összekötve a szoftverével: minden, a weboldalon leadott kérés egyenesen az eszközbe érkezik, azzal együtt, aki foglalkozik vele.',
      tags: ['Egyedi weboldal', 'Többnyelvű', 'Kérésűrlap', 'Keresőoptimalizálás', 'Összekötve a szoftverrel'],
    },
  },
  '3d': {
    fr: {
      text: 'Vos rendus 3D, interactifs : on survole un étage, on entre, on choisit. Pour les promoteurs qui vendent sur plan, chaque lot affiche son prix et sa disponibilité.',
      tags: ['Survol des étages', 'Visite des pièces', 'Disponibilités', 'Prix par lot'],
    },
    en: {
      text: 'Your 3D renders, interactive: hover a floor, step in, choose. For developers selling off-plan, every unit shows its price and availability.',
      tags: ['Floor hover', 'Room tour', 'Availability', 'Price per unit'],
    },
    hu: {
      text: 'A 3D látványtervei interaktívan: rámutat egy emeletre, belép, választ. A terv alapján értékesítő fejlesztőknek minden lakás mutatja az árát és az elérhetőségét.',
      tags: ['Emeletek', 'Szobabejárás', 'Elérhetőség', 'Ár lakásonként'],
    },
  },
}

const ORDER: Key[] = ['software', 'apps', 'platforms', 'websites', '3d']

/* ---------- Les illustrations isométriques (components/home/iso) ---------- */

function Visual({ k, lang }: { k: Key; lang: Lang }) {
  if (k === 'software') return <IsoSoftware lang={lang} />
  if (k === 'apps') return <IsoApps lang={lang} />
  if (k === 'platforms') return <IsoPlatforms lang={lang} />
  if (k === 'websites') return <IsoWebsite lang={lang} />
  return <Iso3D lang={lang} />
}

/* ---------- La grille ---------- */

export default function ServiceCards({ heading = 'h2', compactTop = false }: { heading?: 'h1' | 'h2'; compactTop?: boolean }) {
  const { lang } = useLang()
  const d = makeD(lang)
  const Title = heading
  const items = ORDER.map((k) => ({ k, item: BUILD_LIST.find((b) => b.key === k) as BuildItem }))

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
          {items.map(({ k, item }, i) => {
            const c = COPY[k][lang]
            const wide = i >= 3
            return (
              <FadeUp key={k} delay={0.05 * (i % 3)} className={wide ? 'sc-cell sc-cell-wide' : 'sc-cell'}>
                <article className={`sc-card${wide ? ' sc-wide' : ''}`}>
                  <div className="sc-copy">
                    <h3 className="sc-name">{item.name[lang]}</h3>
                    {!wide && <div className={`sc-vis sc-vis-${k}`}><Visual k={k} lang={lang} /></div>}
                    <p className="sc-text">{c.text}</p>
                    <ul className="sc-tags">
                      {c.tags.map((tg) => <li key={tg}>{tg}</li>)}
                    </ul>
                    <Link href={buildHref(item, lang)} className="sc-more">
                      {d('Le détail', 'In detail', 'Részletek')} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                  {wide && <div className={`sc-vis sc-vis-wide sc-vis-${k}`}><Visual k={k} lang={lang} /></div>}
                </article>
              </FadeUp>
            )
          })}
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
        .sc-card {
          width: 100%; display: flex; flex-direction: column;
          background: #0C1215; padding: clamp(26px, 2.6vw, 36px);
        }
        .sc-wide { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: 28px; align-items: stretch; }
        .sc-copy { display: flex; flex-direction: column; height: 100%; }
        .sc-name { margin: 0; font-family: var(--font-serif); font-weight: 300; font-size: clamp(24px, 2.1vw, 28px); line-height: 1.15; color: #F6F7F7; }
        .sc-vis {
          position: relative; aspect-ratio: 400 / 320; margin: 22px calc(-1 * clamp(26px, 2.6vw, 36px)) 24px;
          display: flex; align-items: center; justify-content: center;
          background:
            radial-gradient(90% 80% at 50% 45%, rgba(61, 97, 109, 0.22) 0%, rgba(12, 18, 21, 0) 70%),
            repeating-linear-gradient(30deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px),
            repeating-linear-gradient(150deg, rgba(219, 234, 229, 0.045) 0 1px, transparent 1px 28px);
          overflow: hidden;
        }
        .sc-vis-wide {
          margin: calc(-1 * clamp(26px, 2.6vw, 36px)) calc(-1 * clamp(26px, 2.6vw, 36px)) calc(-1 * clamp(26px, 2.6vw, 36px)) 0;
          aspect-ratio: auto; min-height: 420px;
        }
        .sc-text { margin: 0; font-size: 15.5px; font-weight: 300; line-height: 1.7; color: rgba(246, 247, 247, 0.68); }
        .sc-wide .sc-text { margin-top: 18px; }
        .sc-tags { list-style: none; margin: 22px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
        .sc-tags li {
          font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 1.4px; text-transform: uppercase;
          color: #DBEAE5; background: rgba(219, 234, 229, 0.07); padding: 8px 11px;
        }
        .sc-copy :global(.sc-more) {
          margin-top: auto; padding-top: 26px; align-self: flex-start;
          font-size: 14px; font-weight: 500; color: #F6F7F7; text-decoration: none;
        }
        .sc-copy :global(.sc-more:hover) { color: #8DA9AD; }

        /* Les illustrations */
        .sc-vis :global(.iso) { display: block; width: 100%; height: 100%; overflow: visible; }
        .sc-vis :global(.iso *) { vector-effect: non-scaling-stroke; }
        .sc-vis :global(.iso-mono) { font-family: var(--font-sans); font-weight: 500; letter-spacing: 0.12em; }
        .sc-vis :global(.iso-ui) { font-family: var(--font-sans); font-weight: 400; }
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
          .sc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sc-grid :global(.sc-cell), .sc-grid :global(.sc-cell-wide) { grid-column: span 1; }
          .sc-grid :global(.sc-cell-wide) { grid-column: span 2; }
        }
        @media (max-width: 760px) {
          .sc-grid { grid-template-columns: 1fr; gap: 16px; }
          .sc-grid :global(.sc-cell), .sc-grid :global(.sc-cell-wide) { grid-column: span 1; }
          .sc-wide { grid-template-columns: 1fr; }
          .sc-vis-wide {
            min-height: 0; aspect-ratio: 400 / 360;
            margin: 24px calc(-1 * clamp(26px, 2.6vw, 36px)) calc(-1 * clamp(26px, 2.6vw, 36px));
          }
        }
      `}</style>
    </section>
  )
}
