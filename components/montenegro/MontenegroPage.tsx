import Link from '@/components/ui/Link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import ClientsBar from '@/components/home/ClientsBar'
import HeroNight from '@/components/home/HeroNight'
import { AUDIT_LINK, SITE_URL } from '@/lib/constants'
import { localizedHref } from '@/lib/routes'
import type { MontenegroPageData } from '@/lib/montenegro'

/* Les liens vers les pages métiers depuis chaque page locale (19/11/2026). */
const PILLAR_LINKS = {
  yacht: { href: '/yacht-management-software', label: 'Custom yacht management software' },
  charter: { href: '/yacht-charter-software', label: 'Yacht charter management software' },
  apa: { href: '/guides/yacht-charter-apa-tracking', label: 'Guide: tracking the APA on a yacht charter' },
  concierge: { href: '/luxury-concierge-software', label: 'Software for luxury concierge services' },
  villas: { href: '/luxury-villa-management-software', label: 'Luxury villa and estate management software' },
  owner: { href: '/guides/owner-statement', label: 'Guide: owner statements for villas and yachts' },
}
/* Leurs jumelles françaises (13/12/2026). Le guide APA n'existe qu'en anglais :
   à sa place, le guide « sur mesure ou du marché ». */
const PILLAR_LINKS_FR = {
  yacht: { href: '/fr/logiciel-gestion-yacht-sur-mesure', label: 'Logiciel de gestion de yachts sur mesure' },
  charter: { href: '/fr/logiciel-yacht-charter', label: 'Logiciel de gestion de yacht charter' },
  yachtGuide: { href: '/fr/guides/logiciel-gestion-yacht-sur-mesure-ou-du-marche', label: 'Guide : logiciel de gestion de yacht, sur mesure ou du marché ?' },
  concierge: { href: '/fr/logiciel-conciergerie-de-luxe', label: 'Logiciel pour conciergerie de luxe' },
  villas: { href: '/fr/logiciel-gestion-villas-de-luxe', label: 'Logiciel de gestion de villas de luxe' },
  owner: { href: '/fr/guides/releve-proprietaire', label: 'Guide : le relevé propriétaire, pour villas et yachts' },
}
/* 07/12/2026 : plus de lien vers la page hôtels (hors métier, redirigée). */
const LOCAL_LINKS: Record<MontenegroPageData['path'], { href: string; label: string }[]> = {
  '/montenegro': [PILLAR_LINKS.yacht, PILLAR_LINKS.charter, PILLAR_LINKS.concierge, PILLAR_LINKS.villas],
  '/montenegro/tivat': [PILLAR_LINKS.yacht, PILLAR_LINKS.charter, PILLAR_LINKS.apa, PILLAR_LINKS.concierge, PILLAR_LINKS.villas, PILLAR_LINKS.owner],
  '/montenegro/kotor': [PILLAR_LINKS.villas, PILLAR_LINKS.concierge],
  '/adriatic': [PILLAR_LINKS.yacht, PILLAR_LINKS.charter, PILLAR_LINKS.apa, PILLAR_LINKS.owner],
  '/fr/agence-site-web-tivat': [PILLAR_LINKS_FR.yacht, PILLAR_LINKS_FR.charter, PILLAR_LINKS_FR.yachtGuide, PILLAR_LINKS_FR.concierge, PILLAR_LINKS_FR.villas, PILLAR_LINKS_FR.owner],
}

/* Les libellés fixes de la page, par langue (13/12/2026). */
const UI = {
  en: {
    heroLabel: 'Based in Tivat · Working worldwide',
    why: 'Why NateSystem',
    byIndustry: 'By industry',
    questions: 'Questions',
    cta: 'Get your free audit',
    faqLang: 'en',
  },
  fr: {
    heroLabel: 'Basés à Tivat · Sur place ou à distance',
    why: 'Pourquoi NateSystem',
    byIndustry: 'Par métier',
    questions: 'Questions fréquentes',
    cta: 'Recevoir votre audit gratuit',
    faqLang: 'fr-FR',
  },
} as const

