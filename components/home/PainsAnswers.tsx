'use client'

import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'

/**
 * CE QU'ON ENTEND AU PREMIER APPEL, ET CE QUE L'OUTIL FAIT EN FACE
 * (accueil, 13/12/2026). Remplace le constat : six situations décrites par
 * les dirigeants du métier lors des premiers appels, classées par le nombre
 * d'entreprises qui les ont soulevées. Formulées avec nos mots et les leurs,
 * jamais une citation : aucun appel n'est cité, aucun client n'est nommé.
 *
 * Chaque ligne : à gauche « aujourd'hui », à droite ce que l'outil fait à la
 * place. Pas de chiffre, pas de gain promis : on décrit ce que fait l'outil.
 */
type Row = { now: [string, string]; after: [string, string] }

const ROWS: Record<Lang, Row[]> = {
  fr: [
    {
      now: ['On tape la même information trois fois.', 'La demande arrive sur WhatsApp, passe dans un tableur, puis dans le devis, dans la facture, et parfois dans sa version anglaise.'],
      after: ['Saisie une fois, elle suit toute seule.', 'La demande devient le devis, la réservation, le planning et la facture, sans que personne la recopie.'],
    },
    {
      now: ['Tout passe par vous.', 'Vous pourriez prendre plus de bateaux, de villas ou de clients. Mais chaque question remonte jusqu’à vous, et l’organisation ne suivrait pas.'],
      after: ['Chacun sait quoi faire sans vous appeler.', 'Chaque personne ouvre sa journée : ses tâches, ses clients, ce qu’il faut savoir sur eux. Vous voyez où en est tout le monde.'],
    },
    {
      now: ['Des extras qui ne sont jamais facturés.', 'Acomptes, extras, factures, relances : tout se suit à la main, et ce qui n’est pas noté le jour même se perd.'],
      after: ['Chaque extra rejoint le dossier.', 'Il s’ajoute au moment où il arrive. Ce qui est payé, ce qui reste dû et les relances à envoyer se voient d’un coup d’œil.'],
    },
    {
      now: ['Des demandes qui attendent des jours.', 'Le site, WhatsApp, l’e-mail : les messages arrivent partout, et certains dorment dans une boîte que personne ne regarde.'],
      after: ['Chaque demande a quelqu’un.', 'Elles arrivent toutes au même endroit, avec la personne qui s’en occupe et depuis combien de temps elle attend.'],
    },
    {
      now: ['Impossible de savoir ce qui a été fait.', 'Sur le bateau, dans la villa, dans l’immeuble : qui est passé, quand, et est-ce que c’est fini ? Vous l’apprenez par téléphone, ou par le client.'],
      after: ['Une trace de chaque intervention.', 'L’équipe coche depuis son téléphone, avec une photo si besoin. Vous savez ce qui est fait, et ce qu’il reste à facturer.'],
    },
    {
      now: ['Le rapport du propriétaire, fait à la main.', 'Chaque mois, il faut rassembler les séjours, les dépenses et les factures de chaque bateau ou de chaque villa, un par un.'],
      after: ['Le relevé est prêt à relire.', 'Tout ce qu’il contient est déjà dans l’outil. Vous le relisez, et c’est vous qui l’envoyez.'],
    },
  ],
  en: [
    {
      now: ['We type the same information three times.', 'A request comes in on WhatsApp, goes into a spreadsheet, then into the quote, the invoice, and sometimes the English version.'],
      after: ['Entered once, it carries through.', 'The request becomes the quote, the booking, the schedule and the invoice, without anyone copying it again.'],
    },
    {
      now: ['Everything goes through you.', 'You could take on more boats, villas or clients. But every question ends up with you, and the business wouldn’t keep up.'],
      after: ['Everyone knows what to do without calling you.', 'Each person opens their day: their tasks, their clients, what to know about them. You see where everyone stands.'],
    },
    {
      now: ['Extras that never get invoiced.', 'Deposits, extras, invoices, reminders: all tracked by hand, and anything not written down the same day gets lost.'],
      after: ['Every extra lands in the file.', 'It’s added the moment it comes in. What’s paid, what’s still owed and which reminders to send are visible at a glance.'],
    },
    {
      now: ['Requests that wait for days.', 'Website, WhatsApp, email: messages arrive everywhere, and some sit in an inbox nobody checks.'],
      after: ['Every request has an owner.', 'They all land in one place, with the person handling it and how long it has been waiting.'],
    },
    {
      now: ['No way to know what was done.', 'On the boat, in the villa, in the building: who came, when, and is it finished? You find out by phone, or from the client.'],
      after: ['A record of every job.', 'The team ticks it off from their phone, with a photo when needed. You know what’s done, and what’s left to invoice.'],
    },
    {
      now: ['The owner report, done by hand.', 'Every month, stays, expenses and invoices have to be gathered for each boat or villa, one by one.'],
      after: ['The statement is ready to review.', 'Everything in it is already in the tool. You read it over, and you’re the one who sends it.'],
    },
  ],
  hu: [
    {
      now: ['Ugyanazt az adatot háromszor gépeljük be.', 'A kérés WhatsAppon érkezik, bekerül egy táblázatba, aztán az árajánlatba, a számlába, és néha az angol változatba is.'],
      after: ['Egyszer rögzítve, magától halad tovább.', 'A kérésből árajánlat, foglalás, beosztás és számla lesz, anélkül hogy bárki újra begépelné.'],
    },
    {
      now: ['Minden Önön keresztül megy.', 'Több hajót, villát vagy ügyfelet is vállalhatna. De minden kérdés Önnél köt ki, és a működés nem bírná.'],
      after: ['Mindenki tudja, mi a dolga, anélkül hogy Önt hívná.', 'Mindenki a saját napját látja: a feladatait, az ügyfeleit és amit tudni kell róluk. Ön látja, ki hol tart.'],
    },
    {
      now: ['Extrák, amelyeket soha nem számláznak ki.', 'Előlegek, extrák, számlák, emlékeztetők: minden kézzel követve, és ami aznap nem kerül feljegyzésre, elvész.'],
      after: ['Minden extra bekerül az aktába.', 'Abban a pillanatban hozzáadódik, amikor felmerül. Egy pillantással látszik, mi van kifizetve, mi tartozás még, és milyen emlékeztetőket kell küldeni.'],
    },
    {
      now: ['Napokig váró kérések.', 'Weboldal, WhatsApp, e-mail: az üzenetek mindenhonnan jönnek, és némelyik egy olyan postafiókban marad, amelyet senki sem néz.'],
      after: ['Minden kérésnek van felelőse.', 'Mind egy helyre érkezik, azzal együtt, hogy ki foglalkozik vele, és mióta vár.'],
    },
    {
      now: ['Nem tudni, mi készült el.', 'A hajón, a villában, az épületben: ki járt ott, mikor, és kész van-e? Telefonon tudja meg, vagy az ügyféltől.'],
      after: ['Minden munkának nyoma marad.', 'A csapat a telefonjáról pipálja ki, szükség esetén fotóval. Ön tudja, mi készült el, és mit kell még kiszámlázni.'],
    },
    {
      now: ['A tulajdonosi jelentés, kézzel.', 'Minden hónapban össze kell gyűjteni minden hajó vagy villa tartózkodásait, kiadásait és számláit, egyenként.'],
      after: ['A kimutatás átnézésre kész.', 'Minden, ami benne van, már az eszközben van. Ön átnézi, és Ön küldi el.'],
    },
  ],
}

