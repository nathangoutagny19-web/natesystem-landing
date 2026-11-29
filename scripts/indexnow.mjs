// IndexNow : prévient Bing (donc ChatGPT), Yandex, Seznam et Naver qu'une page
// a été créée ou modifiée, au lieu d'attendre leur prochain passage (29/11/2026).
//
// Usage, APRÈS un déploiement en ligne (la clé doit être servie) :
//   npm run indexnow                      → toutes les adresses du sitemap
//   npm run indexnow -- /en/adriatic/ /    → seulement ces chemins
//
// La clé est publique par conception : le fichier public/c82cce64f26b3d2236b8dea8fb71fbd6.txt prouve
// que natesystem.com autorise ces notifications.
const HOST = 'www.natesystem.com'
const KEY = 'c82cce64f26b3d2236b8dea8fb71fbd6'
const SITE = `https://${HOST}`

const args = process.argv.slice(2)
let urls
if (args.length) {
  urls = args.map((p) => (p.startsWith('http') ? p : SITE + p))
} else {
  const sm = await (await fetch(`${SITE}/sitemap.xml`)).text()
  urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}

const keyCheck = await fetch(`${SITE}/${KEY}.txt`)
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error('La clé IndexNow n\'est pas encore en ligne : déployer d\'abord.')
  process.exit(1)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
})
console.log(`IndexNow : ${urls.length} adresse(s) envoyée(s), réponse ${res.status}`, res.status === 200 || res.status === 202 ? '(acceptée)' : await res.text())
