// Primary booking CTA target. Points to the inline Cal.com embed section on
// the home (#rendez-vous) to remove every step before the calendar, lowest
// friction while we have few clients. The /book form is kept in the codebase
// (qualification step) for when volume justifies re-enabling it; flip this back
// to '/book' to restore the form-first flow everywhere at once.
export const CAL_LINK = '/#rendez-vous'

// LE bouton du site depuis le 9 novembre 2026 : « Recevoir votre audit gratuit »,
// jamais « Réserver un appel » (Nathan). Il mène à l'agenda Calendly de
// l'accueil (#rendez-vous), pas au formulaire /audit-gratuit (Nathan, même jour :
// « le free audit doit rediriger au Calendly sur la section home »).
// Menu, barre mobile, pied de page, hero, fins de page : tout pointe ici.
export const AUDIT_LINK = '/#rendez-vous'
export const SITE_URL = 'https://www.natesystem.com'

/** Les profils publics de Nathan (donnés par lui le 29/11/2026). Ce sont des
 *  comptes personnels : ils vont sur la Person du fondateur (sameAs), pas sur
 *  l'Organization, que Google traite comme une autre entité. */
export const FOUNDER_PROFILES = [
  'https://www.linkedin.com/in/nathan-goutagny/',
  'https://www.youtube.com/@nathan.goutagny',
  'https://www.instagram.com/nathangoutagny/',
]
export const API_URL = 'https://natesystem-backend.vercel.app'

// Calendly, appel diagnostic de 30 min (depuis le 24/10/2026). Après réservation,
// Calendly redirige vers /en/rdv-confirme avec le prénom.
export const CALENDLY_URL = 'https://calendly.com/nathan-natesystem/diagnostic'

// Cal.com (ancien embed, plus utilisé depuis le 24/10/2026), gardé pour l'historique
// Cal.com booking, appel de consulting offert (event 45 min)
export const CAL_HANDLE = 'goutagny-nathan-myv1qd/45min'
export const CAL_NAMESPACE = '45min'
// Lien direct (nouvel onglet) : la page Calendly depuis le 24/10/2026.
export const CAL_DIRECT_URL = CALENDLY_URL
