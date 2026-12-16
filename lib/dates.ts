/**
 * Une date du contenu (AAAA-MM-JJ) écrite en toutes lettres, sans Intl : le
 * même texte côté serveur et côté navigateur, donc aucun écart d'hydratation.
 * Sert aux mentions « Mis à jour le » des pages piliers et des guides.
 */
const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  hu: ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'],
}

type DateLang = keyof typeof MONTHS

export function formatDay(iso: string, lang: DateLang): string {
  const [y, m, d] = iso.split('-').map(Number)
  /* Le hongrois écrit l'année d'abord : « 2026. december 13. » */
  if (lang === 'hu') return `${y}. ${MONTHS.hu[m - 1]} ${d}.`
  return `${d}${lang === 'fr' && d === 1 ? 'er' : ''} ${MONTHS[lang][m - 1]} ${y}`
}

/** « Mis à jour le 5 décembre 2026 » / « Updated 5 December 2026 » / « Frissítve: 2026. december 5. ». */
export function updatedLabel(iso: string, lang: DateLang): string {
  if (lang === 'hu') return `Frissítve: ${formatDay(iso, 'hu')}`
  return lang === 'fr' ? `Mis à jour le ${formatDay(iso, 'fr')}` : `Updated ${formatDay(iso, 'en')}`
}