/**
 * Les pages Monténégro (/montenegro, /montenegro/tivat, /montenegro/kotor,
 * /adriatic) en anglais, et la page Tivat en français (/fr/agence-site-web-tivat,
 * 13/12/2026). `lang` choisit les libellés fixes, le bouton et la langue du
 * JSON-LD ; le texte vient de `data`.
 *
 * Composant serveur : tout le texte est dans le HTML livré, ce que Google lit
 * en premier. La FAQ est en <details>, sans JavaScript, et son JSON-LD reprend
 * mot pour mot ce qui est affiché (Google pénalise un schema qui diverge).
 *
 * ⚠︎ Aucun prix, aucun délai, aucun chiffre qui ne soit pas dans la liste des
 * preuves autorisées, aucun nom de client sous NDA. Wandering Yacht apparaît
 * seulement par son logo, dans la barre (accord écrit de Ray du 16/11/2026,
 * voir ClientsBar).
 */
export default function MontenegroPage({ data, lang = 'en' }: { data: MontenegroPageData; lang?: 'en' | 'fr' }) {
  const url = `${SITE_URL}${data.path}/`
  const ui = UI[lang]

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: 'NateSystem',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: 'nathan@natesystem.com',
      founder: { '@type': 'Person', name: 'Nathan Goutagny' },
      /* Basé à Tivat, d'après Nathan (8 novembre 2026). Clients au Monténégro,
         en Suisse, en France et en Hongrie. */
      address: { '@type': 'PostalAddress', addressLocality: 'Tivat', addressCountry: 'ME' },
      areaServed: data.areaServed.map((name) => ({ '@type': 'Place', name })),
      knowsAbout: data.services.map((s) => s.title),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: data.breadcrumb.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${SITE_URL}${b.href === '/' ? '/' : `${b.href}/`}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: ui.faqLang,
      url,
      mainEntity: data.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  const h2 = { fontSize: 'clamp(26px, 3.4vw, 38px)', lineHeight: 1.15, color: 'var(--text)' } as const
  const body = { fontSize: 16, fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.65 } as const

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav tone="dark" />
      <main>
        {/* Le même hero que l'accueil (Nathan, 8 novembre 2026 : « remets la même
            hero que ce matin »), donc celui de la charte depuis le 13/12/2026.
            Depuis le 19/11/2026, son slogan n'est plus balisé H1 (même
            apparence) : le H1 est le titre local juste en dessous, pour que
            Google lise Tivat, Kotor ou l'Adriatique comme sujet principal. */}
        <HeroNight label={ui.heroLabel} titleAs="p" />

        <ClientsBar />

        {/* Le titre local et son introduction */}
        <section className="flex flex-col items-center text-center" style={{ padding: '72px 20px 0' }}>
          <span className="section-label" style={{ letterSpacing: 3 }}>{data.eyebrow}</span>
          <h1 className="font-serif font-normal" style={{ ...h2, maxWidth: 820, marginTop: 18 }}>{data.h1}</h1>
          <p className="font-sans" style={{ ...body, maxWidth: 680, marginTop: 18 }}>{data.intro}</p>
        </section>

        {/* What we build */}
        <section style={{ padding: '56px 20px 72px', maxWidth: 1080, margin: '0 auto' }}>
          <h2 className="font-serif font-normal text-center" style={h2}>{data.servicesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" style={{ marginTop: 40 }}>
            {data.services.map((s) => (
              <article key={s.title} style={{ padding: 28, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--bg-card)' }}>
                <h3 className="font-serif" style={{ fontSize: 23, fontWeight: 300, lineHeight: 1.25, color: 'var(--text)' }}>{s.title}</h3>
                <p className="font-sans" style={{ ...body, marginTop: 10 }}>{s.text}</p>
                <ul className="font-sans" style={{ marginTop: 14, paddingLeft: 18, listStyle: 'disc', color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7 }}>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* The problems */}
        <section style={{ padding: '24px 20px 72px', maxWidth: 820, margin: '0 auto' }}>
          <h2 className="font-serif font-normal text-center" style={h2}>{data.painsTitle}</h2>
          <ul className="font-sans" style={{ marginTop: 32, display: 'grid', gap: 14 }}>
            {data.pains.map((p) => (
              <li key={p} style={{ ...body, color: 'var(--text)', paddingLeft: 18, borderLeft: '2px solid var(--accent)' }}>{p}</li>
            ))}
          </ul>
          {data.painsOutro && (
            <p className="font-sans text-center" style={{ ...body, marginTop: 28 }}>{data.painsOutro}</p>
          )}
        </section>

        {/* Local */}
        <section style={{ padding: '24px 20px 72px', maxWidth: 820, margin: '0 auto' }}>
          <h2 className="font-serif font-normal" style={h2}>{data.localTitle}</h2>
          {data.local.map((para) => (
            <p key={para} className="font-sans" style={{ ...body, marginTop: 18 }}>{para}</p>
          ))}
          {data.related.length > 0 && (
            <p className="font-sans" style={{ ...body, marginTop: 18 }}>
              {data.related.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && ' · '}
                  <Link href={r.href} style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: 3 }}>{r.label}</Link>
                </span>
              ))}
            </p>
          )}
        </section>

        {/* Why */}
        <section style={{ padding: '24px 20px 72px', maxWidth: 1080, margin: '0 auto' }}>
          <h2 className="font-serif font-normal text-center" style={h2}>{ui.why}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ marginTop: 36 }}>
            {data.why.map((w) => (
              <div key={w.title} style={{ padding: 24, borderRadius: 14, border: '1px solid var(--border)' }}>
                <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 300, lineHeight: 1.3, color: 'var(--text)' }}>{w.title}</h3>
                <p className="font-sans" style={{ ...body, fontSize: 15, marginTop: 8 }}>{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Par métier : les pages piliers et les guides (SEO local, 19/11/2026).
            Chaque page locale renvoie vers les métiers qu'elle sert. */}
        <section style={{ padding: '24px 20px 72px', maxWidth: 820, margin: '0 auto' }}>
          <h2 className="font-serif font-normal text-center" style={h2}>{ui.byIndustry}</h2>
          <ul style={{ listStyle: 'none', margin: '28px 0 0', padding: 0, borderTop: '1px solid var(--border)' }}>
            {LOCAL_LINKS[data.path].map((l) => (
              <li key={l.href} style={{ borderBottom: '1px solid var(--border)' }}>
                <Link href={l.href} className="font-sans" style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '16px 0', fontSize: 17, color: 'var(--text)', textDecoration: 'none' }}>
                  <span>{l.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section style={{ padding: '24px 20px 72px', maxWidth: 820, margin: '0 auto' }}>
          <h2 className="font-serif font-normal text-center" style={h2}>{ui.questions}</h2>
          <div style={{ marginTop: 28 }}>
            {data.faq.map((f) => (
              <details key={f.q} style={{ borderBottom: '1px solid var(--border)', padding: '18px 0' }}>
                <summary className="font-sans" style={{ fontSize: 17, fontWeight: 400, color: 'var(--text)', cursor: 'pointer' }}>{f.q}</summary>
                <p className="font-sans" style={{ ...body, marginTop: 10 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="flex flex-col items-center text-center" style={{ padding: '24px 20px 96px' }}>
          <h2 className="font-serif font-normal" style={{ ...h2, maxWidth: 720 }}>{data.ctaTitle}</h2>
          <p className="font-sans" style={{ ...body, maxWidth: 600, marginTop: 16 }}>{data.ctaText}</p>
          <Link href={localizedHref(AUDIT_LINK, lang)} className="btn-primary" style={{ fontSize: 14, marginTop: 28 }}>
            <span className="btn-primary-dot" />
            {ui.cta} →
          </Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
