import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { API_URL } from '@/lib/constants'
import { OWNER_KIT } from '@/lib/guide-owner'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * /api/guide-owner · the form of /guides/yacht-owner-statement-apa-kit (lead magnet OWNER, guide of 06/01/2027).
 *
 * First name, last name, work email, company, and optionally the yachts' names and the accounts currency. Same two
 * destinations as /api/guide-audit, in parallel: a mail to Nathan with the command that builds one file per yacht
 * (10-lead-magnets/build/apa_kit.py --custom), so he checks and sends them himself, and the CRM through the
 * backend's capture-lead-magnet route, server to server.
 *
 * Nothing is sent to the visitor from here: the guide and both spreadsheets open on the page.
 */

const NOTIFY_TO = 'nathan@natesystem.com'
const NOTIFY_FROM = 'NateSystem <hello@natesystem.com>'
const MAGNET_ID = 'guide-owner-apa-kit'
const MAGNET_NAME = 'Kit · The owner statement & APA kit'
const MAX_YACHTS = 12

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

/** A name that goes inside "…" in a shell command Nathan pastes: no quote, dollar, backtick or backslash survives. */
const shellSafe = (s: string) => s.replace(/["$`\\]/g, '').replace(/\s+/g, ' ').trim()

/** One yacht per line (commas accepted too), deduplicated, at most MAX_YACHTS. */
function yachtsOf(v: unknown): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of String(v ?? '').split(/[\n,;]+/)) {
    const y = shellSafe(raw).slice(0, 60)
    if (y && !seen.has(y.toLowerCase())) {
      seen.add(y.toLowerCase())
      out.push(y)
    }
    if (out.length >= MAX_YACHTS) break
  }
  return out
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  // A field people never see: a bot that fills every input gets a success and nothing is recorded.
  if (clip(body.fax, 200)) return NextResponse.json({ success: true, yachts: 0 })

  const prenom = clip(body.prenom, 60)
  const nom = clip(body.nom, 80)
  const email = clip(body.email, 200).toLowerCase()
  const company = shellSafe(clip(body.company, 120))
  const yachts = yachtsOf(body.yachts)
  const cur = clip(body.currency, 8).toUpperCase()
  const currency = (OWNER_KIT.currencies as readonly string[]).includes(cur) ? cur : 'EUR'

  if (!prenom || !company || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'missing_fields' }, { status: 400 })
  }

  const who = `${prenom}${nom ? ` ${nom}` : ''}`
  const run = yachts.length
    ? `~/.venvs/leadmagnet/bin/python 10-lead-magnets/build/apa_kit.py --custom --company "${company}" --currency ${currency} ` +
      yachts.map((y) => `--yacht "${y}"`).join(' ')
    : ''
  const todo = yachts.length
    ? `Kit par yacht (depuis 6:10prospection) :\n${run}\nPuis vérifier chaque fichier avec 10-lead-magnets/build/calc.py et les envoyer à ${email}.`
    : `Pas de yacht donné : le kit s'est ouvert sur la page. Rien à envoyer, sauf si la personne écrit.`

  const [mail, crm] = await Promise.allSettled([
    getResend().emails.send({
      from: NOTIFY_FROM,
      to: NOTIFY_TO,
      replyTo: email,
      subject: `Kit OWNER · ${who} · ${company}${yachts.length ? ` · ${yachts.length} yacht${yachts.length > 1 ? 's' : ''}` : ''}`,
      text: `${who} (${company}) a pris le kit OWNER.\nEmail : ${email}\nDevise : ${currency}\nYachts : ${yachts.join(', ') || 'aucun'}\n\n${todo}`,
      html: `<!DOCTYPE html><html><body style="margin:0;padding:32px 16px;background:#f5f4f0;font-family:-apple-system,sans-serif;">
<table cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td align="center">
<table cellpadding="0" cellspacing="0" border="0" width="560" style="max-width:560px;background:#fff;border-radius:12px;border:1px solid rgba(0,0,0,.08);overflow:hidden;">
<tr><td style="padding:24px 28px;background:#010101;">
  <p style="margin:0;font-size:11px;letter-spacing:2px;color:#8DA9AD;text-transform:uppercase;">Kit OWNER &middot; ${esc(OWNER_KIT.path)}</p>
  <h1 style="margin:8px 0 0;font-size:22px;color:#fff;font-weight:600;">${esc(who)} &middot; ${esc(company)}</h1>
  <p style="margin:6px 0 0;font-size:13px;color:#aaa;"><a href="mailto:${esc(email)}" style="color:#8DA9AD;text-decoration:none;">${esc(email)}</a> &middot; ${esc(currency)}</p>
</td></tr>
<tr><td style="padding:20px 28px;font-size:13px;color:#444;line-height:1.6;">
  <b>Yachts :</b> ${yachts.length ? yachts.map(esc).join(', ') : 'aucun'}<br><br>
  ${yachts.length
    ? `Kit par yacht, depuis 6:10prospection :<br><code style="background:#eef4f2;padding:3px 6px;border-radius:4px;">${esc(run)}</code><br><br>
  Puis vérifier chaque fichier avec 10-lead-magnets/build/calc.py et les envoyer &agrave; <a href="mailto:${esc(email)}" style="color:#3D616D;">${esc(email)}</a>.`
    : `Pas de yacht donné : le kit s'est ouvert sur la page. Rien &agrave; envoyer, sauf si la personne &eacute;crit.`}
</td></tr></table></td></tr></table></body></html>`,
    }),
    fetch(`${API_URL}/api/leads/capture-lead-magnet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prenom,
        email,
        source: 'guide-owner',
        lead_magnet_id: MAGNET_ID,
        lead_magnet_name: MAGNET_NAME,
        metadata: { lang: 'en', last_name: nom, company, currency, yachts: yachts.join(' | ') },
      }),
    }).then((r) => {
      if (!r.ok) throw new Error(`CRM ${r.status}`)
      return r.json()
    }),
  ])

  if (mail.status === 'rejected') console.error('[guide-owner] mail failed', mail.reason)
  if (crm.status === 'rejected') console.error('[guide-owner] CRM failed', crm.reason)

  /* The kit opens as soon as one of the two destinations has the request: refusing it because OUR mail failed
     would make the visitor pay for our outage. Both down: the visitor is told, so they can write instead. */
  if (mail.status === 'rejected' && crm.status === 'rejected') {
    return NextResponse.json({ error: 'send_failed' }, { status: 502 })
  }

  return NextResponse.json({ success: true, yachts: yachts.length, recorded: crm.status === 'fulfilled', notified: mail.status === 'fulfilled' })
}
