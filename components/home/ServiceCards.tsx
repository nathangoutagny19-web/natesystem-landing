'use client'

import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { BUILD_LIST, buildHref, type BuildItem } from '@/lib/capabilities'
import { localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'

/**
 * CE QUE NOUS CONSTRUISONS, EN CARTES (13/12/2026). Une grille de cinq
 * cartes sur fond nuit : trois en haut, deux larges en bas. Ce sont les cinq
 * entrées du menu « Ce qu'on construit » (BUILD_LIST), chacune reliée à sa
 * page. Sur l'accueil après « Après », et en tête de /services.
 *
 * Les visuels sont de petits écrans dessinés en code, aux couleurs de la
 * charte, avec des données inventées pour la démonstration : ni capture
 * d'écran, ni client réel, ni dessin au trait.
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

/* ---------- Les petits écrans (données de démonstration) ---------- */

function ScreenRequests({ d }: { d: ReturnType<typeof makeD> }) {
  const rows: [string, string, string, 'ok' | 'wait' | 'todo'][] = [
    ['Villa Lumi', d('3 nuits · 4 pers.', '3 nights · 4 guests', '3 éj · 4 fő'), d('Devis envoyé', 'Quote sent', 'Ajánlat elküldve'), 'wait'],
    ['M/Y Selene', d('Journée · 8 h', 'Day trip · 8 h', 'Egész nap · 8 óra'), d('Acompte reçu', 'Deposit received', 'Előleg beérkezett'), 'ok'],
    [d('Transfert Tivat', 'Tivat transfer', 'Tivati transzfer'), d('Arrivée 14:10', 'Arrival 14:10', 'Érkezés 14:10'), d('Chauffeur confirmé', 'Driver confirmed', 'Sofőr megerősítve'), 'ok'],
    [d('Dîner à bord', 'Dinner on board', 'Vacsora a fedélzeten'), d('Samedi · 6 pers.', 'Saturday · 6 guests', 'Szombat · 6 fő'), d('À confirmer', 'To confirm', 'Megerősítésre vár'), 'todo'],
  ]
  return (
    <div className="ms ms-req" aria-hidden="true">
      <div className="ms-head">
        <b>{d('Demandes', 'Requests', 'Kérések')}</b>
        <span>{d('Aujourd’hui', 'Today', 'Ma')}</span>
      </div>
      {rows.map(([a, b, s, tone]) => (
        <div key={a} className="ms-row">
          <div>
            <div className="ms-name">{a}</div>
            <div className="ms-sub">{b}</div>
          </div>
          <span className={`ms-pill ms-${tone}`}>{s}</span>
        </div>
      ))}
    </div>
  )
}

function ScreenPhone({ d }: { d: ReturnType<typeof makeD> }) {
  const tasks: [string, string, boolean][] = [
    [d('Villa Lumi · ménage', 'Villa Lumi · cleaning', 'Villa Lumi · takarítás'), '10:00', true],
    [d('M/Y Selene · avitaillement', 'M/Y Selene · provisioning', 'M/Y Selene · ellátmány'), '11:30', true],
    [d('Check-in Villa Lumi', 'Villa Lumi check-in', 'Villa Lumi bejelentkezés'), '16:00', false],
    [d('Transfert aéroport', 'Airport transfer', 'Reptéri transzfer'), '18:40', false],
  ]
  return (
    <div className="ms-phone" aria-hidden="true">
      <div className="ms-phone-in">
        <div className="ms-ph-day">{d('Mardi 16', 'Tuesday 16', 'Kedd 16')}</div>
        <div className="ms-ph-t">{d('Ma journée', 'My day', 'A napom')}</div>
        {tasks.map(([t, h, done]) => (
          <div key={t} className={`ms-task${done ? ' ms-done' : ''}`}>
            <span className="ms-box">{done ? '✓' : ''}</span>
            <span className="ms-task-t">{t}</span>
            <span className="ms-task-h">{h}</span>
          </div>
        ))}
        <div className="ms-ph-btn">{d('Ajouter une photo', 'Add a photo', 'Fotó hozzáadása')}</div>
      </div>
    </div>
  )
}

function ScreenOwner({ d }: { d: ReturnType<typeof makeD> }) {
  return (
    <div className="ms-stack" aria-hidden="true">
      <div className="ms ms-owner">
        <div className="ms-head">
          <b>{d('Espace propriétaire', 'Owner space', 'Tulajdonosi felület')}</b>
          <span>Villa Lumi</span>
        </div>
        <div className="ms-ask">
          <div className="ms-sub">{d('Réservation proposée', 'Proposed booking', 'Javasolt foglalás')}</div>
          <div className="ms-name">{d('12 → 19 juillet', '12 → 19 July', 'július 12 → 19')}</div>
          <div className="ms-yn">
            <span className="ms-yes">{d('Oui', 'Yes', 'Igen')}</span>
            <span className="ms-no">{d('Non', 'No', 'Nem')}</span>
          </div>
        </div>
        <div className="ms-row">
          <div className="ms-name">{d('Relevé de novembre', 'November statement', 'Novemberi kimutatás')}</div>
          <span className="ms-pill ms-ok">{d('Prêt', 'Ready', 'Kész')}</span>
        </div>
      </div>
      <div className="ms ms-float">
        <div className="ms-sub">{d('Espace client', 'Client space', 'Ügyfélfelület')}</div>
        <div className="ms-name">{d('Devis à accepter', 'Quote to accept', 'Elfogadandó ajánlat')}</div>
        <div className="ms-cta">{d('Accepter', 'Accept', 'Elfogadom')}</div>
      </div>
    </div>
  )
}

function ScreenSite({ d }: { d: ReturnType<typeof makeD> }) {
  return (
    <div className="ms-stack" aria-hidden="true">
      <div className="ms ms-site">
        <div className="ms-bar"><i /><i /><i /></div>
        <div className="ms-site-in">
          <div className="ms-sub">Boka Bay</div>
          <div className="ms-site-t">{d('Une journée en mer', 'A day at sea', 'Egy nap a tengeren')}</div>
          <div className="ms-fields">
            <div className="ms-field"><span>{d('Date', 'Date', 'Dátum')}</span><b>{d('18 juin', 'June 18', 'június 18.')}</b></div>
            <div className="ms-field"><span>{d('Personnes', 'Guests', 'Fő')}</span><b>6</b></div>
          </div>
          <div className="ms-cta">{d('Envoyer la demande', 'Send request', 'Kérés elküldése')}</div>
        </div>
      </div>
      <div className="ms ms-float ms-float-site">
        <div className="ms-sub">{d('Dans l’outil · à l’instant', 'In the tool · just now', 'Az eszközben · most')}</div>
        <div className="ms-name">{d('Nouvelle demande', 'New request', 'Új kérés')}</div>
        <span className="ms-pill ms-todo">{d('À traiter', 'To handle', 'Feldolgozandó')}</span>
      </div>
    </div>
  )
}

function Screen3D({ d }: { d: ReturnType<typeof makeD> }) {
  /* Un immeuble en plaques pleines, vu en isométrie. L'étage 4 est éclairé. */
  const floors = [0, 1, 2, 3, 4, 5]
  const cx = 150, w = 210, h = 105, t = 20, step = 25, base = 232
  return (
    <div className="ms-3d" aria-hidden="true">
      <svg viewBox="0 0 300 300" width="100%" height="100%">
        {floors.map((i) => {
          const y = base - i * step
          const on = i === 3
          const top = `${cx},${y - h / 2} ${cx + w / 2},${y} ${cx},${y + h / 2} ${cx - w / 2},${y}`
          const left = `${cx - w / 2},${y} ${cx},${y + h / 2} ${cx},${y + h / 2 + t} ${cx - w / 2},${y + t}`
          const right = `${cx},${y + h / 2} ${cx + w / 2},${y} ${cx + w / 2},${y + t} ${cx},${y + h / 2 + t}`
          return (
            <g key={i}>
              <polygon points={left} fill={on ? '#8DA9AD' : '#101A1E'} />
              <polygon points={right} fill={on ? '#B5CBCB' : '#1C2C33'} />
              <polygon points={top} fill={on ? '#DBEAE5' : '#2B434C'} />
            </g>
          )
        })}
      </svg>
      <div className="ms ms-float ms-float-3d">
        <div className="ms-sub">{d('Étage 4', 'Floor 4', '4. emelet')}</div>
        <div className="ms-name">{d('2 lots disponibles', '2 units available', '2 szabad lakás')}</div>
        <div className="ms-cta">{d('Voir les plans', 'See the plans', 'Alaprajzok')}</div>
      </div>
    </div>
  )
}

function Visual({ k, d }: { k: Key; d: ReturnType<typeof makeD> }) {
  if (k === 'software') return <ScreenRequests d={d} />
  if (k === 'apps') return <ScreenPhone d={d} />
  if (k === 'platforms') return <ScreenOwner d={d} />
  if (k === 'websites') return <ScreenSite d={d} />
  return <Screen3D d={d} />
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
                    {!wide && <div className={`sc-vis sc-vis-${k}`}><Visual k={k} d={d} /></div>}
                    <p className="sc-text">{c.text}</p>
                    <ul className="sc-tags">
                      {c.tags.map((tg) => <li key={tg}>{tg}</li>)}
                    </ul>
                    <Link href={buildHref(item, lang)} className="sc-more">
                      {d('Le détail', 'In detail', 'Részletek')} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                  {wide && <div className={`sc-vis sc-vis-wide sc-vis-${k}`}><Visual k={k} d={d} /></div>}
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
          position: relative; height: 270px; margin: 24px -8px 26px;
          display: flex; align-items: center; justify-content: center;
          background: radial-gradient(120% 90% at 50% 40%, #1A2A30 0%, #0C1215 70%);
          overflow: hidden;
        }
        .sc-vis-wide { margin: 0; height: auto; min-height: 340px; }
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

        /* Les petits écrans */
        .sc-vis :global(.ms) {
          background: #F6F7F7; color: #010101; font-family: var(--font-sans);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
        }
        .sc-vis :global(.ms-head) {
          display: flex; justify-content: space-between; align-items: baseline;
          font-size: 12px; padding: 12px 14px; background: #EDF2F1;
        }
        .sc-vis :global(.ms-head b) { font-weight: 500; }
        .sc-vis :global(.ms-head span) { color: #51737D; font-size: 11px; }
        .sc-vis :global(.ms-row) {
          display: flex; justify-content: space-between; align-items: center; gap: 10px;
          padding: 10px 14px; border-top: 1px solid #E4EBEA;
        }
        .sc-vis :global(.ms-name) { font-size: 12.5px; font-weight: 500; line-height: 1.3; }
        .sc-vis :global(.ms-sub) { font-size: 10.5px; color: #51737D; line-height: 1.35; }
        .sc-vis :global(.ms-pill) { font-size: 10px; padding: 4px 7px; white-space: nowrap; }
        .sc-vis :global(.ms-ok) { background: #DBEAE5; color: #162329; }
        .sc-vis :global(.ms-wait) { background: #E4EBEA; color: #3D616D; }
        .sc-vis :global(.ms-todo) { background: #162329; color: #F6F7F7; }
        .sc-vis :global(.ms-req) { width: min(300px, 86%); }
        .sc-vis :global(.ms-cta) {
          display: inline-block; margin-top: 10px; background: #010101; color: #F6F7F7;
          font-size: 11px; padding: 7px 11px;
        }

        .sc-vis :global(.ms-phone) {
          width: 172px; height: 318px; margin-top: 54px; padding: 9px; background: #010101; border-radius: 26px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6), inset 0 0 0 1px #2B434C;
        }
        .sc-vis :global(.ms-phone-in) { height: 100%; background: #F6F7F7; border-radius: 18px; padding: 16px 12px; font-family: var(--font-sans); color: #010101; }
        .sc-vis :global(.ms-ph-day) { font-size: 10px; color: #51737D; letter-spacing: 1px; text-transform: uppercase; }
        .sc-vis :global(.ms-ph-t) { font-family: var(--font-serif); font-weight: 300; font-size: 19px; margin: 2px 0 10px; }
        .sc-vis :global(.ms-task) { display: grid; grid-template-columns: 14px 1fr auto; gap: 7px; align-items: center; padding: 7px 0; border-top: 1px solid #E4EBEA; font-size: 10.5px; }
        .sc-vis :global(.ms-box) { width: 13px; height: 13px; border: 1px solid #8DA9AD; font-size: 9px; line-height: 12px; text-align: center; color: #F6F7F7; }
        .sc-vis :global(.ms-done .ms-box) { background: #3D616D; border-color: #3D616D; }
        .sc-vis :global(.ms-done .ms-task-t) { color: #71878B; text-decoration: line-through; }
        .sc-vis :global(.ms-task-h) { color: #51737D; font-size: 10px; }
        .sc-vis :global(.ms-ph-btn) { margin-top: 10px; background: #010101; color: #F6F7F7; font-size: 10.5px; text-align: center; padding: 8px; }

        .sc-vis :global(.ms-stack) { position: relative; width: min(320px, 88%); }
        .sc-vis :global(.ms-owner) { width: 86%; }
        .sc-vis :global(.ms-ask) { padding: 12px 14px; border-top: 1px solid #E4EBEA; }
        .sc-vis :global(.ms-yn) { display: flex; gap: 6px; margin-top: 9px; }
        .sc-vis :global(.ms-yn span) { font-size: 11px; padding: 6px 14px; }
        .sc-vis :global(.ms-yes) { background: #010101; color: #F6F7F7; }
        .sc-vis :global(.ms-no) { background: #E4EBEA; color: #162329; }
        .sc-vis :global(.ms-float) { position: absolute; right: 0; bottom: -34px; width: 52%; padding: 12px 13px; }
        .sc-vis :global(.ms-float-site) { right: -14px; bottom: -44px; width: 40%; }
        .sc-vis :global(.ms-float-site .ms-pill) { display: inline-block; margin-top: 8px; }

        .sc-vis :global(.ms-site) { width: 84%; }
        .sc-vis :global(.ms-bar) { display: flex; gap: 5px; padding: 9px 11px; background: #EDF2F1; }
        .sc-vis :global(.ms-bar i) { width: 7px; height: 7px; background: #B5CBCB; }
        .sc-vis :global(.ms-site-in) { padding: 18px 16px 18px; background: linear-gradient(160deg, #F6F7F7 0%, #DBEAE5 100%); }
        .sc-vis :global(.ms-site-t) { font-family: var(--font-serif); font-weight: 300; font-size: 22px; line-height: 1.1; margin: 4px 0 12px; }
        .sc-vis :global(.ms-fields) { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .sc-vis :global(.ms-field) { background: #FFFFFF; padding: 7px 9px; display: flex; flex-direction: column; }
        .sc-vis :global(.ms-field span) { font-size: 9.5px; color: #51737D; }
        .sc-vis :global(.ms-field b) { font-size: 12px; font-weight: 500; }

        .sc-vis :global(.ms-3d) { position: relative; width: min(380px, 94%); height: 300px; }
        .sc-vis :global(.ms-3d svg) { width: 300px; height: 300px; }
        .sc-vis :global(.ms-float-3d) { right: 0; bottom: auto; top: 10px; width: 150px; }

        @media (max-width: 1080px) {
          .sc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .sc-grid :global(.sc-cell), .sc-grid :global(.sc-cell-wide) { grid-column: span 1; }
          .sc-grid :global(.sc-cell-wide) { grid-column: span 2; }
        }
        @media (max-width: 760px) {
          .sc-grid { grid-template-columns: 1fr; gap: 16px; }
          .sc-grid :global(.sc-cell), .sc-grid :global(.sc-cell-wide) { grid-column: span 1; }
          .sc-wide { grid-template-columns: 1fr; }
          .sc-vis-wide { height: 290px; margin: 24px -8px 0; }
          .sc-vis :global(.ms-3d svg) { width: 260px; height: 260px; }
          .sc-vis :global(.ms-float-3d) { top: 0; width: 136px; }
        }
      `}</style>
    </section>
  )
}
