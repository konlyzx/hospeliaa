import { posts, categories, type BlogPost } from '@/content/blog/posts'
import Footer from '@/app/components/Footer'
import { BASE_URL, serializeJsonLd } from '@/lib/seo'
import type { BlogCardData } from './components/BlogArticleCard'
import BlogSearch from './search/BlogSearch'

const labels: Record<string, string> = {
  guia: 'Guías', zonas: 'Zonas', consejos: 'Consejos', inversion: 'Inversión', tendencias: 'Tendencias',
}

function plainText(value: string) {
  return value.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
}

function toCard(post: BlogPost): BlogCardData {
  const categoryLabel = labels[post.category] ?? post.category
  const highlights = [...new Set(Array.from(post.content.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi), ([, title]) => plainText(title).replace(/^\d+\s+/, '')).filter((title) => title.length >= 12 && title.length <= 100 && !title.includes('&')))].slice(0, 3)
  return {
    slug: post.slug,
    title: post.title,
    category: post.category,
    categoryLabel,
    date: post.date,
    dateLabel: new Intl.DateTimeFormat('es-CO', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(post.date)),
    excerpt: post.excerpt,
    cover: post.cover,
    coverAlt: post.coverAlt,
    readMinutes: Math.max(1, Math.ceil(plainText(post.content).split(/\s+/).length / 220)),
    terms: [post.title, post.excerpt, categoryLabel, ...(post.tags ?? []), ...highlights].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es'),
  }
}

export default function BlogIndex({ initialCategory = '' }: { initialCategory?: string }) {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  const indexed = initialCategory ? sorted.filter((post) => post.category === initialCategory) : sorted
  const canonical = BASE_URL + (initialCategory ? '/blog/categoria/' + initialCategory : '/blog')
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: initialCategory ? (labels[initialCategory] ?? initialCategory) + ' | Blog Hospelia' : 'Blog de apartamentos amoblados en Cali',
    url: canonical,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: indexed.map((post, index) => ({
        '@type': 'ListItem', position: index + 1, name: post.title, url: BASE_URL + '/blog/' + post.slug,
      })),
    },
  }
  return (
    <div className="min-h-screen bg-white">
      <main>
        <BlogSearch
          articles={sorted.map(toCard)}
          categories={categories.map((slug) => ({ slug, label: labels[slug] ?? slug }))}
          initialCategory={initialCategory}
        />
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <Footer />
    </div>
  )
}
