import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { publishedPosts as blogPosts } from '@/lib/blog'
import { isPruned, PRUNED_ROBOTS } from '@/lib/seo-pruned'
import BlogPostClient from './BlogPostClient'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

/* TITRES GOOGLE DES ARTICLES INDEXÉS (19/11/2026) : 60 caractères au plus,
   sinon Google coupe au milieu de la phrase. Le titre de l'article (H1)
   reste le titre long de lib/blog.ts. */
const SEO_TITLES: Record<string, string> = {
  'combien-coute-logiciel-sur-mesure-2026': 'Combien coûte un logiciel sur-mesure en 2026 ? | NateSystem',
  'combien-de-temps-developper-logiciel-metier': 'Combien de temps pour développer un logiciel métier ?',
  'logiciel-sur-mesure-par-ou-commencer-audit': 'Logiciel sur-mesure : par où commencer ? | NateSystem',
  'construire-base-donnees-centralisee-pme-guide': 'Base de données centralisée pour PME : le guide pas à pas',
  'base-de-donnees-vs-excel-pourquoi-migrer': 'Base de données ou Excel : pourquoi migrer maintenant',
  'cout-reel-outils-non-connectes-pme': 'Le coût réel des outils non connectés dans votre PME',
  'comment-choisir-prestataire-logiciel-ia': 'Comment choisir son prestataire logiciel et IA en 2026',
  'erp-vs-logiciel-sur-mesure': 'ERP ou logiciel sur-mesure : lequel choisir ? | NateSystem',
  'logiciel-interne-developper-ou-externaliser': 'Logiciel interne : développer, acheter ou externaliser ?',
  'alternative-saas-sur-mesure-remplacer-logiciel': 'Alternative au SaaS : quand le sur-mesure devient rentable',
  'logiciel-gestion-hotel-independant-pms': 'Hôtel indépendant : PMS standard ou logiciel sur-mesure ?',
}

/** Le titre de l'onglet et de Google : celui de la table, sinon le titre de l'article, avec la marque s'il reste la place. */
function seoTitle(slug: string, title: string): string {
  if (SEO_TITLES[slug]) return SEO_TITLES[slug]
  const branded = `${title} | NateSystem`
  return branded.length <= 60 ? branded : title
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}

  return {
    /* Article hors niche retiré de Google le 19/11/2026 (lib/seo-pruned.ts). */
    ...(isPruned(`/blog/${post.slug}`) ? { robots: PRUNED_ROBOTS } : {}),
    title: seoTitle(post.slug, post.title),
    description: post.description,
    authors: [{ name: post.author }],
    /* Chaque article est sa propre adresse officielle (19/11/2026). Sans
       cette ligne, il héritait de la canonique de /blog et demandait à
       Google d'indexer la liste à sa place. */
    alternates: { canonical: `https://www.natesystem.com/fr/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.natesystem.com/fr/blog/${post.slug}/`,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: post.ogImage ? [{ url: post.ogImage }] : [{ url: '/og-image-2026-11.png' }],
      siteName: 'NateSystem',
      locale: 'fr_FR',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

// Ranked "best-of" lists, declared so we can emit an ItemList schema node.
// "Meilleurs X" listicles are the single most-cited content format in ChatGPT
// (~43.8% of citations), an explicit ItemList tells AI engines exactly what
// the ranking is, verbatim from the article body (NOT invented).
const RANKED_LISTS: Record<string, string[]> = {
  '10-meilleurs-outils-ia-automatisation-operations-2026': [
    'Make (ex-Integromat)',
    'Zapier',
    'n8n',
    'Claude (Anthropic)',
    'ChatGPT Enterprise',
    'Notion AI',
    'HubSpot Operations Hub',
    'Airtable + Automations',
    'Slack + Workflows IA',
    'NateSystem (infrastructure IA sur-mesure)',
  ],
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const url = `https://www.natesystem.com/fr/blog/${post.slug}/`
  // Approximate word count from the HTML body (strip tags), a density signal
  // AI engines and Google both read.
  const wordCount = post.content.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length

  // Article + breadcrumb (+ optional ItemList) structured data (JSON-LD).
  // Server-rendered, invisible to users, drives article rich results and AI
  // answer-engine citations.
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      author: { '@type': 'Person', '@id': 'https://www.natesystem.com/a-propos#nathan', name: post.author, url: 'https://www.natesystem.com/fr/a-propos/' },
      publisher: { '@id': 'https://www.natesystem.com/#organization' },
      mainEntityOfPage: url,
      articleSection: post.category,
      keywords: post.tags.join(', '),
      wordCount,
      inLanguage: 'fr-FR',
      image: post.ogImage ? [post.ogImage] : ['https://www.natesystem.com/og-image-2026-11.png'],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://www.natesystem.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.natesystem.com/fr/blog/' },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]

  const ranked = RANKED_LISTS[post.slug]
  if (ranked) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#itemlist`,
      name: post.title,
      numberOfItems: ranked.length,
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      itemListElement: ranked.map((name, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
      })),
    })
  }

  const jsonLd = { '@context': 'https://schema.org', '@graph': graph }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogPostClient post={post} />
    </>
  )
}
