'use client'

import Link from '@/components/ui/Link'
import FadeUp from '@/components/ui/FadeUp'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { hasTranslation, localizedHref } from '@/lib/routes'
import type { Lang } from '@/lib/i18n'

/**
 * LES TUILES DE RÉALISATIONS (refonte du 9 novembre 2026). Trois sur
 * l'accueil, quatre sur /case-studies. Chaque tuile : une vraie photo prise
 * sur place, cadrée sur les visages, le client, le secteur, une ligne de
 * résultat. La conciergerie sous NDA n'a pas de tuile (Nathan, 09/11 :
 * « ne mets pas la conciergerie ») ; le podcast Chromosome prend sa place.
 *
 * ⚠︎ Les lignes de résultat reprennent mot pour mot ce qui est déjà publié
 * ou validé par Nathan : la forme imposée de la conciergerie sous NDA
 * (brain/accounts/conciergerie-nda.md), les 40 h des Chartreux, les titres
 * des cas existants. Rien d'inventé.
 */
type Tile = {
  key: string
  label: Record<Lang, string>
  line: Record<Lang, string>
  href: string
  photo?: string
  /** Cadrage de la photo dans la tuile (object-position), pour garder les visages. */
  pos?: string
  /** Version 800 px de la photo, servie aux téléphones (la tuile y fait ~360 px de large). */
  photoSmall?: string
  glyph?: number
}

const TILES: Tile[] = [
  {
    key: 'chromosome',
    label: { fr: 'Chromosome · Saint-Étienne', en: 'Chromosome · Saint-Étienne', hu: 'Chromosome · Saint-Étienne' },
    line: {
      fr: 'Tout leur fonctionnement sur un logiciel qui leur appartient.',
      en: 'Everything they run, on software that belongs to them.',
      hu: 'A teljes működésük egy szoftveren, amely az övék.',
    },
    href: '/case-studies/chromosome',
    /* Image de la vidéo du podcast (YouTube aMIjJbzuhDc), en 1280 px : la
       version du bandeau ne faisait que 400 px. */
    photo: '/realisations/podcast-chromosome.jpg',
    pos: 'center 45%',
  },
  {
    key: 'chartreux',
    label: { fr: 'Institut des Chartreux · Lyon', en: 'Institut des Chartreux · Lyon', hu: 'Institut des Chartreux · Lyon' },
    line: {
      fr: 'Neuf tableurs remplacés par un seul outil. 40\u00A0h par mois rendues à l’équipe.',
      en: 'Nine spreadsheets replaced by one tool. 40 hours a month given back to the team.',
      hu: 'Kilenc táblázat helyett egyetlen eszköz. Havi 40 óra visszaadva a csapatnak.',
    },
    href: '/case-studies/institut-des-chartreux',
    photo: '/realisations/chartreux-terrasse.webp',
    photoSmall: '/realisations/chartreux-terrasse-800.webp',
    pos: 'center 18%',
  },
  {
    key: 'vendeglatas',
    label: { fr: 'Vendéglátás Menedzsment · Budapest', en: 'Vendéglátás Menedzsment · Budapest', hu: 'Vendéglátás Menedzsment · Budapest' },
    line: {
      fr: 'Vingt-cinq ans de méthode devenus un système qui rédige ses rapports.',
      en: 'Twenty-five years of method turned into a system that writes his reports.',
      hu: 'Huszonöt év módszere egy rendszerré, amely megírja a riportjait.',
    },
    href: '/case-studies/conseil-b2b-budapest',
    photo: '/realisations/zoltan-budapest.webp',
    pos: 'center top',
  },
  {
    key: 'iut',
    label: { fr: 'IUT de Saint-Étienne · département TC', en: 'IUT de Saint-Étienne · Sales & Marketing dept.', hu: 'IUT de Saint-Étienne · kereskedelmi tanszék' },
    line: {
      fr: 'Un outil construit sur leur cahier des charges, pour que les étudiants prospectent sur un vrai outil.',
      en: 'A tool built on their own specification, so students prospect with a real tool.',
      hu: 'A saját követelményeikre épített eszköz, hogy a hallgatók valódi eszközzel dolgozzanak.',
    },
    href: '/case-studies/iut-saint-etienne',
    photo: '/realisations/iut-temoignage-poster.jpg',
    pos: 'left center',
  },
  /* Les deux cas anonymes (02/12/2026) : clients réels, en production depuis
     novembre 2026, présentés sans nom. Pas de photo (aucune image client) :
     le dessin au trait du secteur, comme sur les pages secteur. */
  {
    key: 'yachting-tivat',
    label: { fr: 'Charter et gestion de yachts · Tivat', en: 'Yacht charter & management · Tivat', hu: 'Jachtbérlés és -kezelés · Tivat' },
    line: {
      fr: 'Chaque bateau suivi dans un seul logiciel, de son entrée en gestion au rapport du propriétaire.',
      en: 'Every yacht followed in one piece of software, from coming into management to the owner’s report.',
      hu: 'Minden jacht egyetlen szoftverben, a kezelésbe vételtől a tulajdonos jelentéséig.',
    },
    href: '/case-studies/yacht-management-company-tivat',
    glyph: 0,
  },
  {
    key: 'conciergerie-suisse',
    label: { fr: 'Conciergerie · Suisse', en: 'Concierge company · Switzerland', hu: 'Concierge-cég · Svájc' },
    line: {
      fr: 'Le bureau et l’équipe sur le même outil, de la tournée de neige à la facture.',
      en: 'The office and the team on the same tool, from the snow round to the invoice.',
      hu: 'Az iroda és a csapat ugyanazon az eszközön, a hókotrási körtől a számláig.',
    },
    href: '/case-studies/concierge-company-switzerland',
    glyph: 2,
  },
]

