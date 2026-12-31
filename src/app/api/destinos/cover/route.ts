import { NextRequest, NextResponse } from 'next/server'
import { destinationCatalog } from '@/lib/destination-catalog'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(req: NextRequest) {
  let imageUrl = '/zona-default.jpg'
  try {
    const slug = req.nextUrl.searchParams.get('slug') || ''
    const properties = await destinationCatalog(slug)
    for (const property of properties) {
      const main = property.main_image
      const image = main?.url_original || main?.url_big || main?.url
      if (image) { imageUrl = image; break }
    }
  } catch {
    return NextResponse.json({ imageUrl }, { headers: { 'Cache-Control': 'no-store' } })
  }
  return NextResponse.json({ imageUrl }, {
    headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=300' },
  })
}
