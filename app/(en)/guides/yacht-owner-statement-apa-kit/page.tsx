import type { Metadata } from 'next'
import OwnerKitLanding from '@/components/guides/OwnerKitLanding'
import { SITE_URL } from '@/lib/constants'
import { OWNER_KIT as G } from '@/lib/guide-owner'

/* Lead magnet OWNER (guide of 06/01/2027): the page the LinkedIn post and the DMs link to. A static segment, so it
   wins over guides/[slug] (the SEO problem guides of lib/guides.ts). English only, like the other guides. */
export const metadata: Metadata = {
  title: G.metaTitle,
  description: G.description,
  alternates: { canonical: `${SITE_URL}${G.path}/` },
  openGraph: {
    title: G.title,
    description: G.description,
    url: `${SITE_URL}${G.path}/`,
    siteName: 'NateSystem',
    type: 'article',
    locale: 'en_GB',
    publishedTime: G.date,
    images: [{ url: G.ogImage, width: 1200, height: 630, alt: G.title }],
  },
}

export default function Page() {
  return <OwnerKitLanding />
}
