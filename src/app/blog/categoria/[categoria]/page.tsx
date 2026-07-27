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
  guia: 'Encuentra guías prácticas sobre apartamentos amoblados, alquiler temporal y hospedaje en Cali. Aprende paso a paso cómo elegir el alojamiento perfecto, qué documentos necesitas, y cómo navegar el mercado inmobiliario local con confianza.',
  zonas: 'Descubre las mejores zonas para hospedarte en Cali según tu tipo de viaje y presupuesto. Desde el exclusivo norte hasta el vibrante sur, te mostramos cada barrio, sus ventajas, precios y qué esperar de cada ubicación.',
  consejos: 'Aprende cómo reservar apartamentos por días en Cali de forma segura y práctica. Consejos expertos de locales para evitar estafas, negociar precios, y encontrar el equilibrio perfecto entre calidad y costo.',
  inversion: 'Explora artículos sobre inversión, renta corta y apartamentos amoblados en Colombia. Analiza retornos, riesgos, y oportunidades en el mercado caleno con datos actualizados y proyecciones del sector.',
  tendencias: 'Conoce las tendencias del mercado de hospedaje, turismo y alquiler temporal. Descubre qué está moviendo el mercado inmobiliario en Cali, nuevas tecnologías, y preferencias de los viajeros modernos.',
}

const categoryContent: Record<string, { title: string; content: string[] }> = {
  guia: {
    title: 'Guías Completas para tu Estancia en Cali',
    content: [
      'Nuestras guías están diseñadas por expertos locales que conocen cada rincón de Cali. Te proporcionamos información detallada sobre procesos de alquiler, requisitos legales, y mejores prácticas para una estancia exitosa.',
      'Aprende sobre los diferentes tipos de contratos de arrendamiento, tus derechos como inquilino, y cómo proteger tu inversión. Cada guía incluye checklists prácticos, plantillas de documentos, y contactos de confianza.',
      'Desde la llegada hasta la partida, te acompañamos con instrucciones paso a paso: cómo registrar servicios públicos, dónde hacer compras, transporte local, y cómo integrarte a la vida caleña de forma natural y segura.',
    ]
  },
  zonas: {
    title: 'Explora las Zonas Más Populares de Cali',
    content: [
      'Cali es una ciudad diversa con cada zona ofreciendo experiencias únicas. El norte te da acceso a centros comerciales, restaurantes de alta gama, y una vida nocturna exclusiva. El sur, por otro lado, te conecta con universidades, zonas culturales, y precios más accesibles.',
      'Descubre barrios como San Antonio con su arquitectura colonial y ambiente bohemio, o Granada con sus boutiques y cafés de moda. Cada zona tiene su personalidad: desde lo tradicional en el centro hasta lo moderno en el norte.',
      'Te proporcionamos información detallada sobre seguridad en cada área, acceso a transporte público, cercanía a puntos de interés, y perfiles de quienes viven allí. Así podrás elegir la zona que mejor se adapte a tu estilo de vida y presupuesto.'
    ]
  },
  consejos: {
    title: 'Consejos Prácticos de Expertos Locales',
    content: [
      'Nuestros consejos provienen de años de experiencia ayudando a personas como tú a encontrar el alojamiento perfecto en Cali. Aprende a negociar como un local, identificar señales de alerta, y tomar decisiones informadas.',
      'Descubre trucos para ahorrar dinero sin sacrificar calidad: cuándo es mejor alquiler a largo plazo, cómo aprovechar descuentos por estancia larga, y qué amenities realmente valen la inversión.',
      'Te enseñamos a construir una buena relación con propietarios, resolver conflictos de manera efectiva, y proteger tus derechos como inquilino. Incluimos plantillas de comunicación y estrategias de negociación probadas.'
    ]
  },
  inversion: {
    title: 'Inversión Inteligente en el Mercado Caleño',
    content: [
      'El mercado de apartamentos amoblados en Cali está en plena expansión. Analizamos oportunidades de inversión con datos reales sobre ocupación, rentabilidad, y valorización por zona. Descubre qué barrios están creciendo y cuáles ofrecen mejores retornos.',
      'Explora diferentes modelos de inversión: alquiler tradicional, renta por días, y gestión de propiedades. Comparamos pros y contras de cada opción, requerimientos legales, y aspectos fiscales que debes considerar.',
      'Te conectamos con expertos legales, administradores de propiedades, y otros inversionistas exitosos. Aprende sobre financiamiento, seguros, y cómo construir un portafolio inmobiliario diversificado en Cali.'
    ]
  },
  tendencias: {
    title: 'Tendencias que Están Transformando el Mercado',
    content: [
      'El mercado de alojamientos en Cali está evolucionando rápidamente. Desde la creciente demanda de espacios para trabajo remoto hasta la preferencia por edificios con amenities premium, te mantenemos al día con lo último del sector.',
      'Descubre cómo la tecnología está cambiando la experiencia de alquiler: tours virtuales, contratos digitales, pagos automatizados, y sistemas de gestión inteligente. Estas innovaciones hacen el proceso más eficiente y transparente.',
      'Analizamos cambios en el comportamiento de los viajeros: mayor demanda de estadías largas, preferencia por zonas residenciales sobre hoteles, y la importancia del wifi rápido y espacios de trabajo. Entiende estas tendencias para tomar mejores decisiones.'
    ]
  }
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

      <main className="pt-20 pb-16">
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Back button */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg px-3 py-1.5 text-white mb-4 transition-colors backdrop-blur-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al blog
            </Link>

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
          {/* Category Content Section */}
          <div className="mb-12">
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">
                {categoryContent[categoria]?.title || `Todo sobre ${categoryLabels[categoria] || categoria}`}
              </h2>
              <div className="space-y-4 text-blue-800">
                {categoryContent[categoria]?.content.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed">
                    {paragraph}
                  </p>
                )) || (
                  <p>
                    Explora nuestros artículos especializados en {categoryLabels[categoria] || categoria}. 
                    Cada artículo está diseñado para proporcionarte información práctica y actualizada 
                    que te ayudará a tomar decisiones informadas sobre tu estancia en Cali.
                  </p>
                )}
              </div>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">📚 Artículos Expertos</h3>
                  <p className="text-sm text-blue-700">
                    Contenido creado por profesionales con años de experiencia en el mercado local.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">🔄 Información Actualizada</h3>
                  <p className="text-sm text-blue-700">
                    Datos y tendencias del mercado actualizadas regularmente para tu beneficio.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">🎯 Consejos Prácticos</h3>
                  <p className="text-sm text-blue-700">
                    Recomendaciones aplicables que puedes usar inmediatamente en tu búsqueda.
                  </p>
                </div>
              </div>
            </div>
          </div>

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
            <>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Artículos en esta categoría
                </h2>
                <p className="text-gray-700">
                  Explora nuestros artículos especializados en {categoryLabels[categoria] || categoria}. 
                  Cada pieza está diseñada para proporcionarte información valiosa y práctica.
                </p>
              </div>
              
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
            </>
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