/* 07/12/2026 : seuls les cas encore publiés ont leur tuile (l'IUT est
   redirigé). 13/12/2026 : Vendéglátás Menedzsment et Chromosome reviennent
   (Nathan). Sur /work/, les cas avec une vraie photo d'abord ; l'accueil garde
   ses trois tuiles. */
const byKey = (keys: string[]) =>
  keys.map((k) => TILES.find((t) => t.key === k)).filter((t): t is Tile => !!t && hasTranslation(t.href, 'fr'))
const ALL_ORDER = ['chartreux', 'vendeglatas', 'chromosome', 'yachting-tivat', 'conciergerie-suisse', 'iut']
/* 13/12/2026 (Nathan) : sur l'accueil, les trois cas avec une vraie photo, en plus petit. */
const HOME_ORDER = ['chartreux', 'vendeglatas', 'chromosome']

export default function WorkTiles({ variant = 'home' }: { variant?: 'home' | 'all' }) {
  const { lang } = useLang()
  const d = makeD(lang)
  const tiles = byKey(variant === 'home' ? HOME_ORDER : ALL_ORDER)

  return (
    <section id={variant === 'home' ? 'realisations' : 'tous-les-cas'} className="lx-section" style={{ paddingTop: variant === 'home' ? 'clamp(80px, 9vw, 120px)' : 24 }}>
      <div className="lx-wrap">
        {variant === 'home' && (
          <FadeUp>
            <span className="lx-eyebrow">{d('Réalisations', 'Case studies', 'Esettanulmányok')}</span>
            {/* La promesse, option B (validée par Nathan le 02/12/2026) : le bénéfice, pas la technique. */}
            <h2 className="lx-title" style={{ maxWidth: 'none' }}>{d('Des outils qui font ', 'Software your clients ', 'Szoftver, amiért az ügyfelei ')}<span className="accent">{d('revenir vos clients.', 'come back for.', 'visszatérnek.')}</span></h2>
          </FadeUp>
        )}

        <div className={`wt-grid${variant === 'all' ? ' wt-grid-all' : ' wt-grid-home'}`}>
          {tiles.map((t, i) => (
            <FadeUp key={t.key} delay={0.06 * i}>
              <Link href={localizedHref(t.href, lang)} className="wt-tile">
                <div className={`wt-media${t.photo ? '' : ' wt-media-plain'}`}>
                  {t.photo ? (
                    /* Sur /work/, la première tuile est en haut de l'écran : c'est
                       l'image que Google mesure (LCP), elle part tout de suite. */
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={t.photo}
                      srcSet={t.photoSmall ? `${t.photoSmall} 800w, ${t.photo} 1200w` : undefined}
                      sizes={t.photoSmall ? '(max-width: 860px) 92vw, 600px' : undefined}
                      alt={t.label[lang]}
                      loading={variant === 'all' && i === 0 ? 'eager' : 'lazy'}
                      fetchPriority={variant === 'all' && i === 0 ? 'high' : undefined}
                      style={{ objectPosition: t.pos ?? 'center' }}
                    />
                  ) : (
                    /* Sans photo (13/12/2026, charte) : le dégradé bleu-gris et le
                       lieu, plus de dessin au trait (« dégueulasse », Nathan). */
                    <span className="font-serif wt-place" aria-hidden="true">{t.label[lang].split('·').pop()?.trim()}</span>
                  )}
                </div>
                <span className="font-mono wt-label">{t.label[lang]}</span>
                <p className="font-serif wt-line">{t.line[lang]}</p>
              </Link>
            </FadeUp>
          ))}
        </div>

        {variant === 'home' && (
          <FadeUp>
            <Link href={localizedHref('/case-studies', lang)} className="lx-link">
              {d('Voir toutes nos réalisations', 'See all our case studies', 'Összes esettanulmány')} <span aria-hidden="true">→</span>
            </Link>
          </FadeUp>
        )}
      </div>

      <style jsx>{`
        .wt-grid {
          margin-top: 64px;
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px;
        }
        .wt-grid-all { margin-top: 0; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; }
        :global(.wt-tile) { display: flex; flex-direction: column; text-decoration: none; color: inherit; }
        .wt-media {
          position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 4px;
          background: var(--bg-elevated);
        }
        .wt-media img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.6s ease;
        }
        :global(.wt-tile:hover) .wt-media img { transform: scale(1.03); }
        .wt-media-plain {
          display: flex; align-items: flex-end; justify-content: flex-start;
          padding: 24px 26px;
          background: linear-gradient(32deg, #010101 0%, #162329 38%, #3D616D 78%, #8DA9AD 118%);
          color: #F6F7F7;
          transition: filter 0.5s ease;
        }
        :global(.wt-tile:hover) .wt-media-plain { filter: brightness(1.1); }
        .wt-place { font-size: clamp(30px, 3vw, 44px); font-weight: 300; line-height: 1; letter-spacing: -0.01em; color: #F6F7F7; }
        .wt-label {
          margin-top: 20px; font-size: 10.5px; letter-spacing: 1.8px; text-transform: uppercase;
          color: var(--text-muted);
        }
        .wt-line {
          margin: 10px 0 0; font-size: clamp(19px, 1.8vw, 22px); font-weight: 300; line-height: 1.3; color: var(--text);
        }
        /* L'accueil : trois petites tuiles. */
        .wt-grid-home { max-width: 920px; gap: 24px; margin-top: 48px; }
        .wt-grid-home .wt-media { aspect-ratio: 4 / 3; }
        .wt-grid-home .wt-label { margin-top: 14px; font-size: 9.5px; letter-spacing: 1.5px; }
        .wt-grid-home .wt-line { margin-top: 8px; font-size: 16.5px; line-height: 1.35; }
        @media (max-width: 860px) {
          .wt-grid { grid-template-columns: 1fr; gap: 40px; margin-top: 40px; }
          .wt-grid-home { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
          .wt-grid-home .wt-line { font-size: 15px; }
        }
        /* Téléphone : une ligne par cas, la photo en vignette à gauche. */
        @media (max-width: 560px) {
          .wt-grid-home { grid-template-columns: 1fr; gap: 18px; }
          .wt-grid-home :global(.wt-tile) {
            display: grid; grid-template-columns: 132px minmax(0, 1fr); grid-template-rows: auto 1fr; column-gap: 16px;
          }
          /* 3/2 et pas carré : la photo Chromosome garde les deux visages. */
          .wt-grid-home .wt-media { grid-row: 1 / span 2; aspect-ratio: 3 / 2; }
          .wt-grid-home .wt-label { margin-top: 4px; }
          .wt-grid-home .wt-line { font-size: 15.5px; }
          .wt-grid-all { margin-top: 0; }
          .wt-line { font-size: 19px; }
        }
      `}</style>
    </section>
  )
}
