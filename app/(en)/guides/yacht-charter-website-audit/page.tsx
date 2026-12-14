import type { Metadata } from 'next'
import AuditGuideLanding from '@/components/guides/AuditGuideLanding'
import { SITE_URL } from '@/lib/constants'
import { AUDIT_GUIDE as G } from '@/lib/guide-audit'

/* Lead magnet AUDIT (14/12/2026): the page the LinkedIn post and the DMs link to. A static segment, so it wins over
   guides/[slug] (the SEO problem guides of lib/guides.ts). English only, like the other guides. */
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
  return <AuditGuideLanding />
}
