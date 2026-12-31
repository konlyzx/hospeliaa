import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Clock3 } from 'lucide-react'
import { posts, type BlogPost } from '@/content/blog/posts'
import Footer from '@/app/components/Footer'
import { absoluteSiteUrl, BASE_URL, getBlogPostingJsonLd, serializeJsonLd } from '@/lib/seo'
import styles from './Article.module.css'

export const dynamic = 'force-static'

const categoryLabels: Record<string, string> = {
  guia: 'Guías',
  zonas: 'Zonas',
  consejos: 'Consejos',
  inversion: 'Inversión',
  tendencias: 'Tendencias',
}

const shortDate = new Intl.DateTimeFormat('es-CO', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
const fullDate = new Intl.DateTimeFormat('es-CO', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

function postPath(post: BlogPost) { return '/blog/' + post.slug }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((item) => item.slug === slug)
  if (!post) return { title: 'Artículo no encontrado', robots: { index: false, follow: false } }

  const canonical = absoluteSiteUrl(postPath(post))
  const image = post.cover ? absoluteSiteUrl(post.cover) : absoluteSiteUrl('/social-card')
  return {
    title: post.seoTitle ?? post.title,
    description: post.excerpt,
    alternates: { canonical },
    authors: [{ name: 'Hospelia', url: BASE_URL }],
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      siteName: 'Hospelia',
      locale: 'es_CO',
      url: canonical,
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      tags: post.tags,
      section: categoryLabels[post.category],
      images: [{ url: image, alt: post.coverAlt || post.title }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images: [image] },
  }
}

function textFromHtml(value: string) {
  const entities: Record<string, string> = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ', aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', ntilde: 'ñ', uuml: 'ü', iquest: '¿', iexcl: '¡' }
  return value.replace(/<[^>]*>/g, ' ').replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (entity, name: string) => {
    if (name[0] === '#') {
      const point = name[1]?.toLowerCase() === 'x' ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1))
      return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : entity
    }
    return entities[name] ?? (entities[name.toLowerCase()]?.toUpperCase() || entity)
  }).replace(/\s+/g, ' ').trim()
}

