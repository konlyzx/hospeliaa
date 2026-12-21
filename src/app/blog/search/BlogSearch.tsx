'use client'

import { useDeferredValue, useEffect, useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import BlogHero from '../components/BlogHero'
import BlogCategories from '../components/BlogCategories'
import BlogArticleCard, { type BlogCardData } from '../components/BlogArticleCard'
import heroStyles from '@/app/components/HomeHero.module.css'

type Category = { slug: string; label: string }

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').trim()
}

export default function BlogSearch({ articles, categories, initialCategory }: { articles: BlogCardData[]; categories: Category[]; initialCategory: string }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(initialCategory)
  const deferredQuery = useDeferredValue(query)
  const terms = normalize(deferredQuery).split(/\s+/).filter(Boolean)
  const searching = terms.length > 0
  const featured = !searching && !category ? articles[0] : undefined
  const shown = articles.filter((post) => post !== featured && (!category || post.category === category) && terms.every((term) => post.terms.includes(term)))

  useEffect(() => {
    function syncPath() {
      const slug = window.location.pathname.match(/^\/blog\/categoria\/([^/]+)\/?$/)?.[1] ?? ''
      setCategory(categories.some((item) => item.slug === slug) ? slug : '')
    }
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [categories])

  return (
    <>
      <BlogHero>
        <div className={heroStyles.dock}>
          <form role="search" aria-label="Buscar en el blog" data-variant="article" className={heroStyles.search} onSubmit={(event) => {
            event.preventDefault()
            document.getElementById('blog-results')?.focus()
          }}>
            <div className={heroStyles.articleField}>
              <label className={heroStyles.articleLabel} htmlFor="blog-search">
                <span>Buscar art&iacute;culos</span>
                <input id="blog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. barrios, arriendo, precios" />
              </label>
              <button type="submit" className={heroStyles.submit} aria-label="Buscar">
                <Search size={18} strokeWidth={2} aria-hidden />
                <span>Buscar</span>
              </button>
            </div>
          </form>
        </div>
      </BlogHero>

      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <BlogCategories categories={categories} active={category} onSelect={setCategory} />

        {featured && <div className="mb-9"><BlogArticleCard post={featured} featured /></div>}

        <div id="blog-results" tabIndex={-1} className="mb-5 flex scroll-mt-24 flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#102c52] sm:text-3xl">
              {searching ? 'Resultados de búsqueda' : category ? categories.find((item) => item.slug === category)?.label ?? 'Artículos' : 'Más artículos'}
            </h2>
            <p className="mt-1 text-sm text-[#596b81]" role="status">{shown.length === 1 ? '1 artículo' : shown.length + ' artículos'}</p>
          </div>
          {searching ? (
            <button type="button" onClick={() => {
              setQuery('')
              document.getElementById('blog-search')?.focus()
            }} className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-100">Limpiar búsqueda</button>
          ) : (
            <Link href="/#propiedades" className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-100">Ver alojamientos</Link>
          )}
        </div>

        {shown.length ? (
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => <BlogArticleCard key={post.slug} post={post} />)}
          </div>
        ) : (
          <p className="rounded-[10px] bg-slate-50 px-5 py-10 text-center text-sm text-slate-600">
            {searching ? 'No encontramos artículos. Prueba con otra palabra o categoría.' : 'Todavía no hay artículos en esta categoría.'}
          </p>
        )}
      </section>
    </>
  )
}
