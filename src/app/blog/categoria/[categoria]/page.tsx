import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { categories } from '@/content/blog/posts'
import BlogIndex from '../../BlogIndex'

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

export default async function BlogCategoryPage({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params
  if (!categories.includes(categoria)) notFound()
  return <BlogIndex initialCategory={categoria} />
}
