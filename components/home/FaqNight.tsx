'use client'

import { useState } from 'react'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'

/**
 * LA FAQ DE L'ACCUEIL, NUIT ET NUMÉROTÉE (refonte du 14 novembre 2026,
 * questions refaites le 13/12/2026). Les questions sont les objections
 * qu'on entend réellement en appel, dans l'ordre où elles pèsent : ce qu'on
 * vend, le prix, le logiciel déjà en place, l'équipe qui ne s'en servira pas,
 * la saison, la dépendance à un studio indépendant, la propriété des données,
 * la place de l'humain. Cinq réponses reprennent mot pour mot la FAQ
 * partagée (faq.* dans lib/i18n.ts) ; les autres pages gardent celle-là.
 * Aucun prix, aucune durée, aucun gain promis. Le schéma FAQPage suit la
 * langue de la page.
 */
export default function FaqNight() {
  const { lang, t } = useLang()
  const d = makeD(lang)
  const [open, setOpen] = useState<number>(-1)

  const items: { q: string; a: string }[] = [
    {
      q: d('Concrètement, vous vendez quoi ?', 'So what exactly do you sell?', 'Pontosan mit árulnak?'),
      a: d(
        'Un logiciel construit pour votre maison : vos demandes (WhatsApp, site, e-mail), vos devis, votre planning, vos prestataires, vos factures et vos propriétaires, au même endroit. On le construit avec vous, sur votre façon de travailler, et il vous appartient.',
        'Software built for your business: your requests (WhatsApp, website, email), quotes, schedule, suppliers, invoices and owners, in one place. We build it with you, around the way you work, and it belongs to you.',
        'Egy az Ön vállalkozására épített szoftvert: a kérései (WhatsApp, weboldal, e-mail), az árajánlatai, a beosztása, a beszállítói, a számlái és a tulajdonosai egy helyen. Önnel együtt építjük, az Ön munkamódjára, és az Öné.'
      ),
    },
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    {
      q: d('On a déjà essayé un logiciel. L’équipe ne s’en est jamais servie.', 'We tried software before. The team never used it.', 'Már kipróbáltunk egy szoftvert. A csapat sosem használta.'),
      a: d(
        'On l’entend souvent, et c’est pour ça qu’on commence petit. Une première brique, celle dont votre équipe se sert tous les jours, avec le moins de boutons possible. Elle l’essaie, nous dit ce qui gêne, on corrige, puis on ajoute la suite. On importe vos fichiers nous-mêmes.',
        'We hear that often, and it’s why we start small. One first piece, the one your team uses every day, with as few buttons as possible. They try it, tell us what gets in the way, we fix it, then we add the next part. We import your files ourselves.',
        'Gyakran halljuk, ezért kicsiben kezdünk. Egy első rész, amelyet a csapata minden nap használ, a lehető legkevesebb gombbal. Kipróbálják, elmondják, mi zavarja őket, kijavítjuk, aztán jön a következő rész. A fájljait mi magunk töltjük be.'
      ),
    },
    {
      q: d('Ce n’est pas le moment, la saison arrive.', 'It’s not the right time, the season is coming.', 'Most nem alkalmas, jön a szezon.'),
      a: d(
        'Alors c’est le bon moment pour en parler. On construit pendant que vous êtes plus calme, votre équipe l’essaie avant la reprise, et on ajuste pendant la saison.',
        'Then it’s the right time to talk. We build while you’re quieter, your team tries it before things pick up, and we adjust during the season.',
        'Akkor épp most érdemes beszélni róla. Akkor építjük, amikor nyugodtabb az időszak, a csapata a szezon előtt kipróbálja, és a szezon közben finomítunk.'
      ),
    },
    {
      q: t('faq.q5'),
      a: d(
        'Le code et les données sont à votre nom. Vous pouvez tout exporter à tout moment, et n’importe quel développeur peut reprendre. Tant qu’on travaille ensemble, celui qui code votre outil reste celui qui vous répond.',
        'The code and the data are in your name. You can export everything at any time, and any developer can take over. As long as we work together, the person who codes your tool is the person who answers you.',
        'A kód és az adatok az Ön nevén vannak. Bármikor mindent exportálhat, és bármely fejlesztő átveheti. Amíg együtt dolgozunk, aki az eszközét kódolja, az válaszol Önnek.'
      ),
    },
    {
      q: d('À qui appartient l’outil ? Faut-il payer un abonnement pour le garder ?', 'Who owns the tool? Do we pay a subscription to keep it?', 'Kié az eszköz? Előfizetést kell fizetni, hogy megtartsuk?'),
      a: d(
        'Il est à vous. Vous payez le développement une fois, puis la maintenance si vous la voulez. Si vous l’arrêtez, l’outil et les données restent à vous. Hébergement en Europe ou aux États-Unis selon où vous êtes, et chacun ne voit que ce qui le concerne.',
        'You own it. You pay for development once, then maintenance if you want it. If you stop, the tool and the data stay yours. Hosted in Europe or in the United States depending on where you are, and everyone only sees what concerns them.',
        'Az Öné. A fejlesztést egyszer fizeti ki, utána a karbantartást, ha kéri. Ha leállítja, az eszköz és az adatok Önnél maradnak. Tárhely Európában vagy az Egyesült Államokban, attól függően, hol működik, és mindenki csak azt látja, ami rá tartozik.'
      ),
    },
    {
      q: d('L’IA va répondre à nos clients à notre place ?', 'Will AI answer our clients for us?', 'A mesterséges intelligencia válaszol majd az ügyfeleinknek helyettünk?'),
      a: d(
        'Non. Le contact avec vos clients reste à vous et à votre équipe. L’outil prépare ce qui se répète, les devis depuis vos tarifs, les relances, les relevés, et rien ne part sans qu’une personne l’ait relu.',
        'No. Client contact stays with you and your team. The tool prepares what repeats, quotes from your rates, reminders, statements, and nothing goes out until a person has read it.',
        'Nem. Az ügyfélkapcsolat Önnél és a csapatánál marad. Az eszköz előkészíti, ami ismétlődik: árajánlatokat az árai alapján, emlékeztetőket, kimutatásokat, és semmi sem megy ki, amíg egy ember át nem nézte.'
      ),
    },
    { q: t('faq.q8'), a: t('faq.a8') },
    { q: t('faq.q9'), a: t('faq.a9') },
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  }

  return (
    <section id="faq" className="fq lx-section v3-night">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="fq-wrap">
        <FadeUp>
          <span className="v3-label" style={{ textAlign: 'center' }}>{d('FAQ', 'FAQ', 'GYIK')}</span>
          <h2 className="lx-title fq-title">
            {d('Ce qu’on nous demande ', 'What people ask us ', 'Amit kérdezni szoktak ')}
            <span className="accent">{d('avant de commencer.', 'before we start.', 'mielőtt elkezdjük.')}</span>
          </h2>
        </FadeUp>

        <ol className="fq-list">
          {items.map((it, i) => {
            const isOpen = i === open
            return (
              <li key={it.q} className={`fq-item${isOpen ? ' fq-open' : ''}`}>
                <button type="button" className="fq-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="font-mono fq-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-sans fq-q">{it.q}</span>
                  <span className="fq-plus" aria-hidden="true" />
                </button>
                <div className="fq-a-wrap" hidden={!isOpen}>
                  <p className="font-sans fq-a">{it.a}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <style jsx>{`
        .fq-wrap { max-width: 860px; margin: 0 auto; }
        .fq-title { margin: 18px auto 0; max-width: none; text-align: center; }
        .fq-list { list-style: none; margin: clamp(48px, 6vw, 72px) 0 0; padding: 0; border-top: 1px solid rgba(255, 255, 255, 0.1); }
        .fq-item { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .fq-head {
          width: 100%; display: grid; grid-template-columns: 44px minmax(0, 1fr) 18px; align-items: baseline; gap: 0;
          padding: 24px 0; background: none; border: 0; cursor: pointer; text-align: left; color: inherit;
          -webkit-tap-highlight-color: transparent;
        }
        .fq-num { font-family: var(--font-serif); font-style: normal; font-size: 17px; letter-spacing: 0; color: rgba(246,247,247,0.42); transition: color 0.3s ease; }
        .fq-open .fq-num, .fq-head:hover .fq-num { color: var(--accent); }
        .fq-q { font-size: clamp(16px, 1.5vw, 18px); font-weight: 400; line-height: 1.45; color: #F6F7F7; padding-right: 16px; }
        .fq-plus { position: relative; align-self: center; width: 14px; height: 14px; }
        .fq-plus::before, .fq-plus::after {
          content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1.3px; margin-top: -0.65px;
          background: rgba(246,247,247,0.6); transition: transform 0.35s ease;
        }
        .fq-plus::after { transform: rotate(90deg); }
        .fq-open .fq-plus::after { transform: rotate(0deg); }
        .fq-a-wrap { padding: 0 34px 26px 44px; animation: fqIn 0.45s ease both; }
        @keyframes fqIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .fq-a { margin: 0; font-size: 15px; font-weight: 300; line-height: 1.75; color: rgba(246,247,247,0.66); }
        @media (max-width: 640px) {
          .fq-head { grid-template-columns: 36px minmax(0, 1fr) 16px; padding: 20px 0; }
          .fq-a-wrap { padding: 0 8px 22px 36px; }
        }
      `}</style>
    </section>
  )
}
