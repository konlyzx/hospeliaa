import type { ReactNode } from 'react'
import Link from 'next/link'
import Footer from './Footer'

export function InfoPage({ label, title, intro, children }: {
  label: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <>
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:px-8">
        <header className="rounded-[10px] bg-slate-100 px-5 py-8 sm:px-10 sm:py-12">
          <p className="text-sm font-bold text-blue-800">{label}</p>
          <h1 className="mt-2 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-[-0.045em] text-[#102c52] sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-slate-700">{intro}</p>
        </header>
        <div className="mt-6 max-w-4xl sm:mt-9">{children}</div>
      </main>
      <Footer />
    </>
  )
}

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-slate-200 py-5 first:pt-0 last:border-b-0">
      <h2 className="mb-2 text-xl font-bold text-[#102c52]">{title}</h2>
      <div className="space-y-3 leading-relaxed text-slate-700">{children}</div>
    </section>
  )
}

export function InfoLink({ href, children }: { href: string; children: ReactNode }) {
  const className = 'font-semibold text-blue-800 underline underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2'
  return href.startsWith('/')
    ? <Link href={href} className={className}>{children}</Link>
    : <a href={href} className={className}>{children}</a>
}
