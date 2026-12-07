/**
 * Vérifie la migration du 07/12/2026 (anglais à la racine, français sous /fr/).
 *
 *   node scripts/check-redirects.mjs [base]      (défaut http://localhost:3207)
 *
 * Pour chaque ancienne adresse de scripts/redirects-2026-12-07.json :
 *  · « same » : l'adresse ne bouge pas (elle devient anglaise) et répond 200,
 *    et sa version française (« to ») répond 200 aussi ;
 *  · old === to : adresse inchangée, 200 ;
 *  · sinon : UNE seule redirection permanente, directement vers « to », qui
 *    répond 200. Testé avec ET sans barre finale : Google suit les deux, et
 *    une 308 « ajoute la barre » suivie d'une 301 serait une chaîne.
 */
import { readFileSync } from 'node:fs'

const base = (process.argv[2] || 'http://localhost:3207').replace(/\/$/, '')
const rows = JSON.parse(readFileSync(new URL('./redirects-2026-12-07.json', import.meta.url), 'utf8'))

const get = async (path) => {
  const res = await fetch(base + path, { redirect: 'manual' })
  const loc = res.headers.get('location')
  return { status: res.status, location: loc ? new URL(loc, base + path).pathname + new URL(loc, base + path).hash : null }
}

const failures = []
let checked = 0
for (const { old, to, same } of rows) {
  const forms = old === '/' ? ['/'] : [old, old.replace(/\/$/, '')]
  for (const form of forms) {
    checked++
    const a = await get(form)
    if (same || old === to) {
      if (form === old && a.status !== 200) failures.push(`${form} → ${a.status} (attendu 200)`)
      if (form !== old && !(a.status === 308 && a.location === old)) failures.push(`${form} → ${a.status} ${a.location} (attendu 308 vers ${old})`)
      continue
    }
    if (![301, 308].includes(a.status)) { failures.push(`${form} → ${a.status} (attendu une redirection vers ${to})`); continue }
    if (a.location !== to) failures.push(`${form} → ${a.status} ${a.location} (attendu ${to} en une fois)`)
  }
  const target = same ? to : to
  const t = await get(target)
  if (t.status !== 200) failures.push(`cible ${target} → ${t.status}${t.location ? ' ' + t.location : ''} (attendu 200)`)
}

console.log(`${rows.length} anciennes adresses, ${checked} requêtes : ${failures.length} problème(s)`)
for (const f of failures) console.log('  ✗ ' + f)
process.exit(failures.length ? 1 : 0)
