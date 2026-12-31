import { unstable_cache } from 'next/cache'
import { wasiService, type WasiProperty } from '@/services/wasi'
import { destinationPreset, selectDestinationProperties } from '@/lib/catalog-presets'

export type DestinationOrder = 'created_at' | 'sale_price' | 'rent_price' | 'visits'

export function destinationOrder(value: unknown): DestinationOrder {
  return value === 'rent_price' || value === 'sale_price' || value === 'visits' ? value : 'created_at'
}

const availableRentals = unstable_cache(async (order: DestinationOrder) => {
  const take = 100
  let skip = 0
  const properties: WasiProperty[] = []
  // Filter after reading all pages: the API total is not the destination total.
  for (let batch = 0; batch < 100; batch++) {
    const result = await wasiService.searchProperties({
      id_city: 132, for_rent: true, id_availability: 1, scope: 3,
      take, skip, order: 'desc', order_by: order,
    })
    const total = Number(result?.total)
    if (result?.status !== 'success' || !Number.isSafeInteger(total) || total < 0) {
      throw new Error('Wasi destination inventory unavailable')
    }
    const rows = Object.entries(result).flatMap(([key, value]) =>
      /^\d+$/.test(key) && value && typeof value === 'object' && value.id_property ? [value] : [],
    )
    properties.push(...rows)
    skip += rows.length
    if (skip >= total) return properties
    if (!rows.length) throw new Error('Wasi destination inventory incomplete')
  }
  throw new Error('Wasi destination inventory exceeded pagination limit')
}, ['hospelia-destination-rentals-v1'], { revalidate: 300 })

export async function destinationCatalog(slug: string, order: DestinationOrder = 'created_at') {
  if (!destinationPreset(slug)) return []
  return selectDestinationProperties(await availableRentals(order), slug)
}
