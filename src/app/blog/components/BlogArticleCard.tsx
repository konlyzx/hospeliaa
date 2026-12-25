import Image from 'next/image'
import Link from 'next/link'
import styles from './BlogCards.module.css'

export type BlogCardData = {
  slug: string
  title: string
  category: string
  categoryLabel: string
  date: string
  dateLabel: string
  excerpt: string
  cover: string
  coverAlt?: string
  readMinutes: number
  terms: string
}

export default function BlogArticleCard({ post, featured = false }: { post: BlogCardData; featured?: boolean }) {
  const Heading = featured ? 'h2' : 'h3'
  return (
    <article className={styles.card} data-featured={featured}>
      <div className={styles.media}>
        <Image src={post.cover} alt={post.coverAlt || ''} fill sizes={featured ? '(max-width: 767px) 94vw, (max-width: 1279px) 48vw, 608px' : '(max-width: 639px) 94vw, (max-width: 1023px) 46vw, 400px'} className={styles.photo} />
        <span className={styles.badge}>{post.categoryLabel}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          {featured && <strong>Destacado</strong>}
          <time dateTime={post.date}>{post.dateLabel}</time>
          <span>{post.readMinutes} min de lectura</span>
        </div>
        <Heading>{post.title}</Heading>
        <p>{post.excerpt}</p>
        <footer className={styles.cardFooter}>
          <Link className={styles.read} href={'/blog/' + post.slug} prefetch={false} aria-label={'Leer: ' + post.title}>Leer artículo</Link>
        </footer>
      </div>
    </article>
  )
}
