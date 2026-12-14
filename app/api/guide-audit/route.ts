import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { API_URL } from '@/lib/constants'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * /api/guide-audit · the form of /guides/yacht-charter-website-audit (lead magnet AUDIT, 14/12/2026).
 *
 * First name, last name, work email and the visitor's website. Two destinations in parallel, as /api/bibliotheque:
 * a mail to Nathan with the website, so the personal audit can be run (10-lead-magnets/build/personal.py) and sent
 * by him, and the CRM through the backend's capture-lead-magnet route, server to server (no browser origin, no
 * preflight: see the note in /api/bibliotheque).
 *
 * Nothing is sent to the visitor from here: the guide opens on the page, the personal audit is sent by Nathan.
 */

const NOTIFY_TO = 'nathan@natesystem.com'
const NOTIFY_FROM = 'NateSystem <hello@natesystem.com>'
const MAGNET_ID = 'guide-audit-yacht-500'
const MAGNET_NAME = 'Guide · We audited 500 yacht charter websites'

let resendClient: Resend | null = null
const getResend = (): Resend => {
  if (resendClient) return resendClient
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('RESEND_API_KEY not set')
  resendClient = new Resend(key)
  return resendClient
}

const esc = (s: unknown) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const clip = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n\t]/g, ' ').trim().slice(0, max)

/** « example.com », « www.example.com/fr » or a full address: the host the audit will read, or '' if it is not one. */
function siteOf(v: string): string {
  const raw = v.trim()
  if (!raw) return ''
  try {
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
    const host = u.hostname.toLowerCase().replace(/^www\./, '')
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) ? host : ''
  } catch {
    return ''
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  // A field people never see: a bot that fills every input gets a success and nothing is recorded.
  if (clip(body.fax, 200)) return NextResponse.json({ success: true })

  const prenom = clip(body.prenom, 60)
  const nom = clip(body.nom, 80)
  const email = clip(body.email, 200).toLowerCase()
  const site = siteOf(clip(body.website, 300))

  if (!prenom || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'missing_fields' }, { status: 400 })
  }
  if (!site) {
    return NextResponse.json({ error: 'bad_website' }, { status: 400 })
  }

  const who = `${prenom}${nom ? ` ${nom}` : ''}`
  const run = `python3 10-lead-magnets/build/personal.py ${site}`

  const [mail, crm] = await Promise.allSettled([
    getResend().emails.send({
      from: NOTIFY_FROM,
      to: NOTIFY_TO,
      replyTo: email,
      subject: `Guide AUDIT · ${who} · ${site}`,
      text: `${who} a demandé le guide AUDIT et l'audit de son site.\nSite : ${site}\nEmail : ${email}\n\nAudit perso (depuis 6:10prospection) : ${run}\nPuis relire le PDF et l'envoyer à ${email}.`,
      html: `<!DOCTYPE html><html><body style="margin:0;padding:32px 16px;background:#f5f4f0;font-family:-apple-system,sans-serif;">
<table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td align="center">
<table cellpadding="0" cellspacing="0" border="0" width="560" style="max-width:560px;background:#fff;border-radius:12px;border:1px solid rgba(0,0,0,.08);overflow:hidden;">
<tr><td style="padding:24px 28px;background:#010101;">
  <p style="margin:0;font-size:11px;letter-spacing:2px;color:#8DA9AD;text-transform:uppercase;">Guide AUDIT &middot; /guides/yacht-charter-website-audit</p>
  <h1 style="margin:8px 0 0;font-size:22px;color:#fff;font-weight:600;">${esc(who)}</h1>
  <p style="margin:6px 0 0;font-size:13px;color:#aaa;"><a href="mailto:${esc(email)}" style="color:#8DA9AD;text-decoration:none;">${esc(email)}</a> &middot; ${esc(site)}</p>
</td></tr>
<tr><td style="padding:20px 28px;font-size:13px;color:#444;line-height:1.6;">
  Audit perso &agrave; lancer depuis 6:10prospection :<br><code style="background:#eef4f2;padding:3px 6px;border-radius:4px;">${esc(run)}</code><br><br>
  Puis relire le PDF et l'envoyer &agrave; <a href="mailto:${esc(email)}" style="color:#3D616D;">${esc(email)}</a>.
</td></tr></table></td></tr></table></body></html>`,
    }),
    fetch(`${API_URL}/api/leads/capture-lead-magnet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prenom,
        email,
        source: 'guide-audit',
        lead_magnet_id: MAGNET_ID,
        lead_magnet_name: MAGNET_NAME,
        metadata: { lang: 'en', last_name: nom, website: site },
      }),
    }).then((r) => {
      if (!r.ok) throw new Error(`CRM ${r.status}`)
      return r.json()
    }),
  ])

  if (mail.status === 'rejected') console.error('[guide-audit] mail failed', mail.reason)
  if (crm.status === 'rejected') console.error('[guide-audit] CRM failed', crm.reason)

  /* The guide opens as soon as one of the two destinations has the request: refusing it because OUR mail failed
     would make the visitor pay for our outage. Both down: the visitor is told, so they can write instead. */
  if (mail.status === 'rejected' && crm.status === 'rejected') {
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }

  return NextResponse.json({ success: true, site, recorded: crm.status === 'fulfilled', notified: mail.status === 'fulfilled' })
}
