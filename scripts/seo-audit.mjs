// Audit SEO strict de toutes les pages du sitemap (29/11/2026, rangé dans le dépôt le 01/12/2026).
//
// Usage :
//   npm run seo:audit                         → le site en ligne
//   npm run seo:audit -- http://localhost:3207 → un build local (next start)
//
// Vérifie, page par page : statut 200, canonique = la page elle-même, og:url,
// pas de noindex dans le sitemap, <html lang> selon l'arbre (/en, /hu, /me),
// titre ≤ 60, description 70-160, un seul H1, données structurées présentes,
// styles des composants dans le HTML (registre styled-jsx), hreflang
// auto-référencé et réciproque. Sortie : « aucun problème », ou la liste.
const PROD = 'https://www.natesystem.com'
const BASE = process.argv[2] || PROD
const norm = (u) => { u = u.replace(PROD, '').replace(BASE, ''); u = u.split('#')[0]; if (!u.endsWith('/')) u += '/'; return u }
const sm = await (await fetch(BASE + '/sitemap.xml')).text()
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const pages = {}
const attr = (tag, a) => (tag.match(new RegExp(a + '="([^"]*)"')) || [])[1]
const pool = async (items, n, fn) => { const q = [...items]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()) })) }

async function get(path) {
  const r = await fetch(BASE + path, { redirect: 'manual' })
  const h = r.status === 200 ? await r.text() : ''
  const links = [...h.matchAll(/<link\b[^>]*>/g)].map((m) => m[0])
  const metas = [...h.matchAll(/<meta\b[^>]*>/g)].map((m) => m[0])
  const canon = links.find((l) => /rel="canonical"/.test(l))
  const alts = links.filter((l) => /rel="alternate"/.test(l) && /hrefLang=/i.test(l)).map((l) => ({ lang: attr(l, 'hrefLang') || attr(l, 'hreflang'), href: norm(attr(l, 'href')) }))
  const meta = (k) => { const m = metas.find((x) => x.includes(`property="${k}"`) || x.includes(`name="${k}"`)); return m ? attr(m, 'content') : '' }
  return {
    status: r.status,
    title: ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&').replace(/&#x27;/g, "'"),
    desc: meta('description'),
    canon: canon ? norm(attr(canon, 'href')) : '',
    alts,
    ogUrl: meta('og:url') ? norm(meta('og:url')) : '',
    robots: meta('robots'),
    lang: (h.match(/<html lang="([^"]*)"/) || [])[1] || '',
    h1: (h.match(/<h1\b/g) || []).length,
    ld: (h.match(/application\/ld\+json/g) || []).length,
    styles: (h.match(/<style/g) || []).length,
  }
}

await pool(urls.map(norm), 8, async (p) => { pages[p] = await get(p) })
const out = {}
const add = (k, v) => (out[k] ||= []).push(v)
for (const [p, d] of Object.entries(pages).sort()) {
  if (d.status !== 200) { add('statut ≠ 200', `${p} ${d.status}`); continue }
  if (d.canon !== p) add('canonique ≠ page', `${p} -> ${d.canon || '(aucune)'}`)
  if (d.ogUrl && d.ogUrl !== p) add('og:url ≠ page', `${p} -> ${d.ogUrl}`)
  if (/noindex/.test(d.robots)) add('noindex dans le sitemap', p)
  /* Depuis le 07/12/2026 : l'anglais à la racine, le français sous /fr/. */
  const want = p.startsWith('/fr/') ? 'fr' : p.startsWith('/hu/') ? 'hu' : p.startsWith('/me/') ? 'sr' : 'en'
  if (!d.lang.startsWith(want)) add('html lang', `${p} (${d.lang})`)
  if (d.title.length > 60) add('titre > 60', `${p} (${d.title.length})`)
  if (d.desc.length > 160 || d.desc.length < 70) add('description hors 70-160', `${p} (${d.desc.length})`)
  if (d.h1 !== 1) add('H1 ≠ 1', `${p} (${d.h1})`)
  if (!d.ld) add('pas de données structurées', p)
  if (!d.styles) add('styles absents du HTML (registre styled-jsx ?)', p)
  if (d.alts.length) {
    if (!d.alts.some((a) => a.href === p)) add('hreflang sans auto-référence', p)
    for (const a of d.alts) {
      if (a.href === p) continue
      if (!pages[a.href]) { const t = await get(a.href); pages[a.href] = t; if (t.status !== 200) { add('hreflang vers page cassée', `${p} -> ${a.href} (${t.status})`); continue } }
      if (pages[a.href].status === 200 && !pages[a.href].alts.some((b) => b.href === p)) add('hreflang non réciproque', `${p} [${a.lang}] -> ${a.href}`)
    }
  }
}
console.log('pages', urls.length)
for (const [k, v] of Object.entries(out)) { console.log(`\n## ${k} : ${v.length}`); v.slice(0, 30).forEach((x) => console.log('  ' + x)) }
if (!Object.keys(out).length) console.log('aucun problème')
