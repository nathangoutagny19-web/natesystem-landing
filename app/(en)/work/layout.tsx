import type { Metadata } from 'next'
import { enMetadata } from '@/lib/en-metadata'

export const metadata: Metadata = enMetadata({
  path: '/case-studies',
  title: 'Case studies: NateSystem client work',
  description:
    'Real results, measured and documented. How our clients replaced their scattered tools with custom software with AI built in.',
  image: { url: '/og/work-louis-2026-12-en.jpg', width: 2400, height: 1254, alt: "Our work: client projects built by Nate System" },
})

export default function EnCaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
