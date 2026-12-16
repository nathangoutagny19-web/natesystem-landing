import PolitiqueAntiSpam from '@/app/fr/politique-anti-spam/page'

/**
 * `/hu/politique-anti-spam` : la version hongroise de la politique (une langue
 * par adresse depuis le 16/12/2026). Seul le texte et le lien de retour
 * changent, pour
 * ne pas éjecter le visiteur hors de l'arbre hongrois. Les métadonnées
 * hongroises vivent dans le layout de cette route.
 */
export default function EnPolitiqueAntiSpam() {
  return <PolitiqueAntiSpam lang="hu" />
}
