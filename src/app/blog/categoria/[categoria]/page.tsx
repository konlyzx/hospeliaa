// app/blog/categoria/[categoria]/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { notFound } from 'next/navigation'
import { posts, categories } from '@/content/blog/posts'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

export const dynamic = 'force-static'

const baseUrl = 'https://hospelia.co'

const categoryLabels: Record<string, string> = {
  guia: 'Guías sobre alojamientos en Cali',
  zonas: 'Zonas para hospedarte en Cali',
  consejos: 'Consejos para alquilar apartamentos amoblados',
  inversion: 'Inversión en apartamentos amoblados',
  tendencias: 'Tendencias de hospedaje y alquiler temporal',
}

const categoryDescriptions: Record<string, string> = {
  guia: 'Encuentra guías prácticas sobre apartamentos amoblados, alquiler temporal y hospedaje en Cali.',
  zonas: 'Descubre las mejores zonas para hospedarte en Cali según tu tipo de viaje y presupuesto.',
  consejos: 'Aprende cómo reservar apartamentos por días en Cali de forma segura y práctica.',
  inversion: 'Explora artículos sobre inversión, renta corta y apartamentos amoblados en Colombia.',
  tendencias: 'Conoce las tendencias del mercado de hospedaje, turismo y alquiler temporal.',
}

export async function generateStaticParams() {
  return categories.map((categoria) => ({ categoria }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>
}): Promise<Metadata> {
  const { categoria } = await params

  if (!categories.includes(categoria)) {
    return {
      title: 'Categoría no encontrada | Hospelia',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const title = `${categoryLabels[categoria] || categoria} | Blog Hospelia`
  const description =
    categoryDescriptions[categoria] ||
    'Artículos del blog de Hospelia organizados por categoría.'
  const canonical = `${baseUrl}/blog/categoria/${categoria}`

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Hospelia',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ categoria: string }>
}) {
  const { categoria } = await params

  if (!categories.includes(categoria)) notFound()

  const list = posts
    .filter((post) => post.category === categoria)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const canonical = `${baseUrl}/blog/categoria/${categoria}`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: categoryLabels[categoria] || categoria,
    description: categoryDescriptions[categoria],
    url: canonical,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: list.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${baseUrl}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }

  return (
    <div className="bg-white min-h-screen">
      <Header />

      <main className="pt-28 pb-16">
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-white/75 mb-5">
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>{' '}
              /{' '}
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>{' '}
              / <span className="text-white">{categoryLabels[categoria] || categoria}</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-3xl">
              {categoryLabels[categoria] || categoria}
            </h1>

            <p className="mt-4 text-lg text-white/85 max-w-2xl">
              {categoryDescriptions[categoria]}
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {list.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-10 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Aún no hay artículos en esta categoría
              </h2>
              <p className="text-gray-700 mb-5">
                Revisa el resto del blog o explora nuestros alojamientos en Cali.
              </p>
              <div className="flex justify-center gap-3 flex-col sm:flex-row">
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 transition-colors"
                >
                  Volver al blog
                </Link>
                <Link
                  href="/alojamientos"
                  className="inline-flex items-center justify-center rounded-xl border border-blue-200 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                >
                  Ver alojamientos
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {list.map((post) => (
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
                    <div className="text-xs text-gray-500 mb-3">
                      {new Date(post.date).toLocaleDateString('es-CO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 line-clamp-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-blue-700 transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm text-gray-700 line-clamp-3">{post.excerpt}</p>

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
          )}
        </section>
      </main>

      <Script
        id="category-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Footer />
    </div>
  )
}