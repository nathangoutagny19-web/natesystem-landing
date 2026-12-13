'use client'

import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'

/**
 * OÙ VOUS EN ÊTES APRÈS (accueil, 13/12/2026). Remplace la bande noire de
 * positionnement. Ce que les dirigeants nous décrivent quand on leur demande
 * où ils veulent arriver : garder la main sur le service et la relation
 * client, et que l'outil porte ce qui se répète. Trois moments de la vie de
 * l'entreprise, sans chiffre ni gain promis.
 */
export default function Destination() {
  const { lang } = useLang()
  const d = makeD(lang)

  const moments = [
    {
      k: d('Le matin', 'In the morning', 'Reggel'),
      t: d(
        'Chacun ouvre l’outil et voit sa journée. Personne n’a besoin de vous appeler pour savoir quoi faire.',
        'Everyone opens the tool and sees their day. Nobody needs to call you to know what to do.',
        'Mindenki megnyitja az eszközt, és látja a napját. Senkinek sem kell Önt felhívnia, hogy tudja, mi a dolga.'
      ),
    },
    {
      k: d('En pleine saison', 'In high season', 'Főszezonban'),
      t: d(
        'Les demandes, les plannings et les extras restent au même endroit quand tout s’accélère. Rien ne dépend de la mémoire d’une seule personne.',
        'Requests, schedules and extras stay in one place when everything speeds up. Nothing depends on one person’s memory.',
        'A kérések, a beosztások és az extrák egy helyen maradnak, amikor minden felgyorsul. Semmi sem egyetlen ember emlékezetén múlik.'
      ),
    },
    {
      k: d('En fin de mois', 'At month end', 'Hónap végén'),
      t: d(
        'Factures, relevés des propriétaires et sommes à encaisser sont prêts. Vous relisez, vous envoyez.',
        'Invoices, owner statements and payments due are ready. You review, you send.',
        'A számlák, a tulajdonosi kimutatások és a beszedendő összegek készen állnak. Ön átnézi és elküldi.'
      ),
    },
  ]

  return (
    <section id="apres" className="ds lx-section v3-night">
      <div className="lx-wrap">
        <FadeUp>
          <span className="lx-eyebrow">{d('Après', 'After', 'Utána')}</span>
          <h2 className="lx-title ds-title">
            {d('Vous gardez la main sur le service. ', 'You stay in charge of the service. ', 'A szolgáltatás az Ön kezében marad. ')}
            <span className="accent">{d('L’outil porte tout le reste.', 'The tool carries everything else.', 'A többit az eszköz viszi.')}</span>
          </h2>
          <p className="lx-lead ds-lead">
            {d(
              'Le contact avec le client, les décisions et les demandes délicates restent à vous et à votre équipe. Ce qui se répète chaque jour (recopier, relancer, vérifier, facturer) passe dans un logiciel construit pour votre maison, et qui vous appartient.',
              'Client contact, decisions and delicate requests stay with you and your team. What repeats every day (copying, chasing, checking, invoicing) moves into software built for your business, and it belongs to you.',
              'Az ügyfélkapcsolat, a döntések és a kényes kérések Önnél és a csapatánál maradnak. Ami minden nap ismétlődik (másolás, emlékeztetés, ellenőrzés, számlázás), az egy kifejezetten az Ön vállalkozására épített szoftverbe kerül, amely az Öné.'
            )}
          </p>
        </FadeUp>

        <ul className="ds-moments">
          {moments.map((m, i) => (
            <li key={m.k} className="ds-cell">
              <FadeUp delay={0.06 * i}>
                <span className="ds-k">{m.k}</span>
                <p className="ds-t font-serif">{m.t}</p>
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        .ds-title { max-width: 20ch; }
        .ds-lead { max-width: 700px; }
        .ds-moments {
          list-style: none; margin: clamp(56px, 7vw, 88px) 0 0; padding: 0;
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
        }
        .ds-cell {
          min-height: 300px; padding: clamp(28px, 3vw, 40px);
          background: linear-gradient(32deg, #162329 0%, #3D616D 62%, #8DA9AD 122%);
          display: flex; flex-direction: column;
        }
        .ds-k {
          display: block; font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 2.4px;
          text-transform: uppercase; color: #DBEAE5; margin-bottom: 26px;
        }
        .ds-t { margin: 0; font-weight: 300; font-size: clamp(21px, 1.9vw, 25px); line-height: 1.32; color: #F6F7F7; }
        @media (max-width: 900px) {
          .ds-moments { grid-template-columns: 1fr; }
          .ds-cell { min-height: 0; padding: 28px 22px; }
          .ds-t { font-size: 21px; }
        }
      `}</style>
    </section>
  )
}
