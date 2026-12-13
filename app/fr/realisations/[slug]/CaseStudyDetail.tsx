'use client'

import Link from '@/components/ui/Link'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import Divider from '@/components/ui/Divider'
import LiteYouTube from '@/components/ui/LiteYouTube'
import DeviceMockup from '@/components/ui/DeviceMockup'
import { AUDIT_LINK } from '@/lib/constants'
import { useLang } from '@/components/providers/LangProvider'
import { makeD } from '@/lib/lang'
import { localizedHref } from '@/lib/routes'
import type { CaseStudy } from '@/lib/case-studies'

const SECTIONS = [
  { n: '01', key: 'problem' as const, labelTitle: 'problemTitle' as const },
  { n: '02', key: 'solution' as const, labelTitle: 'solutionTitle' as const },
  { n: '03', key: 'results' as const, labelTitle: 'resultsTitle' as const },
]

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const { lang } = useLang()
  const d = makeD(lang)

  return (
    <main>
      <Nav />

      {/* Hero */}
      <section style={{ padding: '160px 24px 32px' }}>
        <div className="mx-auto" style={{ maxWidth: '820px' }}>
          <FadeUp>
            <span className="section-label">
              {d('Réalisation', 'Case study', 'Esettanulmány')} · {study.sector} · {study.location}
            </span>
            <h1
              className="font-serif"
              style={{
                fontSize: 'clamp(38px, 6vw, 64px)',
                fontWeight: 300,
                lineHeight: 1.05,
                color: 'var(--text)',
                margin: '0 0 20px',
              }}
            >
              {study.title}
            </h1>
            <p
              className="font-sans"
              style={{
                fontSize: '19px',
                fontWeight: 300,
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: '640px',
              }}
            >
              {study.subtitle}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Métriques : seulement quand le cas en a de sourcées (jamais de chiffre inventé). */}
      {study.metrics.length > 0 && (
      <section style={{ padding: '16px 24px 48px' }}>
        <div className="mx-auto" style={{ maxWidth: '900px' }}>
          <FadeUp>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: '14px',
              }}
            >
              {study.metrics.map((m, i) => (
                <div
                  key={i}
                  style={{
                    padding: '22px 20px',
                    borderRadius: 14,
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="font-serif"
                    style={{ fontSize: '34px', fontWeight: 300, color: 'var(--accent)', lineHeight: 1, marginBottom: 10 }}
                  >
                    {m.value}
                  </div>
                  <div
                    className="font-sans"
                    style={{ fontSize: '13.5px', fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.5 }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
      )}

      {/* Le média : vidéo YouTube, vidéo servie par le site, ou maquette de démo. */}
      {(study.videoId || study.localVideo || study.mock) && (
        <section style={{ padding: '0 24px 64px' }}>
          <div className="mx-auto" style={{ maxWidth: '900px' }}>
            <FadeUp>
              {study.mock ? (
                <div style={{ maxWidth: 820, margin: '0 auto' }}>
                  <DeviceMockup {...study.mock} tone="light" />
                </div>
              ) : (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  paddingBottom: '56.25%',
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                }}
              >
                {study.localVideo ? (
                  <video
                    src={study.localVideo.src}
                    poster={study.localVideo.poster}
                    controls
                    playsInline
                    preload="none"
                    aria-label={study.videoTitle ?? study.title}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : study.videoId ? (
                  <LiteYouTube
                    id={study.videoId}
                    start={study.videoStart}
                    title={study.videoTitle ?? d(`Témoignage vidéo, ${study.title}`, `Video testimonial, ${study.title}`, `Videós ajánlás, ${study.title}`)}
                  />
                ) : null}
              </div>
              )}
            </FadeUp>

            {study.photo && (
              <FadeUp delay={0.1}>
                <figure style={{ margin: '28px auto 0', maxWidth: 420 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.photo.src}
                    alt={study.photo.alt}
                    loading="lazy"
                    width={1200}
                    height={1200}
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                      borderRadius: 12,
                      border: '1px solid var(--border)',
                    }}
                  />
                  <figcaption
                    className="font-mono"
                    style={{
                      fontSize: 10.5,
                      letterSpacing: 0.6,
                      color: 'var(--text-secondary)',
                      opacity: 0.8,
                      marginTop: 10,
                      textAlign: 'center',
                    }}
                  >
                    {study.photo.caption}
                  </figcaption>
                </figure>
              </FadeUp>
            )}
          </div>
        </section>
      )}

      <Divider />

      {/* Problème · Solution · Résultats */}
      <section style={{ padding: '64px 24px 24px' }}>
        <div className="mx-auto" style={{ maxWidth: '820px' }}>
          {SECTIONS.map((s) => (
            <FadeUp key={s.n}>
              <div style={{ marginBottom: 56 }}>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: 14,
                  }}
                >
                  {s.n} · {study[s.labelTitle]}
                </div>
                {(study[s.key] as string[]).map((p, i) => (
                  <p
                    key={i}
                    className="font-sans"
                    style={{
                      fontSize: '17px',
                      fontWeight: 300,
                      color: 'var(--text-secondary)',
                      lineHeight: 1.75,
                      margin: '0 0 16px',
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </FadeUp>
          ))}

          {/* Citation (si le client a validé un témoignage nominatif) */}
          {study.quote ? (
            <FadeUp>
              <blockquote
                style={{
                  margin: '8px 0 0',
                  padding: '28px 28px 28px 30px',
                  borderLeft: '3px solid var(--accent)',
                  background: 'var(--bg-card)',
                  borderRadius: '0 14px 14px 0',
                }}
              >
                <p
                  className="font-serif"
                  style={{ fontSize: 'clamp(21px, 3vw, 27px)', fontWeight: 300, color: 'var(--text)', lineHeight: 1.4, margin: '0 0 18px' }}
                >
                  « {study.quote} »
                </p>
                {study.quoteMore?.map((q, i) => (
                  <p
                    key={i}
                    className="font-serif"
                    style={{ fontSize: 'clamp(17px, 2.2vw, 20px)', fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.45, margin: '0 0 12px' }}
                  >
                    « {q} »
                  </p>
                ))}
                <div className="font-sans" style={{ fontSize: '14.5px', fontWeight: 500, color: 'var(--text)', marginTop: study.quoteMore?.length ? 18 : 0 }}>
                  {study.quoteAuthor}
                </div>
                <div className="font-sans" style={{ fontSize: '13px', fontWeight: 300, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {study.quoteRole}
                </div>
              </blockquote>
            </FadeUp>
          ) : study.anonymous ? (
            <FadeUp>
              <div
                style={{
                  margin: '8px 0 0',
                  padding: '22px 26px',
                  borderLeft: '3px solid var(--border)',
                  background: 'var(--bg-card)',
                  borderRadius: '0 14px 14px 0',
                }}
              >
                <p className="font-sans" style={{ fontSize: '14px', fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {d(
                    'Client réel, présenté sans son nom : nous ne publions pas les informations de nos clients. L’écran montré plus haut est une démo, avec des données fictives.',
                    'A real client, shown without its name: we do not publish our clients’ information. The screen shown above is a demo, with sample data.',
                    'Valódi ügyfél, név nélkül bemutatva: ügyfeleink adatait nem tesszük közzé. A fent látható képernyő demó, fiktív adatokkal.'
                  )}
                </p>
              </div>
            </FadeUp>
          ) : null}
        </div>
      </section>

      <Divider />

      {/* CTA */}
      <section style={{ padding: '64px 24px 96px' }}>
        <div className="mx-auto text-center" style={{ maxWidth: '620px' }}>
          <FadeUp>
            <h2
              className="font-serif"
              style={{ fontSize: 'clamp(24px, 3.4vw, 34px)', fontWeight: 300, color: 'var(--text)', lineHeight: 1.25, marginBottom: 12 }}
            >
              {d('Envie du même résultat chez vous ?', 'Want the same result at your place?', 'Szeretné ugyanezt az eredményt a cégénél?')}
            </h2>
            <p className="font-sans" style={{ fontSize: '15px', fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 26 }}>
              {d('On commence par un diagnostic, on regarde où partent vos heures avant de proposer quoi que ce soit.', 'We start with a diagnostic, and look at where your hours go before proposing anything at all.', 'Diagnosztikával kezdünk: megnézzük, hová mennek az órái, mielőtt bármit javasolnánk.')}
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={localizedHref(AUDIT_LINK, lang)} className="btn-primary">
                <span className="btn-primary-dot" />
                {d('Recevoir votre audit gratuit', 'Get your free audit', 'Kérje ingyenes auditját')} &rarr;
              </Link>
              <Link href={localizedHref('/case-studies', lang)} className="btn-ghost">
                {d('Voir les réalisations', 'See the case studies', 'Esettanulmányok megtekintése')}
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
      <MobileCta />
    </main>
  )
}
