// app/blog/destino/[destino]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import PostCard from '@/app/components/blog/PostCard'
import { getAllBlogPosts, type WordPressBlogPost } from '@/services/wordpress'

export const revalidate = 3600

const baseUrl = 'https://hospelia.co'

const destinoNames: Record<string, string> = {
  'centro-historico': 'Centro Histórico',
  'san-antonio': 'San Antonio',
  granada: 'Granada',
  'el-peñon': 'El Peñón',
  'zona-rosa': 'Zona Rosa',
  'ciudad-jardin': 'Ciudad Jardín',
  'valle-del-lili': 'Valle del Lilí',
  unicentro: 'Unicentro',
  chipichape: 'Chipichape',
  'la-flora': 'La Flora',
}

const destinoDescriptions: Record<string, string> = {
  'centro-historico':
    'El corazón histórico de Cali, ideal para viajeros interesados en cultura, arquitectura y ubicación central.',
  'san-antonio':
    'Barrio tradicional y bohemio de Cali, conocido por su ambiente cultural, turismo y gastronomía.',
  granada:
    'Zona gastronómica y urbana muy buscada por viajeros que quieren comodidad, restaurantes y buena conectividad.',
  'el-peñon':
    'Sector estratégico del oeste de Cali con acceso a gastronomía, servicios y zonas tradicionales.',
  'zona-rosa':
    'Área activa para entretenimiento, restaurantes y vida nocturna en Cali.',
  'ciudad-jardin':
    'Zona residencial del sur de Cali, ideal para familias, ejecutivos y estancias largas cerca de universidades y comercio.',
  'valle-del-lili':
    'Sector moderno del sur de Cali, muy buscado por cercanía a clínicas, empresas, comercio y servicios.',
  unicentro:
    'Zona con alto flujo comercial y muy buena conexión para estadías temporales en Cali.',
  chipichape:
    'Sector del norte de Cali con centros comerciales, restaurantes y acceso estratégico.',
  'la-flora':
    'Barrio tradicional del norte con ambiente familiar, parques y buena conectividad.',
}

const destinoKeywords: Record<string, string[]> = {
  'centro-historico': ['centro historico', 'centro de cali'],
  'san-antonio': ['san antonio'],
  granada: ['granada'],
  'el-peñon': ['el peñon', 'peñon'],
  'zona-rosa': ['zona rosa', 'avenida 6', 'sexta'],
  'ciudad-jardin': ['ciudad jardin'],
  'valle-del-lili': ['valle del lili', 'lili'],
  unicentro: ['unicentro'],
  chipichape: ['chipichape'],
  'la-flora': ['la flora', 'flora'],
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

async function getDestinationPosts(destino: string): Promise<WordPressBlogPost[]> {
  const result = await getAllBlogPosts(1, 100)
  const keywords = destinoKeywords[destino] || []

  return result.posts.filter((post: WordPressBlogPost) => {
    const title = normalizeText(post.title.rendered || '')
    const content = normalizeText(post.content.rendered || '')
    return keywords.some((keyword) => {
      const normalizedKeyword = normalizeText(keyword)
      return title.includes(normalizedKeyword) || content.includes(normalizedKeyword)
    })
  })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ destino: string }>
}): Promise<Metadata> {
  const { destino } = await params
  const destinoName = destinoNames[destino]

  if (!destinoName) {
    return {
      title: 'Destino no encontrado | Hospelia',
      robots: { index: false, follow: false },
    }
  }

  const destinationPosts = await getDestinationPosts(destino)
  const canonical = `${baseUrl}/blog/destino/${destino}`

  return {
    title: `${destinoName}: blog y recomendaciones de alojamiento | Hospelia`,
    description:
      destinoDescriptions[destino] ||
      `Descubre recomendaciones y artículos sobre ${destinoName} en Cali.`,
    alternates: {
      canonical,
    },
    robots: {
      index: destinationPosts.length > 0,
      follow: true,
    },
    openGraph: {
      title: `${destinoName}: blog y recomendaciones de alojamiento | Hospelia`,
      description:
        destinoDescriptions[destino] ||
        `Descubre recomendaciones y artículos sobre ${destinoName} en Cali.`,
      url: canonical,
      siteName: 'Hospelia',
      type: 'website',
    },
  }
}

export default async function DestinoPage({
  params,
}: {
  params: Promise<{ destino: string }>
}) {
  const { destino } = await params
  const destinoName = destinoNames[destino]
  const destinoDescription = destinoDescriptions[destino]

  if (!destinoName) notFound()

  const destinationPosts = await getDestinationPosts(destino)

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-28 pb-16">
        <section className="bg-gradient-to-r from-purple-700 to-fuchsia-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-white/80 mb-5">
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>{' '}
              /{' '}
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>{' '}
              / <span className="text-white">{destinoName}</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-extrabold">{destinoName}</h1>

            <p className="mt-4 text-lg text-white/85 max-w-3xl">{destinoDescription}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/20">
                {destinationPosts.length} artículos relacionados
              </span>
              <Link
                href="/propiedades"
                className="rounded-full bg-white text-purple-700 px-5 py-2 text-sm font-semibold hover:bg-purple-50 transition-colors"
              >
                Ver propiedades
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {destinationPosts.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-10 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Aún no hay suficiente contenido sobre {destinoName}
              </h2>
              <p className="text-gray-700 mb-5">
                Estamos preparando artículos específicos para esta zona de Cali.
              </p>
              <div className="flex justify-center gap-3 flex-col sm:flex-row">
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800 transition-colors"
                >
                  Volver al blog
                </Link>
                <Link
                  href="/propiedades"
                  className="inline-flex items-center justify-center rounded-xl border border-purple-200 px-5 py-3 font-semibold text-purple-700 hover:bg-purple-50 transition-colors"
                >
                  Ver propiedades
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-10 rounded-2xl border border-purple-100 bg-purple-50 p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Artículos sobre {destinoName}
                </h2>
                <p className="text-gray-700">
                  Aquí encontrarás contenido relacionado con hospedaje, apartamentos amoblados y recomendaciones de esta zona de Cali.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {destinationPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>

              <div className="mt-16 rounded-2xl bg-gray-50 border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Otros destinos populares en Cali
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(destinoNames)
                    .filter(([key]) => key !== destino)
                    .slice(0, 4)
                    .map(([key, name]) => (
                      <Link
                        key={key}
                        href={`/blog/destino/${key}`}
                        className="rounded-xl border border-gray-200 bg-white p-4 text-center hover:bg-purple-50 hover:border-purple-300 transition-colors"
                      >
                        <span className="text-sm font-semibold text-gray-900">{name}</span>
                      </Link>
                    ))}
                </div>
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}