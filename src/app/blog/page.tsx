// app/blog/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { posts, categories } from '@/content/blog/posts'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import BlogSearch from './search/BlogSearch'
import FeaturedGrid from './components/FeaturedGrid'
import BlogHero from './components/BlogHero'

export const dynamic = 'force-static'

const baseUrl = 'https://hospelia.co'

const categoryLabels: Record<string, string> = {
  guia: 'Guías',
  zonas: 'Zonas',
  consejos: 'Consejos',
  inversion: 'Inversión',
  tendencias: 'Tendencias',
}

export const metadata: Metadata = {
  title: 'Blog de apartamentos amoblados en Cali | Hospelia',
  description:
    'Guías, consejos y recomendaciones sobre apartamentos amoblados en Cali, alquiler por días, zonas seguras y alojamientos temporales.',
  keywords: [
    'apartamentos amoblados en Cali',
    'apartamentos por días en Cali',
    'alojamientos en Cali',
    'dónde hospedarse en Cali',
    'alquiler temporal en Cali',
    'blog Hospelia',
  ],
  alternates: {
    canonical: `${baseUrl}/blog`,
  },
  openGraph: {
    title: 'Blog de apartamentos amoblados en Cali | Hospelia',
    description:
      'Guías, consejos y recomendaciones sobre apartamentos amoblados en Cali, alquiler por días, zonas seguras y alojamientos temporales.',
    url: `${baseUrl}/blog`,
    siteName: 'Hospelia',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog de apartamentos amoblados en Cali | Hospelia',
    description:
      'Guías, consejos y recomendaciones sobre apartamentos amoblados en Cali, alquiler por días, zonas seguras y alojamientos temporales.',
  },
}

export default function BlogPage() {
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  const itemList = sortedPosts.map((post, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `${baseUrl}/blog/${post.slug}`,
    name: post.title,
  }))

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Blog de apartamentos amoblados en Cali',
    description:
      'Guías, consejos y artículos sobre apartamentos amoblados en Cali, zonas recomendadas y alquiler temporal.',
    url: `${baseUrl}/blog`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: itemList,
    },
  }

  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main>
        <BlogHero />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Category tabs + Search */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div className="w-full sm:w-auto">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block sm:hidden">
                Filtrar por categoría
              </span>
              <div className="overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
                <div className="flex gap-1.5 p-1.5 bg-gray-100 rounded-2xl w-fit">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold bg-white text-gray-900 shadow-sm whitespace-nowrap"
                  >
                    Todo
                    <span className="inline-flex items-center justify-center rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                      {posts.length}
                    </span>
                  </Link>
                  {categories.map((category) => {
                    const count = posts.filter((p) => p.category === category).length
                    return (
                      <Link
                        key={category}
                        href={`/blog/categoria/${category}`}
                        className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-white/60 transition-all whitespace-nowrap"
                      >
                        {categoryLabels[category] || category}
                        <span className="inline-flex items-center justify-center rounded-full bg-gray-200/70 px-1.5 py-0.5 text-[10px] font-bold text-gray-500">
                          {count}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="w-full sm:w-auto">
              <BlogSearch />
            </div>
          </div>

          {/* Featured article */}
          {sortedPosts.length > 0 && (
            <article className="mb-16 group">
              <Link href={`/blog/${sortedPosts[0].slug}`} className="block">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
                  <div className="relative h-72 lg:h-[420px] overflow-hidden">
                    <Image
                      src={sortedPosts[0].cover}
                      alt={sortedPosts[0].coverAlt || sortedPosts[0].title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg tracking-wide uppercase">
                        Destacado
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center p-8 lg:p-12">
                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                      <span className="inline-flex rounded-lg bg-blue-50 px-3 py-1 font-bold text-blue-700 text-xs uppercase tracking-wider">
                        {categoryLabels[sortedPosts[0].category] || sortedPosts[0].category}
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-400">
                        {new Date(sortedPosts[0].date).toLocaleDateString('es-CO', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors">
                      {sortedPosts[0].title}
                    </h2>
                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 line-clamp-3">
                      {sortedPosts[0].excerpt}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center text-blue-600 font-bold text-sm group-hover:gap-2 transition-all">
                        Leer artículo
                        <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                    {sortedPosts[0].tags?.length ? (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {sortedPosts[0].tags.slice(0, 4).map((tag) => (
                          <span key={tag} className="rounded-lg bg-gray-50 px-3 py-1 text-xs text-gray-500 font-medium border border-gray-100">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </Link>
            </article>
          )}

          {/* Article grid */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-extrabold text-gray-900">
                Más artículos
              </h2>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Ver propiedades
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sortedPosts.slice(1).map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col sm:flex-row gap-4 sm:gap-5"
                >
                  <Link href={`/blog/${post.slug}`} className="block relative w-full h-48 sm:w-48 sm:h-48 flex-shrink-0 rounded-2xl overflow-hidden">
                    <Image
                      src={post.cover}
                      alt={post.coverAlt || post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 192px"
                    />
                  </Link>

                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                      <span className="text-blue-600 font-semibold uppercase tracking-wide">
                        {categoryLabels[post.category] || post.category}
                      </span>
                      <span className="text-gray-300">|</span>
                      <span>
                        {new Date(post.date).toLocaleDateString('es-CO', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 self-start bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm hover:bg-blue-700 transition-colors sm:bg-blue-50 sm:text-blue-700 sm:border sm:border-blue-200 sm:shadow-none sm:hover:bg-blue-100"
                    >
                      Leer más
                      <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Script
        id="blog-collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Footer />
    </div>
  )
}