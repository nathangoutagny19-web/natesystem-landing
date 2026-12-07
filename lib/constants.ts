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

// Calendly, le seul outil de prise de rendez-vous (depuis le 24/10/2026 ; Cal.com
// retiré du code le 07/12/2026). Le même lien que les messages de prospection ;
// le site y ajoute les UTM de la porte (lib/doors.ts). Après une réservation par
// le lien direct, Calendly renvoie vers /en/rdv-confirme, qui redirige en un saut
// vers /rdv-confirme/ en gardant le prénom.
export const CALENDLY_URL = 'https://calendly.com/nathan-natesystem/diagnostic'