export default function PainsAnswers() {
  const { lang } = useLang()
  const d = makeD(lang)
  const rows = ROWS[lang]

  return (
    <section id="douleurs" className="pa lx-section">
      <div className="lx-wrap">
        <FadeUp>
          <span className="lx-eyebrow">{d('Ce qu’on entend au premier appel', 'What we hear on first calls', 'Amit az első beszélgetésen hallunk')}</span>
          <h2 className="lx-title pa-title">
            {d('Ce que vous nous racontez, ', 'What you tell us, ', 'Amit elmondanak nekünk, ')}
            <span className="accent">{d('et ce qu’on construit en face.', 'and what we build in return.', 'és amit cserébe építünk.')}</span>
          </h2>
          <p className="lx-lead">
            {d(
              'Yachting, conciergerie, gestion de villas, hôtellerie : les métiers changent, les mêmes phrases reviennent dans nos appels. Pour chacune, voici ce que votre outil fait à la place.',
              'Yachting, concierge services, villa management, hotels: the trades differ, the same sentences come back on our calls. For each one, here is what your tool does instead.',
              'Jachtozás, concierge, villakezelés, szállodák: a szakmák eltérnek, de ugyanazok a mondatok térnek vissza a beszélgetéseinkben. Mindegyikhez megmutatjuk, mit csinál helyette az Ön eszköze.'
            )}
          </p>
        </FadeUp>

        <ol className="pa-list">
          {rows.map((r, i) => (
            <li key={r.now[0]} className="pa-row">
              <FadeUp delay={0.04}>
                <div className="pa-pair">
                  <div className="pa-cell pa-now">
                    <span className="pa-label">
                      <span className="pa-num">{String(i + 1).padStart(2, '0')}</span>
                      {d('Aujourd’hui', 'Today', 'Ma')}
                    </span>
                    <h3 className="pa-h font-serif">{r.now[0]}</h3>
                    <p className="pa-p">{r.now[1]}</p>
                  </div>
                  <div className="pa-cell pa-after">
                    <span className="pa-label">{d('Avec votre outil', 'With your tool', 'Az Ön eszközével')}</span>
                    <h3 className="pa-h font-serif">{r.after[0]}</h3>
                    <p className="pa-p">{r.after[1]}</p>
                  </div>
                </div>
              </FadeUp>
            </li>
          ))}
        </ol>

        <Link href={localizedHref('/services', lang)} className="lx-link">
          {d('Ce que nous construisons, en détail', 'What we build, in detail', 'Amit építünk, részletesen')}
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <style jsx>{`
        .pa-title { max-width: 22ch; }
        .pa-list { list-style: none; margin: clamp(56px, 7vw, 88px) 0 0; padding: 0; display: grid; gap: 12px; }
        .pa-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .pa-cell { padding: clamp(28px, 3.2vw, 40px); min-height: 220px; }
        .pa-now { background: #EDF2F1; }
        .pa-after {
          background: linear-gradient(32deg, #010101 0%, #162329 46%, #3D616D 100%);
          color: #F6F7F7;
        }
        .pa-label {
          display: flex; align-items: center; gap: 14px; height: 20px; line-height: 1;
          font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 2.4px; text-transform: uppercase;
          color: #51737D; margin-bottom: 22px;
        }
        .pa-after .pa-label { color: #8DA9AD; }
        .pa-num { font-family: var(--font-serif); font-size: 15px; line-height: 1; letter-spacing: 0; color: #3D616D; }
        .pa-h { margin: 0; font-weight: 300; font-size: clamp(22px, 2.1vw, 27px); line-height: 1.2; color: #010101; }
        .pa-after .pa-h { color: #F6F7F7; }
        .pa-p { margin: 14px 0 0; font-size: 15.5px; font-weight: 300; line-height: 1.7; color: #3D616D; max-width: 46ch; }
        .pa-after .pa-p { color: rgba(246, 247, 247, 0.72); }
        @media (max-width: 760px) {
          .pa-pair { grid-template-columns: 1fr; gap: 0; }
          .pa-cell { min-height: 0; padding: 26px 22px; }
          .pa-list { gap: 20px; }
          .pa-h { font-size: 22px; }
          .pa-p { font-size: 15px; }
        }
      `}</style>
    </section>
  )
}
