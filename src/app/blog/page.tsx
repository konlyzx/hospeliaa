import type { Metadata } from 'next'
import BlogIndex from './BlogIndex'

export const dynamic = 'force-static'

const baseUrl = 'https://hospelia.co'

export const metadata: Metadata = {
  title: 'Blog de apartamentos amoblados en Cali',
  description:
    'Guías, consejos y recomendaciones sobre apartamentos amoblados en Cali, precios de alquiler mensual, zonas y recomendaciones para reservar.',
  keywords: [
    'apartamentos amoblados en Cali',
    'apartamentos por días en Cali',
    'alojamientos en Cali',
    'dónde hospedarse en Cali',
    'alquiler temporal en Cali',
    'blog Hospelia',
  ],
  alternates: {
    canonical: `${baseUrl}/blog`,
  },
  openGraph: {
    title: 'Blog de apartamentos amoblados en Cali | Hospelia',
    description:
      'Guías, consejos y recomendaciones sobre apartamentos amoblados en Cali, precios de alquiler mensual, zonas y recomendaciones para reservar.',
    url: `${baseUrl}/blog`,
    siteName: 'Hospelia',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog de apartamentos amoblados en Cali | Hospelia',
    description:
      'Guías, consejos y recomendaciones sobre apartamentos amoblados en Cali, precios de alquiler mensual, zonas y recomendaciones para reservar.',
  },
}

export default function BlogPage() {
  return <BlogIndex />
}
