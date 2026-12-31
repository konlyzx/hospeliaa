import type { WasiProperty } from '@/services/wasi'

const presets = {
  amoblados: { es: 'Apartamentos amoblados', en: 'Furnished apartments' },
  'por-dias': { es: 'Estadías por días', en: 'Stays by the day' },
  mensual: { es: 'Alquiler mensual', en: 'Monthly rentals' },
  temporal: { es: 'Alquiler temporal', en: 'Temporary rentals' },
  'menor-precio': { es: 'Alquileres: menor precio primero', en: 'Rentals: lowest price first' },
  norte: { es: 'Norte de Cali', en: 'North Cali' },
  sur: { es: 'Sur de Cali', en: 'South Cali' },
  bochalema: { es: 'Bochalema', en: 'Bochalema' },
  univalle: { es: 'Sector Univalle', en: 'Univalle area' },
} as const

export type CatalogPreset = keyof typeof presets

export function presetFromHash(hash: string): CatalogPreset | null {
  const key = hash.match(/^#propiedades\/([a-z-]+)$/)?.[1]
  return key && Object.hasOwn(presets, key) ? key as CatalogPreset : null
}

export function presetLabel(preset: CatalogPreset, en: boolean) {
  return presets[preset][en ? 'en' : 'es']
}

function words(...values: (string | undefined)[]) {
  return values.filter(Boolean).join(' ').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

export function matchesCatalogPreset(property: WasiProperty, preset: CatalogPreset) {
  const title = words(property.title)
  const area = words(property.zone_label).trim() || words(property.location_label).trim()
  const term = words(property.rents_type_label)
  switch (preset) {
    case 'amoblados':
      return property.furnished === 'true' || property.furnished === '1' ||
        /\b(amoblados?|amobladas?|amueblados?|amuebladas?)\b/.test(title)
    case 'por-dias':
      return /^(?:dias?|diari[oa]s?|noches?|nocturn[oa]s?|daily|nightly|por (?:dia|dias|noche|noches))$/.test(term.trim())
    case 'mensual':
      return /\b(monthly|mensual(?:es)?)\b/.test(term)
    case 'temporal':
      return /\b(temporal(?:es)?|vacacional(?:es)?|dias?|diari[oa]s?|noches?|semanal(?:es)?|daily|nightly|weekly|short.term|temporary|vacation)\b/.test(term) ||
        /\b(alquiler temporal|estadia corta|por dias?|por noches?|por semanas?)\b/.test(title)
    case 'menor-precio':
      return Number(property.rent_price) > 0
    case 'norte':
      return /\b(norte|chipichape|granada|versalles|la flora|prados del norte|santa monica|vipasa|menga|aires de norte)\b/.test(area)
    case 'sur':
      return /\b(sur|ciudad jardin|bochalema|valle del lili|pance|el ingenio|(?:ciudad )?capri|el refugio|melendez|lili|ciudad pacifica|univalle|mayapan|caney)\b/.test(area)
    case 'bochalema':
      return /\bbochalema\b/.test(area)
    case 'univalle':
      return /\b(univalle|universidad del valle|melendez|el ingenio|ciudad jardin|mayapan)\b/.test(area)
  }
}

const destinationPresets = {
  'apartamentos-en-el-sur-de-cali': 'sur',
  'apartamentos-por-dias-en-cali': 'por-dias',
  'apartamentos-en-bochalema': 'bochalema',
  'apartamentos-cerca-de-univalle': 'univalle',
} as const

export function destinationPreset(slug: string): CatalogPreset | null {
  return Object.hasOwn(destinationPresets, slug)
    ? destinationPresets[slug as keyof typeof destinationPresets]
    : null
}

export function selectDestinationProperties(properties: WasiProperty[], slug: string) {
  const preset = destinationPreset(slug)
  if (!preset) return []
  const seen = new Set<number>()
  return properties.filter(property => {
    const id = Number(property.id_property)
    if (!Number.isSafeInteger(id) || id <= 0 || seen.has(id)) return false
    if (Number(property.id_city) !== 132) return false
    if (!['true', '1'].includes(String(property.for_rent).toLowerCase())) return false
    if (Number(property.id_availability) !== 1) return false
    const availability = words(property.availability_label).trim()
    if (availability && !['available', 'disponible'].includes(availability)) return false
    if (!matchesCatalogPreset(property, preset)) return false
    seen.add(id)
    return true
  })
}
