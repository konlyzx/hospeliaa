// app/blog/archivo/[year]/[month]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import PostCard from '@/app/components/blog/PostCard'
import { getAllBlogPosts, type WordPressBlogPost } from '@/services/wordpress'

export const revalidate = 3600

const baseUrl = 'https://hospelia.co'

const monthNames: Record<string, string> = {
  enero: 'Enero',
  febrero: 'Febrero',
  marzo: 'Marzo',
  abril: 'Abril',
  mayo: 'Mayo',
  junio: 'Junio',
  julio: 'Julio',
  agosto: 'Agosto',
  septiembre: 'Septiembre',
  octubre: 'Octubre',
  noviembre: 'Noviembre',
  diciembre: 'Diciembre',
}

async function getArchivePosts(year: string, month: string): Promise<WordPressBlogPost[]> {
  const result = await getAllBlogPosts(1, 100)
  const monthNumber = Object.keys(monthNames).indexOf(month)

  if (monthNumber === -1) return []

  return result.posts.filter((post: WordPressBlogPost) => {
    const date = new Date(post.date)
    return date.getFullYear().toString() === year && date.getMonth() === monthNumber
  })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; month: string }>
}): Promise<Metadata> {
  const { year, month } = await params
  const monthName = monthNames[month]

  if (!monthName) {
    return {
      title: 'Archivo no encontrado | Hospelia',
      robots: { index: false, follow: false },
    }
  }

  const archivePosts = await getArchivePosts(year, month)
  const canonical = `${baseUrl}/blog/archivo/${year}/${month}`

  return {
    title: `Archivo del blog: ${monthName} ${year} | Hospelia`,
    description: `Artículos publicados en ${monthName} de ${year} en el blog de Hospelia sobre alojamientos y apartamentos amoblados en Cali.`,
    alternates: {
      canonical,
    },
    robots: {
      index: archivePosts.length > 0,
      follow: true,
    },
    openGraph: {
      title: `Archivo del blog: ${monthName} ${year} | Hospelia`,
      description: `Artículos publicados en ${monthName} de ${year} en el blog de Hospelia.`,
      url: canonical,
      siteName: 'Hospelia',
      type: 'website',
    },
  }
}

export default async function ArchivoPage({
  params,
}: {
  params: Promise<{ year: string; month: string }>
}) {
  const { year, month } = await params
  const monthName = monthNames[month]

  if (!monthName) notFound()

  const archivePosts = await getArchivePosts(year, month)

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-28 pb-16">
        <section className="bg-gradient-to-r from-green-700 to-emerald-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <nav aria-label="Breadcrumb" className="text-sm text-white/80 mb-5">
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>{' '}
              /{' '}
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>{' '}
              / <span className="text-white">Archivo</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-extrabold">
              Archivo de {monthName} {year}
            </h1>

            <p className="mt-4 text-lg text-white/85 max-w-2xl">
              Todos los artículos publicados en {monthName} de {year}.
            </p>

            <div className="mt-8 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/20">
              {archivePosts.length} {archivePosts.length === 1 ? 'artículo' : 'artículos'}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {archivePosts.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-10 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                No hay artículos en {monthName} {year}
              </h2>
              <p className="text-gray-700 mb-5">
                No se publicaron artículos en este período.
              </p>
              <div className="flex justify-center gap-3 flex-col sm:flex-row">
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 transition-colors"
                >
                  Volver al blog
                </Link>
                <Link
                  href="/propiedades"
                  className="inline-flex items-center justify-center rounded-xl border border-green-200 px-5 py-3 font-semibold text-green-700 hover:bg-green-50 transition-colors"
                >
                  Ver propiedades
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {archivePosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}