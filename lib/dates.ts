/**
 * Une date du contenu (AAAA-MM-JJ) écrite en toutes lettres, sans Intl : le
 * même texte côté serveur et côté navigateur, donc aucun écart d'hydratation.
 * Sert aux mentions « Mis à jour le » des pages piliers et des guides.
 */
const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

export function formatDay(iso: string, lang: 'fr' | 'en'): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}${lang === 'fr' && d === 1 ? 'er' : ''} ${MONTHS[lang][m - 1]} ${y}`
}

/** « Mis à jour le 5 décembre 2026 » / « Updated 5 December 2026 ». */
export function updatedLabel(iso: string, lang: 'fr' | 'en'): string {
  return lang === 'fr' ? `Mis à jour le ${formatDay(iso, 'fr')}` : `Updated ${formatDay(iso, 'en')}`
}
