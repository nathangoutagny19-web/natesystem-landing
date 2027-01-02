// LE bouton du site depuis le 9 novembre 2026 : « Recevoir votre audit gratuit »,
// jamais « Réserver un appel » (Nathan). Il mène à l'agenda Calendly de
// l'accueil (#rendez-vous), pas au formulaire /audit-gratuit (Nathan, même jour :
// « le free audit doit rediriger au Calendly sur la section home »).
// Menu, barre mobile, pied de page, hero, fins de page : tout pointe ici.
export const AUDIT_LINK = '/#rendez-vous'
export const SITE_URL = 'https://www.natesystem.com'

/** La société qui édite le site et facture depuis janvier 2027 : inscrite au
 *  registre CRPS du Monténégro le 20/11/2026. Elle remplace l'entreprise
 *  individuelle française dans les mentions légales (02/01/2027). */
export const COMPANY = {
  legalName: 'NateSystem D.O.O.',
  regNo: '5-0139927/001',
  pib: '04454537',
  seat: 'Slovačka 19, 81000 Podgorica',
}

/** Les profils publics de Nathan (donnés par lui le 29/11/2026). Ce sont des
 *  comptes personnels : ils vont sur la Person du fondateur (sameAs), pas sur
 *  l'Organization, que Google traite comme une autre entité. */
export const FOUNDER_PROFILES = [
  'https://www.linkedin.com/in/nathan-goutagny/',
  'https://www.youtube.com/@nathan.goutagny',
  'https://www.instagram.com/nathangoutagny/',
]

/** La fiche Google Business Profile de NateSystem (lien donné par Nathan le
 *  19/12/2026, résolu en identifiants stables : cid Maps et kgmid). Va sur
 *  l'Organization (sameAs, hasMap) pour que Google relie le site à la fiche. */
export const GOOGLE_BUSINESS_MAPS = 'https://www.google.com/maps?cid=2089950864399262341'
export const GOOGLE_BUSINESS_PROFILES = [
  GOOGLE_BUSINESS_MAPS,
  'https://www.google.com/search?kgmid=/g/11nq2vz8g5',
]
/** Le même numéro que la fiche Google et le bouton WhatsApp. */
export const PHONE = '+33 6 52 97 58 83'
export const API_URL = 'https://natesystem-backend.vercel.app'

// Calendly, le seul outil de prise de rendez-vous (depuis le 24/10/2026 ; Cal.com
// retiré du code le 07/12/2026). Le même lien que les messages de prospection ;
// le site y ajoute les UTM de la porte (lib/doors.ts). Après une réservation par
// le lien direct, Calendly renvoie vers /en/rdv-confirme, qui redirige en un saut
// vers /rdv-confirme/ en gardant le prénom.
export const CALENDLY_URL = 'https://calendly.com/nathan-natesystem/diagnostic'