function structureArticle(source: string) {
  // Editorial HTML is committed in the repository. Older articles use h3/h4
  // as their top levels; promote them so all articles follow the page h1.
  const toc: { id: string; label: string }[] = []
  const used = new Set(Array.from(source.matchAll(/\bid=(?:"([^"]+)"|'([^']+)')/gi), (match) => match[1] || match[2]))
  const hasH2 = /<h2\b/i.test(source)
  const html = source.replace(/<h([234])\b([^>]*)>([\s\S]*?)<\/h\1>/gi, (_whole, oldLevel, attrs, body) => {
    const level = hasH2 ? Number(oldLevel) : Number(oldLevel) - 1
    if (level !== 2) return '<h' + level + attrs + '>' + body + '</h' + level + '>'
    const label = textFromHtml(body.replace(/^\s*<span\b[^>]*>\s*\d+\s*<\/span>\s*/i, ''))
    let id = attrs.match(/\bid=(?:"([^"]+)"|'([^']+)')/i)?.slice(1).find(Boolean)
    if (!id) {
      const base = label.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64).replace(/-$/g, '') || 'tema'
      const anchor = 'tema-' + base
      id = anchor
      let suffix = 2
      while (used.has(id)) id = anchor + '-' + suffix++
      used.add(id)
      attrs += ' id="' + id + '"'
    }
    if (label) toc.push({ id, label })
    return '<h2' + attrs + '>' + body + '</h2>'
  })
  return { html, toc, minutes: Math.max(1, Math.ceil(textFromHtml(source).split(/\s+/).length / 215)) }
}

function relatedTo(current: BlogPost) {
  const tags = new Set(current.tags || [])
  const score = (post: BlogPost) => (post.category === current.category ? 2 : 0) + (post.tags || []).filter((tag) => tags.has(tag)).length
  return posts.filter((post) => post.slug !== current.slug)
    .sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date)).slice(0, 3)
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts.find((item) => item.slug === slug)
  if (!post) notFound()

  const { html, toc, minutes } = structureArticle(post.content)
  const related = relatedTo(post)
  const canonical = absoluteSiteUrl(postPath(post))
  const category = categoryLabels[post.category] || post.category
  const blogSchema = getBlogPostingJsonLd({ ...post, cover: post.cover ? absoluteSiteUrl(post.cover) : undefined, category })
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...blogSchema, '@context': undefined, inLanguage: 'es-CO' },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteSiteUrl('/blog') },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonical },
        ],
      },
    ],
  }
  const encodedUrl = encodeURIComponent(canonical)
  const share = [
    ['WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(post.title + ' ' + canonical)],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + encodedUrl],
    ['X', 'https://x.com/intent/post?url=' + encodedUrl + '&text=' + encodeURIComponent(post.title)],
    ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodedUrl],
  ]

  const topicLinks = (
    <ol className={styles.topics}>
      {toc.map(({ id, label }) => <li key={id}><a href={'#' + encodeURIComponent(id)}>{label}</a></li>)}
    </ol>
  )

  return (
    <div className={styles.page}>
      <main>
        <article aria-labelledby="article-title" className={styles.article}>
          <header className={styles.masthead}>
            <div className={styles.mastheadInner}>
              <Link href="/blog" className={styles.back}><ArrowLeft size={17} aria-hidden="true" /> Volver al blog</Link>
              <div className={styles.meta}>
                <Link href={'/blog/categoria/' + post.category} className={styles.badge}>{category}</Link>
                <time dateTime={post.date}>{fullDate.format(new Date(post.date))}</time>
                {post.updatedAt && <time dateTime={post.updatedAt}>Actualizado: {shortDate.format(new Date(post.updatedAt))}</time>}
                <span><Clock3 size={15} aria-hidden="true" /> {minutes} min de lectura</span>
              </div>
              <h1 id="article-title">{post.title}</h1>
              <p className={styles.deck}>{post.excerpt}</p>
            </div>
          </header>

          {post.cover && (
            <div className={styles.cover}>
              <Image src={post.cover} alt={post.coverAlt || ''} fill preload sizes="(max-width: 1120px) 94vw, 1060px" />
            </div>
          )}

          <div className={styles.reading} data-toc={toc.length > 1}>
            {toc.length > 1 && (
              <aside className={styles.sidebar} aria-label="En este artículo">
                <div className={styles.desktopTopics}>
                  <p className={styles.sidebarTitle}>En este artículo</p>
                  {topicLinks}
                </div>
                <details className={styles.mobileTopics}>
                  <summary>En este artículo <span>{toc.length} temas</span></summary>
                  {topicLinks}
                </details>
              </aside>
            )}
            <div className={styles.readingMain}>
              <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />
              <section className={styles.callout} aria-labelledby="article-apartments">
                <h2 id="article-apartments">Encuentra tu alojamiento en Cali</h2>
                <p>Compara opciones por zona y presupuesto, o cuéntanos qué tipo de estancia necesitas.</p>
                <div className={styles.calloutActions}>
                  <Link href="/#propiedades" className={styles.primary}>Ver apartamentos</Link>
                  <Link href="/contacto" className={styles.secondary}>Hablar con Hospelia</Link>
                </div>
              </section>
              <nav className={styles.share} aria-label="Compartir el artículo">
                <p>Compartir</p>
                {share.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
              </nav>
            </div>
          </div>
        </article>
        {!!related.length && (
          <section className={styles.related} aria-labelledby="article-related">
            <h2 id="article-related">Sigue leyendo</h2>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <article className={styles.card} key={item.slug}>
                  <div className={styles.cardCover}>
                    {item.cover && <Image src={item.cover} alt={item.coverAlt || ''} fill sizes="(max-width: 640px) 94vw, (max-width: 1120px) 30vw, 350px" />}
                    <span className={styles.badge}>{categoryLabels[item.category] || item.category}</span>
                  </div>
                  <div className={styles.cardContent}>
                    <time dateTime={item.date}>{shortDate.format(new Date(item.date))}</time>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                    <div className={styles.cardFooter}><Link href={postPath(item)} aria-label={'Leer: ' + item.title} prefetch={false} className={styles.primary}>Leer artículo</Link></div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <Footer />
    </div>
  )
}
