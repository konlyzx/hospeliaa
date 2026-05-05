// app/robots.ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/.well-known/'],
      },
    ],
    sitemap: 'https://hospelia.co/sitemap.xml',
    host: 'https://hospelia.co',
  }
}