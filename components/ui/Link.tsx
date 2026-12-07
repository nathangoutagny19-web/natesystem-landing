import NextLink from 'next/link'
import { forwardRef, type ComponentProps } from 'react'

/**
 * next/link, avec la barre finale (migration du 07/12/2026).
 *
 * Le site tourne en trailingSlash, et next.config.mjs coupe la redirection
 * « ajoute la barre » de Next (skipTrailingSlashRedirect) pour la reposer
 * APRÈS les anciennes adresses : sinon /a-propos faisait deux sauts. Effet de
 * bord : next/link n'ajoute plus la barre aux liens, et chaque lien interne
 * passerait par une 308. Ce composant la remet. Tout le site l'importe à la
 * place de next/link ; scripts/check-site.mjs vérifie qu'aucun lien ne redirige.
 */
export function withSlash(href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  const cut = href.search(/[?#]/)
  const path = cut === -1 ? href : href.slice(0, cut)
  const rest = cut === -1 ? '' : href.slice(cut)
  if (path.endsWith('/') || /\.[^/]+$/.test(path)) return href
  return `${path}/${rest}`
}

type Props = ComponentProps<typeof NextLink>

const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, ...props }, ref) {
  return <NextLink ref={ref} href={typeof href === 'string' ? withSlash(href) : href} {...props} />
})

export default Link
