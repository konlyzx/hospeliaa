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
        <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-36 md:pb-20">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium ring-1 ring-white/20">
                Blog SEO local en Cali
              </span>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                Blog de apartamentos amoblados en Cali
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-white/90 max-w-2xl">
                Encuentra guías sobre dónde hospedarte en Cali, alquiler por días,
                apartamentos amoblados, zonas recomendadas y consejos para una
                estadía segura y cómoda.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/alojamientos"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl shadow-sm hover:bg-blue-50 transition-colors"
                >
                  Ver alojamientos
                </Link>
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center px-6 py-3 border border-white/60 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
                >
                  Contáctanos
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
            <div>
              <div className="mb-10">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Artículos destacados
                  </h2>
                  <Link
                    href="/alojamientos"
                    className="text-sm font-semibold text-blue-700 hover:text-blue-800"
                  >
                    Ver propiedades →
                  </Link>
                </div>
                <FeaturedGrid />
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Todos los artículos
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {sortedPosts.map((post) => (
                    <article
                      key={post.slug}
                      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-shadow"
                    >
                      <Link href={`/blog/${post.slug}`} className="block">
                        <div className="relative h-52 overflow-hidden">
                          <Image
                            src={post.cover}
                            alt={post.coverAlt || post.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          />
                        </div>
                      </Link>

                      <div className="p-5">
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                          <span>
                            {new Date(post.date).toLocaleDateString('es-CO', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                          <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-700">
                            {categoryLabels[post.category] || post.category}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 leading-snug line-clamp-2">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-blue-700 transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        <p className="mt-3 text-sm text-gray-700 line-clamp-3">
                          {post.excerpt}
                        </p>

                        {post.tags?.length ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}

                        <div className="mt-5">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center text-blue-700 font-semibold hover:text-blue-800"
                          >
                            Leer artículo →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <BlogSearch />

              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="px-5 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">Categorías</h2>
                </div>

                <ul className="p-3">
                  {categories.map((category) => {
                    const count = posts.filter((p) => p.category === category).length
                    return (
                      <li key={category}>
                        <Link
                          href={`/blog/categoria/${category}`}
                          className="flex items-center justify-between rounded-xl px-3 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                        >
                          <span className="font-medium">
                            {categoryLabels[category] || category}
                          </span>
                          <span className="text-xs rounded-full bg-gray-100 px-2.5 py-1">
                            {count}
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-5">
                <h2 className="text-lg font-bold text-gray-900 mb-3">
                  ¿Buscas apartamentos amoblados en Cali?
                </h2>
                <p className="text-sm text-gray-700 mb-4">
                  Revisa nuestras opciones por zonas, estadía y tipo de viaje.
                </p>
                <Link
                  href="/apartamentos-amoblados-en-cali"
                  className="inline-flex items-center text-blue-700 font-semibold hover:text-blue-800"
                >
                  Ver opciones →
                </Link>
              </div>
            </aside>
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