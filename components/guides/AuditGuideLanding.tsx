'use client'

import { useState } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import MobileCta from '@/components/layout/MobileCta'
import FadeUp from '@/components/ui/FadeUp'
import { CALENDLY_URL, SITE_URL } from '@/lib/constants'
import { AUDIT_GUIDE as G } from '@/lib/guide-audit'

/**
 * The page of the lead magnet AUDIT (14/12/2026): « We audited 500 yacht charter websites ».
 * The LinkedIn post sends people here (Achille Blanchart's model: comment, connection, DM with this link).
 * First name, last name, work email, website: the guide opens on the page, and Nathan sends the personal audit
 * of the website (same checks, the site next to the 500) himself.
 * Every figure comes from lib/guide-audit.ts, itself copied from the audit's stats.json: never typed here.
 */
export default function AuditGuideLanding() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [err, setErr] = useState('')
  const [site, setSite] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setState('sending')
    setErr('')
    try {
      const r = await fetch('/api/guide-audit/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prenom: f.get('prenom'), nom: f.get('nom'), email: f.get('email'), website: f.get('website'), fax: f.get('fax'),
        }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) {
        setErr(j.error === 'bad_website' ? 'That website address doesn’t look right. Try yourcompany.com.'
          : j.error === 'missing_fields' ? 'Your first name and a valid email, please.'
          : 'Something went wrong on our side. Write to nathan@natesystem.com and I’ll send it to you.')
        setState('error')
        return
      }
      setSite(j.site || String(f.get('website') || ''))
      setState('done')
    } catch {
      setErr('Something went wrong on our side. Write to nathan@natesystem.com and I’ll send it to you.')
      setState('error')
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Report',
    name: G.title,
    description: G.description,
    inLanguage: 'en',
    datePublished: G.date,
    url: `${SITE_URL}${G.path}/`,
    author: { '@type': 'Person', '@id': `${SITE_URL}/a-propos#nathan`, name: 'Nathan Goutagny' },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav tone="dark" />

      <section className="ag-hero v3-night ns-grad">
        <div className="ag-wrap ag-grid">
          <div className="ag-left">
            <p className="v3-label ag-kicker">Free guide · Yacht charter and management</p>
            <h1 className="font-serif ag-h1">We audited 500 <em>yacht charter websites.</em></h1>
            <p className="font-sans ag-lead">{G.lead}</p>
            <div className="ag-figs">
              {G.figures.map((x) => (
                <div key={x.v + x.t}>
                  <b className="font-serif">{x.v}</b>
                  <span className="font-sans">{x.t}</span>
                </div>
              ))}
            </div>
            <p className="font-sans ag-by">By Nathan Goutagny, founder of NateSystem · {G.dateLabel}</p>
          </div>

          <div className="ag-card">
            {state === 'done' ? (
              <div>
                <p className="v3-label ag-card-label">It’s yours</p>
                <h2 className="font-serif ag-card-h">Here is the guide.</h2>
                <a className="v3-pill ag-dl" href={G.pdf} target="_blank" rel="noopener">Open the guide (PDF, {G.pages} pages)</a>
                <p className="font-sans ag-card-p">
                  <b>Your site’s audit:</b> I’m running the same {G.checks} checks on {site || 'your website'}. You’ll get it by email,
                  from me: your results next to the 500, and what to fix first.
                </p>
                <p className="font-sans ag-card-small">Nathan</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <p className="v3-label ag-card-label">Free · {G.pages} pages · PDF</p>
                <h2 className="font-serif ag-card-h">Get the guide, and your own site next to the 500.</h2>
                <div className="ag-row">
                  <label className="font-sans">First name<input name="prenom" autoComplete="given-name" required /></label>
                  <label className="font-sans">Last name<input name="nom" autoComplete="family-name" /></label>
                </div>
                <label className="font-sans">Work email<input name="email" type="email" autoComplete="email" required /></label>
                <label className="font-sans">Your website<input name="website" inputMode="url" placeholder="yourcompany.com" required /></label>
                <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="ag-hp" />
                <button className="v3-pill ag-submit" type="submit" disabled={state === 'sending'}>
                  {state === 'sending' ? 'Sending…' : 'Get the guide and my site’s audit'}
                </button>
                {state === 'error' && <p className="font-sans ag-err" role="alert">{err}</p>}
                <p className="font-sans ag-card-small">
                  Your email is used to send you your site’s audit, by me. No newsletter, no list sold or shared.{' '}
                  <a href="/legal-notice/" className="ag-legal">Privacy</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="lx-section ag-inside">
        <div className="ag-wrap">
          <FadeUp>
            <p className="v3-label">Inside the guide</p>
            <h2 className="font-serif ag-h2">What we measured on 500 sites, and what we do about it.</h2>
          </FadeUp>
          <div className="ag-inside-grid">
            <ol className="ag-list">
              {G.inside.map((x) => (
                <li key={x} className="font-sans">{x}</li>
              ))}
            </ol>
            <div className="ag-pages">
              {G.previews.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.src} src={p.src} alt={p.alt} width={794} height={1123} loading="lazy" />
              ))}
            </div>
          </div>
          <FadeUp>
            <div className="ag-method">
              <p className="v3-label">How we did it</p>
              <p className="font-sans">{G.method}</p>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="lx-section ag-proof">
        <div className="ag-wrap">
          <p className="font-serif ag-proof-q">{G.proof}</p>
          <p className="font-sans ag-proof-p">
            Want me to walk you through your site? 20 minutes, free of charge.{' '}
            <a className="v3-link" href={CALENDLY_URL} target="_blank" rel="noopener">Book a time</a>
          </p>
        </div>
      </section>

      <Footer />
      <MobileCta />

      <style jsx>{`
        .ag-wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .ag-hero { padding-top: clamp(130px, 15vw, 170px); }
        .ag-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: clamp(32px, 5vw, 72px); align-items: start; }
        .ag-h1 { margin: 22px 0 0; font-weight: 300; color: #F6F7F7; font-size: clamp(38px, 4.8vw, 64px); line-height: 1.04; letter-spacing: -0.015em; }
        .ag-h1 em { font-style: normal; color: var(--accent); }
        .ag-lead { margin: 26px 0 0; font-size: clamp(16px, 1.45vw, 18px); font-weight: 300; line-height: 1.7; color: rgba(246,247,247,0.78); max-width: 560px; }
        .ag-figs { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr); gap: 18px; margin-top: 34px; border-top: 1px solid rgba(219,234,229,0.18); padding-top: 22px; }
        .ag-figs b { display: block; white-space: nowrap; font-size: clamp(28px, 2.7vw, 38px); font-weight: 300; color: #F6F7F7; line-height: 1; }
        .ag-figs span { display: block; margin-top: 10px; font-size: 13px; line-height: 1.45; color: rgba(246,247,247,0.66); }
        .ag-by { margin: 28px 0 0; font-size: 12px; letter-spacing: 1.6px; text-transform: uppercase; color: rgba(246,247,247,0.45); }
        .ag-card { background: #F6F7F7; color: #010101; padding: clamp(24px, 3vw, 34px); }
        .ag-card :global(.ag-card-label) { color: #3D616D; }
        .ag-card-h { margin: 12px 0 18px; font-size: clamp(22px, 2.2vw, 28px); font-weight: 300; line-height: 1.2; color: #010101; }
        .ag-card form { display: flex; flex-direction: column; gap: 12px; }
        .ag-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; }
        .ag-card label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: #162329; }
        .ag-card input { width: 100%; min-width: 0; box-sizing: border-box; font: 300 16px/1.3 var(--font-sans); padding: 12px 12px; border: 1px solid rgba(22,35,41,0.18); background: #fff; color: #010101; border-radius: 0; }
        .ag-card input:focus { outline: 2px solid #3D616D; outline-offset: 0; }
        .ag-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
        .ag-card :global(.ag-submit), .ag-card :global(.ag-dl) { justify-content: center; margin-top: 6px; border: 0; cursor: pointer; background: #010101; color: #F6F7F7; }
        .ag-card :global(.ag-submit[disabled]) { opacity: 0.6; cursor: wait; }
        .ag-err { margin: 4px 0 0; font-size: 13.5px; color: #162329; background: #DBEAE5; padding: 10px 12px; }
        .ag-card-p { margin: 18px 0 0; font-size: 15px; line-height: 1.65; color: #162329; }
        .ag-card-small { margin: 10px 0 0; font-size: 12px; line-height: 1.5; color: #51737D; }
        .ag-card :global(.ag-legal) { color: #3D616D; text-decoration: underline; }
        .ag-inside { padding-top: clamp(64px, 8vw, 110px); padding-bottom: clamp(40px, 5vw, 64px); }
        .ag-h2 { margin: 16px 0 0; font-size: clamp(28px, 3vw, 40px); font-weight: 300; line-height: 1.12; color: var(--text); max-width: 760px; }
        .ag-inside-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); margin-top: 36px; align-items: start; }
        .ag-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
        .ag-list li { position: relative; padding: 16px 0 16px 30px; border-bottom: 1px solid var(--border); font-size: 16.5px; line-height: 1.55; color: var(--text); }
        .ag-list li::before { content: '→'; position: absolute; left: 0; color: var(--accent); }
        .ag-pages { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .ag-pages img { width: 100%; height: auto; display: block; box-shadow: 0 18px 50px rgba(1,1,1,0.18); }
        .ag-method { margin-top: clamp(40px, 5vw, 64px); max-width: 760px; }
        .ag-method p.font-sans { margin: 12px 0 0; font-size: 15.5px; line-height: 1.75; color: var(--text-secondary); }
        .ag-proof { padding-top: clamp(40px, 5vw, 64px); padding-bottom: clamp(64px, 8vw, 110px); }
        .ag-proof .ag-wrap { border-top: 1px solid var(--border); padding-top: clamp(40px, 5vw, 64px); }
        .ag-proof-q { margin: 0; font-size: clamp(22px, 2.4vw, 30px); font-weight: 300; line-height: 1.35; color: var(--text); max-width: 860px; }
        .ag-proof-p { margin: 22px 0 0; font-size: 16px; color: var(--text-secondary); }
        @media (max-width: 900px) {
          .ag-grid, .ag-inside-grid { grid-template-columns: 1fr; }
          /* On a phone (most visitors come from the LinkedIn post), the form comes right under the title. */
          .ag-grid { display: flex; flex-direction: column; align-items: stretch; gap: 0; }
          .ag-left { display: contents; }
          .ag-kicker { order: 1; }
          .ag-h1 { order: 2; }
          .ag-card { order: 3; margin-top: 28px; }
          .ag-lead { order: 4; margin-top: 34px; }
          .ag-figs { order: 5; }
          .ag-by { order: 6; }
          .ag-figs { gap: 12px; }
        }
        @media (max-width: 520px) {
          .ag-row { grid-template-columns: 1fr; }
          .ag-figs { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  )
}
