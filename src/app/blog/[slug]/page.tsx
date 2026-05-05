// app/blog/[slug]/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Script from 'next/script'
import { redirect } from 'next/navigation'
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaArrowLeft,
  FaCalendar,
  FaTag,
} from 'react-icons/fa'
import { posts } from '@/content/blog/posts'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'

export const dynamic = 'force-static'

const baseUrl = 'https://hospelia.co'

const categoryLabels: Record<string, string> = {
  guia: 'Guías',
  zonas: 'Zonas',
  consejos: 'Consejos',
  inversion: 'Inversión',
  tendencias: 'Tendencias',
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return {
      title: 'Artículo no encontrado | Hospelia',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const canonical = `${baseUrl}/blog/${post.slug}`

  // Optimize title length for SEO (max 65 characters)
  const optimizeTitle = (postTitle: string) => {
    const fullTitle = `${postTitle} | Hospelia`;
    if (fullTitle.length <= 65) {
      return fullTitle;
    }
    
    // If title is too long, truncate the post title and add Hospelia
    const maxPostTitleLength = 65 - 10; // Leave room for " | Hospelia"
    if (postTitle.length > maxPostTitleLength) {
      return `${postTitle.substring(0, maxPostTitleLength - 3)}... | Hospelia`;
    }
    
    return fullTitle;
  };

  return {
    title: optimizeTitle(post.title),
    description: post.excerpt,
    keywords: post.tags || [
      'apartamentos amoblados en Cali',
      'alojamientos en Cali',
      'blog Hospelia',
    ],
    alternates: {
      canonical,
    },
    authors: [{ name: 'Hospelia' }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
      siteName: 'Hospelia',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.date,
      images: post.cover ? [{ url: post.cover, alt: post.coverAlt || post.title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.cover ? [post.cover] : [],
    },
  }
}

function getRelatedPosts(currentSlug: string, category: string, tags?: string[]) {
  const currentTags = new Set(tags || [])

  return posts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => {
      const sharedTags = (post.tags || []).filter((tag) => currentTags.has(tag)).length
      const sameCategory = post.category === category ? 2 : 0
      return {
        post,
        score: sharedTags + sameCategory,
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.post)
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = posts.find((item) => item.slug === slug)

  if (!post) redirect('/')

  const canonical = `${baseUrl}/blog/${post.slug}`
  const relatedPosts = getRelatedPosts(post.slug, post.category, post.tags)

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.cover ? [post.cover] : [],
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Organization',
      name: 'Hospelia',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Hospelia',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    articleSection: categoryLabels[post.category] || post.category,
    keywords: post.tags?.join(', '),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${baseUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: canonical,
      },
    ],
  }

  return (
    <div className="bg-white min-h-screen font-sans">
      <Header />

      <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <article className="max-w-4xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-sm text-gray-500 flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-blue-700">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-blue-700">
              Blog
            </Link>
            <span>/</span>
            <span className="text-gray-700 line-clamp-1">{post.title}</span>
          </nav>

          <Link
            href="/blog"
            className="inline-flex items-center text-blue-700 hover:text-blue-800 font-medium mb-8 transition-colors"
          >
            <FaArrowLeft className="mr-2" /> Volver al blog
          </Link>

          <header className="mb-10 text-center">
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6 text-sm text-gray-500">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-medium uppercase tracking-wide text-xs border border-blue-100">
                <FaTag className="mr-1.5 w-3 h-3" />
                {categoryLabels[post.category] || post.category}
              </span>

              <span className="flex items-center">
                <FaCalendar className="mr-1.5 w-3 h-3" />
                {new Date(post.date).toLocaleDateString('es-CO', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {post.excerpt}
            </p>

            {post.tags?.length ? (
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </header>

          <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl mb-12 ring-1 ring-gray-900/5">
            <Image
              src={post.cover}
              alt={post.coverAlt || post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>

          <div
            className="prose prose-lg prose-blue mx-auto max-w-none text-gray-800 leading-loose prose-headings:text-gray-900 prose-a:text-blue-700 hover:prose-a:text-blue-800 prose-img:rounded-xl prose-li:marker:text-blue-600"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              ¿Buscas apartamentos amoblados en Cali?
            </h2>
            <p className="text-gray-700 mb-4">
              Explora opciones por días, semanas o meses en zonas estratégicas de la ciudad.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/apartamentos-amoblados-en-cali"
                className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 transition-colors"
              >
                Ver apartamentos
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-xl border border-blue-200 px-5 py-3 font-semibold text-blue-700 hover:bg-white transition-colors"
              >
                Hablar con Hospelia
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">
              ¿Te gustó este artículo? Compártelo
            </h2>

            <div className="flex justify-center gap-4">
              <Link
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonical)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-[#1877F2] text-white rounded-full hover:bg-[#166fe5] hover:-translate-y-1 transition-all duration-300"
                aria-label="Compartir en Facebook"
              >
                <FaFacebook size={22} />
              </Link>

              <Link
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(canonical)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-[#1DA1F2] text-white rounded-full hover:bg-[#1a91da] hover:-translate-y-1 transition-all duration-300"
                aria-label="Compartir en X"
              >
                <FaTwitter size={22} />
              </Link>

              <Link
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-[#0A66C2] text-white rounded-full hover:bg-[#0958a8] hover:-translate-y-1 transition-all duration-300"
                aria-label="Compartir en LinkedIn"
              >
                <FaLinkedin size={22} />
              </Link>
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="max-w-6xl mx-auto mt-20 pt-10 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Artículos relacionados
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group block h-full"
                >
                  <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 h-full flex flex-col">
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={relatedPost.cover}
                        alt={relatedPost.coverAlt || relatedPost.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-blue-700">
                        {categoryLabels[relatedPost.category] || relatedPost.category}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="text-xs text-gray-500 mb-2">
                        {new Date(relatedPost.date).toLocaleDateString('es-CO', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>

                      <p className="text-gray-600 line-clamp-3 text-sm flex-1">
                        {relatedPost.excerpt}
                      </p>

                      <div className="mt-4 text-blue-700 font-semibold text-sm">
                        Leer artículo →
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Script
        id="blog-posting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />

      <Script
        id="blog-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Footer />
    </div>
  )
}