// app/sitemap.ts
import { MetadataRoute } from 'next'
import { posts, categories } from '@/content/blog/posts'
import { wasiService } from '@/services/wasi'

export const revalidate = 3600

const baseUrl = 'https://hospelia.co'

const staticDate = new Date('2026-04-21')

const categoryRoutes = categories.map((category) => ({
  url: `${baseUrl}/blog/categoria/${category}`,
  lastModified: staticDate,
  changeFrequency: 'weekly' as const,
  priority: 0.6,
}))

const moneyPages = [
  '/apartamentos-por-dias-en-cali',
  '/apartamentos-amoblados-economicos-cali',
  '/apartamentos-en-el-sur-de-cali',
  '/apartamentos-en-bochalema',
  '/alquiler-temporal-en-cali',
  '/alojamiento-amoblado-en-cali',
  '/alquiler-apartamentos-turisticos-cali',
  '/apartamentos-cerca-de-univalle',
  '/airbnb-en-cali',
  '/apartamentos-amoblados-cali-sur',
  '/apartamentos-amoblados-cali-norte',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const latestBlogDate =
    posts.length > 0
      ? new Date(
          Math.max(...posts.map((post) => new Date(post.date).getTime()))
        )
      : staticDate

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: staticDate,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/alojamientos`,
      lastModified: staticDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/propiedades`,
      lastModified: staticDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/destinos`,
      lastModified: staticDate,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sobre-nosotros`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/hazte-anfitrion`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/ayuda`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/centro-ayuda`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/accesibilidad`,
      lastModified: staticDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/apartamentos-amoblados-en-cali`,
      lastModified: staticDate,
      changeFrequency: 'weekly' as const,
      priority: 0.92,
    },
    ...moneyPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: staticDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/favoritos`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/compania`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/comunidad`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/empleo`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/prensa`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/recursos-anfitriones`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terminos`,
      lastModified: staticDate,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${baseUrl}/privacidad`,
      lastModified: staticDate,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: staticDate,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${baseUrl}/mapa-del-sitio`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ]

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  let propertyRoutes: MetadataRoute.Sitemap = []

  try {
    const results = await Promise.all([
      wasiService.searchProperties({
        scope: 3,
        id_availability: 1,
        take: 100,
        order: 'desc',
        order_by: 'created_at',
      } as any),
      wasiService.searchProperties({
        scope: 3,
        id_availability: 1,
        take: 100,
        order: 'desc',
        order_by: 'visits',
      } as any),
    ])

    const seen = new Set<string>()

    results.forEach((res) => {
      const keys = Object.keys(res).filter((key) => !Number.isNaN(Number(key)))

      keys.forEach((key) => {
        const property: any = res[key]

        const title = (property?.title || '')
          .toLowerCase()
          .normalize('NFD')
          .replace(/\p{Diacritic}/gu, '')
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .trim()

        if (!property?.id_property || !title) return

        const slug = `${title}-${property.id_property}`

        if (!seen.has(slug)) {
          seen.add(slug)

          propertyRoutes.push({
            url: `${baseUrl}/propiedad/${slug}`,
            lastModified: property.updated_at
              ? new Date(property.updated_at)
              : staticDate,
            changeFrequency: 'weekly',
            priority: 0.8,
          })
        }
      })
    })
  } catch (error) {
    console.error('Error generating property sitemap:', error)
  }

  return [...staticRoutes, ...categoryRoutes, ...blogRoutes, ...propertyRoutes]
}