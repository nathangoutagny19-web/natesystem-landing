import type { Metadata } from 'next'
import { enMetadata } from '@/lib/en-metadata'

export const metadata: Metadata = enMetadata({
  path: '/book',
  title: 'Book a call · free | NateSystem',
  description:
    'A free consulting call: we work out together whether we should work together. You leave with a custom AI roadmap, even if we never work together.',
  image: { url: '/og/book-louis-2026-12-en.jpg', width: 2400, height: 1254, alt: "Let's talk: book a call with Nathan, founder of Nate System" },
})

export default function EnBookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
