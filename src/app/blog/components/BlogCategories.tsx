'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import styles from './BlogCategories.module.css'

type Category = { slug: string; label: string }

export default function BlogCategories({ categories, active, onSelect }: { categories: Category[]; active: string; onSelect: (slug: string) => void }) {
  const tabs = [{ slug: '', label: 'Todo' }, ...categories]
  const index = Math.max(0, tabs.findIndex((item) => item.slug === active))
  const scroller = useRef<HTMLElement>(null)

  useEffect(() => {
    const nav = scroller.current
    const tab = nav?.querySelector('[aria-current="page"]')
    if (!nav || !tab) return
    const bounds = nav.getBoundingClientRect()
    const target = tab.getBoundingClientRect()
    if (target.left >= bounds.left && target.right <= bounds.right) return
    nav.scrollTo({
      left: nav.scrollLeft + target.left - bounds.left - (bounds.width - target.width) / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [active])

  return (
    <nav ref={scroller} aria-label="Categorías del blog" className={styles.scroller}>
      <div className={styles.rail} style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(88px, 1fr))` }}>
        <span aria-hidden="true" className={styles.indicator} style={{ width: `calc((100% - 8px) / ${tabs.length})`, transform: `translateX(${index * 100}%)` }} />
        {tabs.map(({ slug, label }) => {
          const href = slug ? '/blog/categoria/' + slug : '/blog'
          return (
            <Link key={href} href={href} prefetch={false} aria-current={slug === active ? 'page' : undefined} className={styles.link}
              onClick={(event) => {
                if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                if (active === slug) return
                window.history.pushState(null, '', href)
                onSelect(slug)
              }}>
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
