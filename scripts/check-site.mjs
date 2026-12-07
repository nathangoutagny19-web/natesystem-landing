/**
 * Parcourt le site comme Google après la migration du 07/12/2026.
 *
 *   node scripts/check-site.mjs [base]      (défaut http://localhost:3207)
 *
 * Part du sitemap et des trois accueils, suit chaque lien interne, et vérifie :
 *  · chaque lien interne (<a href>) répond 200 SANS redirection ;
 *  · aucune adresse en /en/ ;
 *  · la canonique de chaque page indexable est la page elle-même et répond 200 ;
 *  · chaque hreflang répond 200 et la page visée renvoie la politesse
 *    (hreflang réciproques, sinon Google les ignore) ;
 *  · chaque adresse natesystem.com du JSON-LD répond 200 ;
 *  · chaque adresse du sitemap répond 200 sans redirection.
 */
const base = (process.argv[2] || 'http://localhost:3207').replace(/\/$/, '')
const SITE = 'https://www.natesystem.com'
const local = (u) => (u.startsWith(SITE) ? base + u.slice(SITE.length) : u)
const strip = (u) => u.split('#')[0]

const status = new Map()
async function head(path) {
  if (status.has(path)) return status.get(path)
  const res = await fetch(base + path, { redirect: 'manual' })
  const out = { code: res.status, location: res.headers.get('location'), html: null }
  if (res.status === 200 && (res.headers.get('content-type') || '').includes('text/html')) out.html = await res.text()
  else await res.arrayBuffer().catch(() => {})
  status.set(path, out)
  return out
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))
  return m ? m[1].replace(/&amp;/g, '&') : null
}
const decodeJsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])

const problems = []
const flag = (page, msg) => problems.push(`${page} : ${msg}`)
const pages = new Map() // path -> { canonical, alternates, robots }

const sitemapXml = await (await fetch(base + '/sitemap.xml')).text()
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const queue = ['/', '/fr/', '/hu/', ...sitemapUrls.map((u) => new URL(u).pathname)]
const seen = new Set()
const links = new Map() // target path -> first page linking to it

while (queue.length) {
  const path = queue.shift()
  if (seen.has(path)) continue
  seen.add(path)
  const r = await head(path)
  if (r.code !== 200 || !r.html) continue
  const html = r.html
  const headHtml = html.split('</head>')[0]

  const canonTag = headHtml.match(/<link[^>]+rel="canonical"[^>]*>/)
  const robots = (headHtml.match(/<meta[^>]+name="robots"[^>]*>/) || [''])[0]
  const alternates = [...headHtml.matchAll(/<link[^>]+rel="alternate"[^>]+hreflang="[^"]+"[^>]*>/gi)].map((m) => ({
    lang: attr(m[0], 'hreflang'), href: attr(m[0], 'href'),
  }))
  pages.set(path, { canonical: canonTag ? attr(canonTag[0], 'href') : null, alternates, noindex: /noindex/.test(robots) })

  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    let href = m[1].replace(/&amp;/g, '&')
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/'
    if (!href.startsWith('/') || href.startsWith('//')) continue
    const target = strip(href)
    if (!target) continue
    if (/^\/en(\/|$)/.test(target)) flag(path, `lien en /en/ : ${href}`)
    const clean = target.split('?')[0]
    if (!links.has(clean)) links.set(clean, path)
    if (!seen.has(clean) && !/\.\w+$/.test(clean) && !clean.startsWith('/pour/') && !clean.startsWith('/vela')) queue.push(clean)
  }
  /* Les @id sont des identifiants, pas des adresses à visiter : gardés stables
     exprès (une seule Person pour Google), ils ne sont pas vérifiés. */
  const ldUrls = []
  const walk = (v, key) => {
    if (typeof v === 'string') { if (key !== '@id' && v.startsWith(SITE)) ldUrls.push(v) }
    else if (Array.isArray(v)) v.forEach((x) => walk(x, key))
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k)
  }
  for (const block of decodeJsonLd(html)) {
    try { walk(JSON.parse(block)) } catch { flag(path, 'JSON-LD illisible') }
  }
  for (const u of new Set(ldUrls)) {
    const p = strip(u.slice(SITE.length)) || '/'
    if (/^\/en(\/|$)/.test(p)) flag(path, `JSON-LD en /en/ : ${u}`)
    const t = await head(p)
    if (t.code !== 200) flag(path, `JSON-LD ${u} → ${t.code}${t.location ? ' ' + t.location : ''}`)
  }
}

/* Les liens internes : 200, sans redirection. */
for (const [target, from] of links) {
  const t = await head(target)
  if (t.code !== 200) flag(from, `lien ${target} → ${t.code}${t.location ? ' ' + t.location : ''}`)
}

/* Canonique et hreflang. */
for (const [path, p] of pages) {
  if (!p.noindex) {
    if (!p.canonical) flag(path, 'pas de canonique')
    else if (new URL(p.canonical).pathname !== path) flag(path, `canonique vers une autre page : ${p.canonical}`)
  }
  if (p.canonical) {
    const t = await head(new URL(p.canonical).pathname)
    if (t.code !== 200) flag(path, `canonique ${p.canonical} → ${t.code}`)
  }
  if (p.noindex) continue
  for (const a of p.alternates) {
    if (/\/en\//.test(a.href)) flag(path, `hreflang en /en/ : ${a.href}`)
    const target = new URL(a.href).pathname
    const t = await head(target)
    if (t.code !== 200) { flag(path, `hreflang ${a.lang} ${a.href} → ${t.code}${t.location ? ' ' + t.location : ''}`); continue }
    if (a.lang === 'x-default' || target === path) continue
    const back = pages.get(target)
    if (back && !back.alternates.some((b) => new URL(b.href).pathname === path))
      flag(path, `hreflang ${a.lang} vers ${target}, qui ne renvoie pas vers cette page`)
  }
}

/* Le sitemap. */
for (const u of sitemapUrls) {
  if (/\/en\//.test(u)) flag('sitemap', `adresse en /en/ : ${u}`)
  const t = await head(new URL(u).pathname)
  if (t.code !== 200) flag('sitemap', `${u} → ${t.code}${t.location ? ' ' + t.location : ''}`)
  else if (pages.get(new URL(u).pathname)?.noindex) flag('sitemap', `${u} est en noindex`)
}

console.log(`${pages.size} pages parcourues, ${links.size} liens internes, ${sitemapUrls.length} adresses au sitemap : ${problems.length} problème(s)`)
for (const p of [...new Set(problems)]) console.log('  ✗ ' + p)
process.exit(problems.length ? 1 : 0)
